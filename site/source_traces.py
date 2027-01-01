"""Compile independent, opt-in Lean comparisons and biblical sources for the timeline."""
import json
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import quote, urlsplit

from book_review import table
import research_sources

HERE = Path(__file__).resolve().parent
TRACES = HERE / "traces"
ORIGINAL = ("oc-55-16", "oc-197-2", "oc-671-2", "oc-630-9", "yd-110-3",
         "yd-286-6", "eh-31-3", "cm-232-1", "cm-227-12", "cm-363-7")
ORDER = ORIGINAL + ("cm-7-11", "oc-55-1", "cm-276-2", "cm-190-7",
                    "oc-55-6", "oc-640-4", "yd-381-3", "oc-47-2")
KINDS = ("gemara", "rishon", "bridge", "code", "later")


def letters(text):
    return re.sub("[^א-ת0-9]", "", unicodedata.normalize("NFD", text))


def check_text(pair, key):
    if not (isinstance(pair, list) and len(pair) == 2 and
            all(isinstance(t, str) and t.strip() for t in pair)):
        raise ValueError(f"{key} needs English and Hebrew")


def origin(key):
    data = json.loads((HERE / "origins" / (key + ".json")).read_text(encoding="utf8"))
    check_text(data["summary"], key)
    if data["id"] != key or not any(s["kind"] == "torah" for s in data["sources"]):
        raise ValueError(f"No biblical starting point for {key}")
    for s in data["sources"]:
        for field in ("ref", "note"):
            check_text(s[field], key)
        if s["kind"] not in ("torah", "tanakh", "early", "gemara") or s["relation"] not in (
                "foundation", "derivation", "discussion", "context"):
            raise ValueError(f"Check origin type for {key}")
        if s["kind"] in ("torah", "tanakh") and not (s["book"] and isinstance(s["chapter"], int)
                                                       and s["chapter"] > 0):
            raise ValueError(f"Check chapter for {key}")
        url = urlsplit(s["url"])
        if url.scheme != "https" or not url.hostname or not re.search("[א-ת]", s["quote"]):
            raise ValueError(f"Check biblical or early source for {key}")
    return data


def credits(key, case, roots):
    """Edition and license of each excerpt, from the ledger that pins its passage.

    Only a study with a ledger carries them. An entry is the pinned passage on
    Sefaria, its edition and its license. None marks the local edition of the
    Shulchan Aruch. A link to another site stays a separate reading link.
    """
    if key not in research_sources.MODULES:
        return {}
    research_sources.check(key)
    rows = {r["name"]: r for r in table(research_sources.ledger(key), research_sources.fields(key))}

    def entry(name, source):
        if urlsplit(source["url"]).hostname not in ("www.sefaria.org", "he.wikisource.org"):
            raise ValueError(f"Name the site of the reading link for {name} in {key}")
        if source["kind"] == "code":
            return None
        row = rows[name]
        title, place = row["ref"].rsplit(" ", 1)
        if row["license"] not in ("CC-BY-NC", "CC-BY-SA", "Public Domain"):
            raise ValueError(f"Add the license of {name} in {key} to the page credits")
        return ["https://www.sefaria.org/" + quote(title.replace(" ", "_")) + "."
                + place.replace(":", ".") + "?lang=he", row["edition"], row["license"]]

    return dict(credits={group: [entry(f"{label}{n}", s) for n, s in enumerate(sources, 1)]
                         for group, label, sources in (("sources", "trace", case["sources"]),
                                                       ("origin", "origin", roots["sources"]))})


def passage_text(books, address):
    part, s, k = address.split("-")
    if int(s) < 1 or int(k) < 1:
        raise ValueError(f"Bad address: {address}")
    return books[part][int(s)-1][int(k)-1]["text"]


def compile_case(key, books):
    case = json.loads((TRACES / (key + ".json")).read_text(encoding="utf8"))
    if case["id"] != key or len(case["models"]) != 2 or len(case["scenarios"]) < 3:
        raise ValueError(f"Check models and scenarios for {key}")
    for name in ("title", "question", "predicate", "discovery", "limit"):
        check_text(case[name], f"{key}.{name}")
    for pair in case["models"] + case["scenarios"]:
        check_text(pair, key)
    if "addendum" in case:  # an optional labelled extension after the limits
        for name in ("title", "text"):
            check_text(case["addendum"][name], f"{key}.addendum")
    kinds = [s["kind"] for s in case["sources"]]
    if (not set(kinds) <= set(KINDS) or not {"gemara", "rishon", "code"} <= set(kinds)
            or not kinds.index("gemara") < kinds.index("rishon") < kinds.index("code")):
        raise ValueError(f"Incomplete source chain for {key}")
    for source in case["sources"]:
        for field in ("ref", "note"):
            check_text(source[field], key)
        link = urlsplit(source["url"])
        excerpt = letters(source["quote"])
        if link.scheme != "https" or not link.hostname or not excerpt:
            raise ValueError(f"Missing primary text or link in {key}")
        if source["kind"] == "code" and excerpt not in letters(passage_text(books, source.get("passage", key))):
            raise ValueError(f"Check edition wording in {key}: {source['quote']}")
    path = TRACES / (key + ".lean")
    code = path.read_text(encoding="utf8")
    if (not re.search(r"(?m)^theorem ", code) or re.search(r"\b(sorry|admit|axiom)\b", code)
            or not code.strip().endswith("#eval results" + ("\n#eval choices\n#eval variants\n#eval trials" if key == "cm-7-11" else ""))):
        raise ValueError(f"Check proof in {key}")
    run = subprocess.run(["lean", str(path)], cwd=HERE.parent, check=True,
                         text=True, stdout=subprocess.PIPE)
    # Parse only Lean's printed List (Bool × Bool), never evaluate arbitrary text.
    output = re.sub(r"\s+", "", run.stdout)
    extra = {}
    if key == "cm-7-11":
        # The named examples are followed by three exhaustive Boolean tables.
        output, tables = output.split("]", 1)
        output += "]"
        for name, inputs, width in [("choices", 8, 15), ("variants", 2, 4), ("trials", 4, 7)]:
            rows, end = json.JSONDecoder().raw_decode(tables)
            if (len(rows) != 2**inputs or
                    any(len(r) != width or any(type(v) is not bool for v in r) for r in rows) or
                    len({tuple(r[:inputs]) for r in rows}) != len(rows)):
                raise ValueError(f"Invalid {key} {name}")
            extra[name] = rows
            tables = tables[end:]
        if tables:
            raise ValueError(f"Unexpected output for {key}")
    pair = r"\((true|false),(true|false)\)"
    if not re.fullmatch(r"\[" + pair + r"(," + pair + r")*\]", output):
        raise ValueError(f"Unexpected Lean output for {key}: {run.stdout}")
    results = [[a == "true", b == "true"] for a, b in re.findall(pair, output)]
    if len(results) != len(case["scenarios"]) or not any(a != b for a, b in results):
        raise ValueError(f"Missing comparison or separating case for {key}")
    roots = origin(key)
    return dict(case, results=results, lean=code, origin=roots, **credits(key, case, roots), **extra)


GROUPS = {
    "priority": {"Heirs": "cm-276-2", "Field": "cm-190-7"},
    "majority": {"Court": "oc-55-16", "Table": "oc-197-2", "Shops": "yd-110-3"},
    "context": {"Lodging": "cm-363-7", "Posts": "yd-286-6"},
    "remedy": {"Count": "cm-232-1", "Price": "cm-227-12"},
    "information": {"Lights": "oc-671-2", "Wall": "oc-630-9", "Markets": "eh-31-3"},
    "silence": {"SilentCase": "oc-55-6", "Court": "oc-55-16"},
    "distress": {"Hut": "oc-640-4", "Mourner": "yd-381-3"},
    "overlap": {"Bench": "cm-7-11", "Quorum": "oc-55-1", "Markets": "eh-31-3"},
}
# A study that stands on its own. It joins the all-study table and no shared comparison.
ALONE = {"Blessing": "oc-47-2"}


def compose(studies, inputs, path):
    # Each downloaded file contains the very predicates used in the studies.
    modules = []
    for name, key in inputs.items():
        code = next(s["lean"] for s in studies if s["id"] == key)
        modules.append(f"namespace {name}\n{code.split('#eval results')[0]}end {name}\n")
    proof = path.read_text(encoding="utf8")
    if ("theorem " not in proof or re.search(r"\b(sorry|admit|axiom)\b", proof)
            or proof.count("#eval") != 1):
        raise ValueError(f"Check proof in {path}")
    modules.append(proof)
    code = "\n".join(modules)
    run = subprocess.run(["lean", "--stdin"], cwd=HERE.parent, input=code,
                         text=True, stdout=subprocess.PIPE, check=True)
    return code, json.loads(run.stdout)


def compile_principle(studies, name):
    inputs = GROUPS[name]
    code, rows = compose(studies, inputs, TRACES / "principles" / (name + ".lean"))
    if not rows or not all(row and all(type(value) is bool for value in row) for row in rows):
        raise ValueError(f"Invalid examples in {name}")
    data = dict(ids=list(inputs.values()), lean=code, rows=rows)
    if name in ("silence", "distress"):
        n, count, width = (5, 9, 4) if name == "silence" else (6, 256, 11)
        data["rows"], data["choices"] = rows[:n], rows[n:]
        if len(data["choices"]) != count or any(len(r) != width for r in data["choices"]):
            raise ValueError(f"Invalid comparison controls for {name}")
    return data


def combined(studies):
    code, choices = compose(studies, {"Court": "oc-55-16", "Table": "oc-197-2"},
                            TRACES / "thresholds.lean")
    if choices != [[6, 7, 8, 9], [6], [7]]:
        raise ValueError("Recheck the joint threshold comparison")
    return dict(lean=code, choices=choices)


def export(books, questions):
    if set(ORIGINAL) - set(questions):
        raise ValueError("Every original trace needs its Beyond the Example question")
    studies = [compile_case(key, books) for key in ORDER]
    print(f"{len(studies)} source traces, {sum(len(c['results']) for c in studies)} Lean comparisons")
    principles = {name: compile_principle(studies, name) for name in GROUPS}
    grouped = {k for entry in principles.values() for k in entry["ids"]}
    if grouped & set(ALONE.values()) or grouped | set(ALONE.values()) != set(ORDER):
        raise ValueError("Check cross-study coverage")
    aliases = {key: alias for group in [*GROUPS.values(), ALONE] for alias, key in group.items()}
    code, rows = compose(studies, {aliases[k]: k for k in ORDER},
                         TRACES / "principles/directions.lean")
    expected = [[[True, False] in d["results"], [False, True] in d["results"]] for d in studies]
    if rows != expected:
        raise ValueError("Check direction order against the study results")
    return dict(studies=studies, comparison=combined(studies), principles=principles,
                directions=dict(rows=rows, lean=code))
