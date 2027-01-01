"""Build an offline edition with the repository's parser and compiled Lean model."""
import csv
import gzip
import itertools
import json
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "tools"))
import corpus
import details
import generate
import generate_rules
import compare_data
import pair_reviews
import oc_studies
import yd_studies
import external_studies
import study_translations
import beyond
import source_traces
import machloket
import cross_book
import dependency_graph

OUT = HERE / "dist"
TRI = [True, False, None]


def parallel_texts(books, info):
    """Align only by validated addresses. Never interpolate missing translations."""
    cache = HERE / "dist-private/english.json"
    if not cache.is_file():
        sys.exit("Run python3 site/fetch_english.py --fetch first to acquire Sefaria editions.")
    corpus_en = json.loads(cache.read_text(encoding="utf8"))
    study_translations.supplement(corpus_en, books)
    editions = corpus_en["editions"]
    totals = Counter()
    english_index = {}
    for code, chapters in books.items():
        hebrew = json.loads(gzip.decompress((ROOT / "source" / (
            (code if code in corpus.BOOKS else "eh") + ".json.gz")).read_bytes()))
        info[code]["edition"] = hebrew["versionTitle"]
        info[code]["source"] = hebrew["versionSource"]
        en = corpus_en["books"][code]
        if list(map(len, en)) != info[code]["sizes"]:
            raise ValueError(f"English addresses differ from the Hebrew corpus in {code}")
        count = 0
        for i, chapter in enumerate(chapters):
            for j, page in enumerate(chapter):
                entry = en[i][j]
                if entry is None:
                    continue
                edition = entry["edition"]
                if not entry["text"].strip() or edition not in editions:
                    raise ValueError(f"Missing text or credits for {code} {i+1}:{j+1}")
                if urlsplit(entry["url"]).hostname not in {"www.sefaria.org", "sefaria.org"}:
                    raise ValueError("Unexpected Sefaria URL")
                page["translation"] = entry
                totals[edition] += 1
                count += 1
        info[code]["english"] = count
        english_index[code] = [[x["text"] if x else "" for x in ch] for ch in en]
        print(code, count, "English passages of", info[code]["count"])
    for key, edition in editions.items():
        edition["count"] = totals[key]
        for field in ("credit", "title", "url") + (() if edition.get("project") else ("license", "licenseUrl")):
            if not edition[field]:
                raise ValueError(f"Missing {field} for {key}")
    return editions, english_index


def experiments():
    # A field omitted by the user remains .missing, never .no.
    yield "courts", "oc", 55, 16, [range(1, 10)], lambda n: {
        "חצר קטנה שנפרצה במילואה לגדולה": True, "פסים בגדולה": True,
        "מניין בגדולה": n, "מניין בקטנה": 10-n}
    yield "lights", "oc", 671, 2, [range(1, 9)], lambda n: {"לילה": n}
    yield "sukkah", "oc", 633, 8, [range(5, 16)], lambda n: {"גובה בטפחים": n}
    yield "shofar", "oc", 589, 8, [TRI, TRI], lambda listener, blower: {
        "כוונת שומע": listener, "כוונת משמיע": blower}
    yield "needle", "oc", 301, 8, [TRI], lambda v: {"יצא במחט תחובה": True, "נקובה": v}
    yield "omer", "oc", 489, 8, [TRI], lambda v: {
        "דילוג ודאי": True if v is True else None, "ספק דילוג": True if v is False else None}
    yield "key", "oc", 437, 1, [TRI], lambda v: {
        'שכירות לי"ד ואילך': True, "קניין שכירות": True, 'מסר מפתח לפני י"ד': v}
    yield "vessels", "yd", 120, 3, [range(0, 6)], lambda n: {"מספר כלים": n}
    yield "mixture", "yd", 98, 2, [TRI], lambda v: {
        "מין במינו": True, "נשפך": True, "אפשר לשער": False, "נודע שרובו היתר": v}
    yield "ratio", "yd", 98, 6, [range(55, 66)], lambda n: {
        "חצי זית איסור": True, "חצאי זיתי היתר": n}
    yield "matzah", "oc", 475, 3, [TRI], lambda v: {"בלע יחד": True, "כרך בסיב": v}
    yield "minyan", "oc", 55, 22, [range(1, 6), TRI], lambda n, v: {
        "ימים נוראים": True, "חסרים למניין": n, "מנהג קבוע ומפורסם לכוף": v}

    yield "scroll", "eh", 1, 2, [TRI, TRI], lambda learn, marry: {
        "ללמוד תורה": learn, "לישא אשה": marry}
    yield "coin", "cm", 6, 1, [TRI], lambda started: {
        "פחות משוה פרוטה": True, "הוזקקו תחילה לשוה פרוטה": started}
    yield "scribe", "get", 1, 5, [TRI], lambda danger: {"שעת הסכנה": danger}
    yield "dusk", "halitzah", 1, 11, [TRI], lambda night: {
        "חול המועד": True, "לילה": night, "שבת": False, "יום טוב": False,
        "ערב שבת": False, "ערב יום טוב": False}


def value(v):
    if type(v) is int:
        return f".amount {v}"
    return {True: ".yes", False: ".no", None: ".missing"}[v]


def scenarios(books):
    src = ["import ShulchanAruch.External.Courtyards"]
    src += [f"import ShulchanAruch.{e.module}.Details" for e in details.EDITIONS.values()]
    src += ["open ShulchanAruch.Orach"]
    src += [f"open ShulchanAruch.{e.module}.Detail" for e in details.EDITIONS.values()]
    cases = {}
    states = []
    for name, part, s, k, axes, inputs in experiments():
        address = f"{part}{s:03}_{k}"
        page = books[part][s-1][k-1]
        cases[name] = dict(part=part, s=s, k=k, page=page, axes=list(map(list, axes)), states=[])
        # Geometry classifications are premises for the courtyard question.
        extra = ".filter (fun c => c.role != .classification)" if name == "courts" else ""
        for choices in itertools.product(*axes):
            facts = inputs(*choices)
            args = ", ".join(f"({details.q(label)}, {value(v)})" for label, v in facts.items())
            call = f"(triggered {address} none [{args}]){extra}"
            src.append(f"#eval ({address}.zipIdx.filter fun (c, _) => !c.guards.isEmpty && "
                       f"c.assess [{args}] == .supported"
                       + (" && c.role != .classification" if extra else "") + ").map Prod.snd")
            src.append(f"#eval ({call}).map Clause.outcome")
            state = dict(choices=choices, facts=facts, call=call)
            states.append((page, state))
            cases[name]["states"].append(state)
    src.append('#eval IO.println (ShulchanAruch.External.Courtyards.comparison.map fun (a,b,c,d) => [a,b,c.toNat,d.toNat])')
    result = subprocess.run(["lake", "env", "lean", "--stdin"], cwd=ROOT, text=True,
                            input="\n".join(src)+"\n", stdout=subprocess.PIPE)
    if result.returncode:
        sys.exit(result.stdout)
    lines = result.stdout.strip().splitlines()
    courts = cases["courts"]["states"]
    readings = json.loads(lines.pop())
    if len(readings) != len(courts):
        raise ValueError("Missing courtyard comparison")
    for state, (large, small, majority, singleton) in zip(courts, reversed(readings)):
        if (large, small) != (state["facts"]["מניין בגדולה"], state["facts"]["מניין בקטנה"]):
            raise ValueError("Courtyard comparison and illustration disagree")
        state["readings"] = dict(majority=bool(majority), singleton=bool(singleton))
    if len(lines) != len(states)*2:
        sys.exit(f"Unexpected Lean output: {result.stdout[:1200]}")
    for i, (page, state) in enumerate(states):
        matches, outcomes = map(json.loads, lines[i*2:i*2+2])
        if [page["rows"][j]["outcome"] for j in matches] != outcomes:
            raise ValueError(f"Unexpected Lean results for {state}")
        state["matches"] = matches
    print(f"{len(cases)} experiments, {len(states)} states evaluated by Lean")
    return cases


def export():
    parts = corpus.read_parts(False)
    books, index, info = {}, {}, {}
    for code, chapters in parts.items():
        pages = books[code] = [[dict(text=corpus.plain(raw)) for raw in chapter] for chapter in chapters]
        index[code] = [[p["text"] for p in chapter] for chapter in pages]
        info[code] = dict(he=generate.HEBREW[code], year=corpus.BOOKS.get(code, corpus.BOOKS["eh"])[1][-4:],
                          sizes=list(map(len, pages)), count=sum(map(len, pages)))
    for edition in details.EDITIONS.values():
        if not edition.src.is_dir():
            sys.exit(f"Missing local rules for {edition.part}. Check the registered research editions.")
        info[edition.part]["module"] = edition.module
        readings = details.read(parts[edition.part], edition.src, edition.part)
        info[edition.part]["readings"] = sum(map(len, readings.values()))
        with (edition.pages / "inventory.csv").open(encoding="utf8") as f:
            inventory = {(int(r["siman"]), int(r["seif"])): r for r in csv.DictReader(f)}
        files = {}
        for (s,k), rows in readings.items():
            p = books[edition.part][s-1][k-1]
            inv = inventory[s,k]
            path, start = inv["source_file"], int(inv["first_lean_line"])
            if path not in files:
                files[path] = (ROOT/path).read_text().splitlines()
            p.update(path=path, start=start, rows=[])
            for offset, c in enumerate(rows):
                line = files[path][start+offset].strip().rstrip(",")
                if line != c.lean():
                    raise ValueError(f"Stale Lean definition at {path}:{start+offset+1}")
                p["rows"].append(dict(first=c.first, last=c.last, layer=c.layer, role=c.role,
                                      when=c.guards, outcome=c.outcome, lean=line))
        print(edition.title, len(readings), "passages,", sum(map(len, readings.values())), "readings")
    with (ROOT/"results/references.csv").open(encoding="utf8") as f:
        for r in csv.DictReader(f):
            p = books[r["part"]][int(r["siman"] or 1)-1][int(r["seif"])-1]
            p.setdefault("refs", []).append([r["phrase"], r["target_part"], int(r["target_siman"] or 1),
                                              int(r["target_seif"] or 0), r["status"]=="resolved"])
    editions, english_index = parallel_texts(books, info)
    cases = scenarios(books)
    shutil.copytree(HERE/"src", OUT, dirs_exist_ok=True)
    # Give the offline bundle direct entry points even in file browsers
    # that discard URL fragments when opening local HTML.
    for language, title in (("en", "Discoveries"), ("he", "תגליות")):
        for slug, route in (("discoveries", "trace"), ("connections", "trace/map/cm-363-7/4/shared"),
                            ("silent", "trace/oc-55-6/2/6/principle"),
                            ("distress", "trace/oc-640-4/1/6/principle"),
                            ("mourning", "trace/yd-381-3/1/4/principle"),
                            ("blessing", "trace/oc-47-2/1/8"),
                            ("jethro", "jethro/well"),
                            ("judges", "trace/cm-7-11/1/7/lean"),
                            ("scouts", "trace/oc-55-1/0/0/root2"),
                            ("daughters", "trace/cm-276-2/0/0/root0"),
                            ("field", "trace/cm-190-7/0/0/root0")):
            destination = f"index.html#{language}/{route}"
            (OUT / f"{slug}-{language}.html").write_text(
                f'<!doctype html><html lang="{language}"><meta charset="utf-8">'
                f'<meta http-equiv="refresh" content="0;url={destination}">'
                f'<title>{title}</title><a href="{destination}">{title}</a></html>\n',
                encoding="utf8")
    (OUT/"data").mkdir(exist_ok=True)
    def emit(name, obj):
        payload = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
        (OUT/"data"/(name+".js")).write_text(f"window.library.{name}={payload};\n", encoding="utf8")
    survey, questions = beyond.export(books)
    models = machloket.export(survey, source_traces.ORDER, OUT)
    cross, cross_index = cross_book.export(books, OUT)
    emit("cross", cross)
    graph = dependency_graph.export(books, cross, OUT)
    emit("dependencies", graph)
    premises = dependency_graph.premise_index(books)
    emit("premises", premises)
    citations = sorted({e[key] for e in graph["links"] for key in ("ref", "target")})
    emit("machloket", models)
    emit("traces", source_traces.export(books, questions))
    emit("beyond", survey)
    # Only aggregates travel with the homepage. Load citations on demand.
    research = {cat: dict(total=0, differing=0) for cat in ("D", "G", "R")}
    for entry in survey:
        if review := entry.get("review"):
            group = research[review["cat"]]
            group["total"] += 1
            if review["views"]:
                group["differing"] += 1
    rules = generate_rules.catalog(books)
    emit("reviews", pair_reviews.export(books, info))
    emit("meta", dict(dependencies=len(graph["principles"]), inputs=len(premises),
                      citationNodes=citations,
                      cross=dict(count=len(cross["tests"]), byRef=cross_index,
                                titles={k: v["title"] for k, v in cross["tests"].items()}),
                      beyond=questions, machloket=list(models), traces=source_traces.ORDER, research=research, books=info, roles=details.ROLES, cases=cases, editions=editions,
                      rules=rules, comparisons=compare_data.export(books),
                      ocStudies=oc_studies.export(), externalStudies=external_studies.export(),
                      ydStudies=yd_studies.export()))
    emit("index", index)
    emit("englishIndex", english_index)
    for code, pages in books.items():
        emit(code, pages)
    print(sum(x["count"] for x in info.values()), "passages exported to", OUT)


if __name__ == "__main__":
    export()
