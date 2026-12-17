"""Audit source-linked pair studies separately from the consistency scanner."""
import argparse
import csv
import hashlib
import json
import re
from collections import Counter, defaultdict
from html import unescape
from urllib.parse import quote
from urllib.request import urlopen

from consistency import verify
from profiles import ROOT, anchor, books, load, q

SUPPORTED = {"eh": "EvenHaEzer", "cm": "ChoshenMishpat"}
KEY = "siman seif a b"
PAIR = KEY + " kind reading issue result_a result_b anchor_a anchor_b reason via sources left right note"
STUDY = KEY + " key via sources title note"
SOURCE = "id ref category edition license quote sha256 lookup"
VIA = dict(direct="פירוש מפורש", reported="מובא בשם מקור אחר",
           inference="יישום מוצע", limit="גבול הראיה")
REASON = dict(scope="תחולה", stage="שלב", subject="נושא", opinion="שיטות",
              exception="חריג", cumulative="דינים משלימים", wording="ניסוח", open="פתוח")
KINDS = {"context_conflict": "context-review.md", "conflict": "competition.md"}


def require(test, message):
    if not test:
        raise ValueError(message)


def table(path, fields):
    with path.open(encoding="utf-8", newline="") as stream:
        reader = csv.DictReader(stream, delimiter="\t", strict=True)
        require(reader.fieldnames == fields.split(), f"Columns in {path}")
        for row in reader:
            require(None not in row and all(v and v == v.strip() and "\n" not in v
                                            for v in row.values()), f"{path}:{reader.line_num}")
            yield row


def sha(value):
    return hashlib.sha256(value.encode()).hexdigest()


def clean(text):
    if isinstance(text, list):
        return " ".join(clean(s) for s in text)
    return " ".join(unescape(re.sub("<[^>]*>", " ", text)).split())


def source_index(rows):
    index = {}
    for row in rows:
        sid = row["id"]
        meta = ("ref", "category", "edition", "license", "quote", "sha256")
        require(sid == "s" + sha("\t".join(row[k] for k in meta))[:14] and sid not in index
                and re.fullmatch("[a-f0-9]{64}", row["sha256"])
                and 3 <= len(row["quote"].split()) <= 12, f"Changed or duplicate evidence {sid}")
        index[sid] = row
    return index


def text_passages(payload):
    """Map a Sefaria v3 Hebrew response to its own reference and numbered children."""
    base = payload["ref"]
    require(payload["sections"] == payload["toSections"], f"Range lookup {base}")
    level = len(payload["sections"])
    names = payload["sectionNames"]
    category = ("Commentary" if "Commentary" in payload["categories"]
                else payload["categories"][0])

    def walk(text, ref, depth):
        yield dict(ref=ref, he=text, category=category,
                   heVersionTitle=version["versionTitle"], heLicense=version["license"])
        if isinstance(text, list):
            # Only the already addressed portion may include folio numbers.
            require(depth < len(names) and names[depth] != "Daf", f"Non-numeric index at {ref}")
            for number, child in enumerate(text, 1):
                yield from walk(child, ref + (":" if depth else " ") + str(number), depth + 1)

    for version in payload["versions"]:
        if version["language"] == "he":
            yield from walk(version["text"], base, level)


def fetch(lookup):
    if lookup.startswith("v3/"):
        slug = lookup[3:]
        require(re.fullmatch(r"[A-Za-z_,.0-9'()-]+", slug), f"Invalid text lookup {lookup}")
        path = "v3/texts/" + quote(slug) + "?version=hebrew"
        with urlopen("https://www.sefaria.org/api/" + path, timeout=45) as stream:
            return list(text_passages(json.load(stream)))
    require(re.fullmatch(r"[A-Za-z_,.0-9']+", lookup), f"Invalid lookup {lookup}")
    url = "https://www.sefaria.org/api/links/" + quote(lookup) + "?with_text=1"
    with urlopen(url, timeout=45) as stream:
        return json.load(stream)


def verify_sources(index, retrieve=fetch):
    by_lookup = defaultdict(list)
    for row in index.values():
        by_lookup[row["lookup"]].append(row)
    for lookup, rows in by_lookup.items():
        versions = retrieve(lookup)
        for row in rows:
            require(any(v.get("ref") == row["ref"] and (v.get("heVersionTitle") or "").strip() == row["edition"]
                        and v.get("heLicense") == row["license"]
                        and sha(clean(v["he"])) == row["sha256"] and row["quote"] in clean(v["he"])
                        for v in versions if v.get("he")), f"Recheck {row['ref']} at {lookup}")


def baseline(code):
    _, rows, profiles = load(code)[code]
    cases = {}
    scan = ROOT / "results/consistency" / code / "scan.jsonl"
    for item in map(json.loads, scan.read_text(encoding="utf-8").splitlines()):
        s, k = item["siman"], item["seif"]
        if not any(f["kind"] in KINDS for f in item["findings"]):
            continue
        cs, profile = rows[s, k], profiles[s, k]
        verify(item, cs, profile)
        for f in item["findings"]:
            if f["kind"] not in KINDS:
                continue
            key = s, k, *f["rows"]
            require(key not in cases, f"Duplicate finding {key}")
            fields = dict(kind=f["kind"], reading=f["reading"], issue=f["issue"])
            for side, j in zip("ab", f["rows"]):
                c = cs[j-1]
                reading, issue, result = profile.tags[j]
                require((reading, issue) == (f["reading"], f["issue"]), f"Retagged {key}")
                fields["anchor_" + side] = anchor(c)
                fields["result_" + side] = result
            cases[key] = fields, [cs[j-1].excerpt for j in f["rows"]], f["facts"]
    return cases


def bind(cases, pairs, studies, sources):
    used, reviewed, notes = set(), {}, set()

    def identify(row):
        key = tuple(int(row[k]) for k in KEY.split())
        ids = row["sources"].split()
        require(key in cases and row["via"] in VIA and ids and len(ids) == len(set(ids))
                and set(ids) <= sources.keys(), f"Unbound study {key}")
        require(len(row["note"]) >= 20 and row["note"] not in notes, f"Repeat or short note {key}")
        used.update(ids)
        notes.add(row["note"])
        return key

    for row in pairs:
        key = identify(row)
        fields, excerpts, facts = cases[key]
        require(key not in reviewed and row["reason"] in REASON and row["left"] != row["right"]
                and all(row[k] == v for k, v in fields.items()), f"Stale or duplicate pair {key}")
        reviewed[key] = dict(row, excerpts=excerpts, facts=facts, studies={})
    require(cases.keys() == reviewed.keys(), f"Missing pairs {cases.keys() - reviewed.keys()}")
    for row in studies:
        key = identify(row)
        group = reviewed[key]["studies"]
        require(row["key"] not in group and re.fullmatch("[a-z][a-z_0-9]*", row["key"]),
                f"Duplicate or invalid study {key}")
        group[row["key"]] = row
    for key, row in reviewed.items():
        refs = [sources[sid] for note in [row, *row["studies"].values()]
                for sid in note["sources"].split()]
        require(any(d["category"] in {"Commentary", "Quoting Commentary"} for d in refs),
                f"Missing commentary {key}")
        if row["kind"] == "conflict":
            require(any(d["category"] == "Responsa" for d in refs), f"Missing responsum {key}")
            require(len(row["studies"]) >= 2, f"Missing competing readings {key}")
    require(used == sources.keys(), f"Unused evidence {sources.keys() - used}")
    return reviewed


def witnesses(code, reviews):
    ns = SUPPORTED[code]
    out = [f"""-- Generated by tools/book_review.py. Source witnesses only.
import ShulchanAruch.{ns}.Details

namespace ShulchanAruch.{ns}.Detail.PairWitnesses
open Orach Orach.Detail

set_option maxRecDepth 8192
set_option maxHeartbeats 3000000

-- An empty guard list passes vacuously. The surrounding text still needs review.
private def both (cs : List Clause) (a b : Nat) (fs : Facts) : Prop :=
  (cs[a-1]?.map (·.assess fs), cs[b-1]?.map (·.assess fs)) =
    (some .supported, some .supported)

"""]
    for (s, k, a, b), case in sorted(reviews.items()):
        facts = ", ".join(f"({q(key)}, .{'yes' if val else 'no'})" if type(val) is bool
                          else f"({q(key)}, .amount {val})" for key, val in case["facts"].items())
        out.append(f"example : both {code}{s:03}_{k} {a} {b} [{facts}] := by unfold both; decide\n")
    out.append(f"\nend ShulchanAruch.{ns}.Detail.PairWitnesses\n")
    return "".join(out)


def url(ref):
    slug = re.sub(r" (\d+[ab]?(?::[0-9ab:-]+)?)$", r".\1", ref)
    return "https://www.sefaria.org/" + quote(slug.replace(" ", "_").replace(":", "."), safe=",._'")


def citations(row, sources):
    out = []
    for sid in row["sources"].split():
        d = sources[sid]
        out.append(f"- [{d['ref']}]({url(d['ref'])}) · ״{d['quote']}״ · {d['edition']} · {d['license']}")
    return out


def render(code, kind, cases, sources):
    rows = [(k, r) for k, r in sorted(cases.items()) if r["kind"] == kind]
    title = "בירור ההקשר" if kind == "context_conflict" else "קריאות מתחרות בהתראות"
    other = "context_conflict" if kind == "conflict" else "conflict"
    base = f"../../../rules/commentary/{code}"
    name = {"cm": "חושן משפט", "eh": "אבן העזר"}[code]
    counts = Counter(r["via"] for _, r in rows)
    out = [f"# {name} · {title}", "",
           f"[סריקה](README.md) · [המחקר המשלים]({KINDS[other]}) · [מראי מקום]({base}/sources.tsv) · "
           f"[מפתח השורות](../../../rules/review/{code}/pairs.tsv) · [נתוני הבדיקה](review.jsonl)", "",
           f"{len(rows)} זוגות · " + " · ".join(f"{s} {counts[k]}" for k, s in VIA.items() if counts[k]),
           "", "מחקר פרשני בלבד. המספרים מציינים שורות באותו סעיף. הסיווג מתאר את בסיס ההסבר. "
           "התאמתו למודל היא עבודת העורכים. מראה מקום לתשובה מכלי שני מיוחס למקור המביא אותה. "
           "הסריקה המקורית נשמרת ואין כאן הכרעה למעשה.", ""]
    primary = sum(any(sources[sid]["category"] == "Responsa"
                      for v in [r, *r["studies"].values()] for sid in v["sources"].split())
                  for _, r in rows)
    out.extend([f"בכל זוג נבדק פירוש. ב־{primary} זוגות נבדק גם קטע מתשובה במקור, "
                "לרבות השוואות למקרים אחרים. יתר ההפניות לתשובות הן דרך מקורות ביניים.",
                "", "[מדריך לקריאת המחקר](../../../rules/review/PAIR_REVIEW.md) · "
                f"[בדיקות הקלט](../../../ShulchanAruch/{SUPPORTED[code]}/PairWitnesses.lean) · "
                f"[ניסויי תחולה](../../../ShulchanAruch/{SUPPORTED[code]}/ReviewCases.lean)", ""])
    opened = [f"{s}:{k} ({a}, {b})" for (s, k, a, b), r in rows if r["reason"] == "open"]
    if code == "eh":
        out += ["[עיון נוסף בשלוש השאלות הפתוחות](refinements.md)", ""]
    if opened:
        out += ["**נשארו פתוחים** · " + " · ".join(opened), ""]
    for (s, k, a, b), r in rows:
        out += [f"## {s}:{k} · {a} ↔ {b} · {REASON[r['reason']]}", "",
                f"`{r['reading']} / {r['issue']}` · {VIA[r['via']]}", "",
                f"- **{a} · {r['left']}** · `{r['result_a']}` · {r['excerpts'][0]}",
                f"- **{b} · {r['right']}** · `{r['result_b']}` · {r['excerpts'][1]}", ""]
        if kind == "conflict":
            out += ["**קלט הסריקה** · " + " · ".join(
                f"{label} = {value}" for label, value in r["facts"].items()), ""]
        out += [r["note"], "", *citations(r, sources), ""]
        for v in r["studies"].values():
            out += [f"### {v['title']} · {VIA[v['via']]}", "", v["note"], "",
                    *citations(v, sources), ""]
    return "\n".join(out)


SCAN = KEY + " witness page url reading note"


def print_audit(reviews, topics, scans):
    """Check the binding and render manual image observations separately from API quotes."""
    grouped, seen = defaultdict(list), set()
    for scan in scans:
        addr = tuple(int(scan[k]) for k in KEY.split())
        mark = scan["url"], scan["reading"]
        require(addr in reviews and reviews[addr]["reason"] == "open" and mark not in seen
                and re.fullmatch(r"https://[^\s()]+", scan["url"]) and re.search("[א-ת]", scan["reading"]),
                f"Invalid printed witness {addr}")
        seen.add(mark)
        grouped[addr].append(scan)
    require(set(grouped) == {k for k, r in reviews.items() if r["reason"] == "open"},
            "Printed evidence required for every open pair")
    out = ["# Even HaEzer · Printed witnesses", "",
           "[Studies and digital texts](refinements.md) · [Observation ledger](../../../rules/commentary/eh/facsimiles.tsv)", "",
           "These are manual readings of page images. The checks bind each observation to its pair. "
           "They cannot verify the image or determine the author’s original wording. "
           "The Hebrew snippets identify the lines, with punctuation and spacing normalized.", "",
           "The title pages identify [Apei Ravrevei, Fürth](https://books.google.com/books?id=AGcZGIlZ5n4C&pg=PP5) "
           "(1726 in the catalog), [Maharil, Kraków](https://www.daat.ac.il/daat/vl/mahril/mahril01.pdf#page=1) "
           "and [Pesakim u-Khetavim, Venice](https://archive.org/details/pesakimukhetavim00isse/page/n4/mode/1up). "
           "A commentary quoting a responsum is an indirect witness. Earlier prints cannot establish "
           "what appeared in a later edition identified only by a digital label. In particular the "
           "[catalog record](https://iiif.nli.org.il/IIIFv21/990017220450205171/manifest) says Lemberg "
           "where the commentary transcription says Vilna 1876. The point at which any variation entered "
           "the transmission remains unknown.", ""]
    for topic in topics:
        addr = tuple(int(topic[k]) for k in KEY.split())
        out.extend([f"## {addr[0]}:{addr[1]} · {topic['title']}", "", topic["remaining"], ""])
        for r in grouped[addr]:
            out.extend([f"### [{r['witness']} · {r['page']}]({r['url']})", "",
                        f"> {r['reading']}", "", r["note"], ""])
    return "\n".join(out)


def followup(reviews, sources, topics):
    """Read the three questions in the specified order, using the same evidence ledger."""
    out = ["# Even HaEzer · Three open questions", "",
           "[Context comparisons](context-review.md) · [Alerts](competition.md) · "
           "[Lean experiments](../../../ShulchanAruch/EvenHaEzer/ReviewCases.lean) · "
           "[Evidence](../../../rules/commentary/eh/sources.tsv)", "",
           "Each question starts with the original pair. The examples test specific readings. "
           "They leave the baseline unchanged and provide no practical ruling. "
           "See the [printed witnesses](print-audit.md) for page images, variant readings "
           "and the limits of each identification.", ""]
    seen = set()
    for topic in topics:
        key = tuple(int(topic[name]) for name in KEY.split())
        require(key in reviews and key not in seen, f"Invalid follow-up {key}")
        seen.add(key)
        r = reviews[key]
        s, k, a, b = key
        sequence = topic["sequence"].split()
        group = r["studies"]
        require(sequence and len(sequence) == len(set(sequence)) and set(sequence) <= group.keys(),
                f"Unknown or repeated reading {key}")
        out += [f"## {s}:{k} · {topic['title']}", "",
                f"- **{a}** · `{r['result_a']}` · {r['excerpts'][0]}",
                f"- **{b}** · `{r['result_b']}` · {r['excerpts'][1]}", "",
                topic["analysis"], "", topic["remaining"], "", r["note"], ""]
        for name in sequence:
            study = group[name]
            out += [f"### {study['title']} · {VIA[study['via']]}", "", study["note"], "",
                    *citations(study, sources), ""]
    require(seen == {k for k, r in reviews.items() if r["reason"] == "open"},
            "Review each open Even HaEzer pair individually")
    return "\n".join(out)


def build(code, online=False):
    src = ROOT / "rules/commentary" / code
    sources = source_index(table(src / "sources.tsv", SOURCE))
    pairs = table(ROOT / "rules/review" / code / "pairs.tsv", PAIR)
    reviews = bind(baseline(code), pairs, table(src / "studies.tsv", STUDY), sources)
    if online:
        verify_sources(sources)
    results = ROOT / "results/consistency" / code
    files = {results / path: render(code, kind, reviews, sources) for kind, path in KINDS.items()}
    if code == "eh":
        topics = list(table(src / "followup.tsv", KEY + " title analysis remaining sequence"))
        files[results / "print-audit.md"] = print_audit(reviews, topics, table(src / "facsimiles.tsv", SCAN))
        files[results / "refinements.md"] = followup(reviews, sources, topics)
    files[results / "review.jsonl"] = "".join(
        json.dumps(r, ensure_ascii=False, sort_keys=True) + "\n" for _, r in sorted(reviews.items()))
    files[ROOT / "ShulchanAruch" / SUPPORTED[code] / "PairWitnesses.lean"] = witnesses(code, reviews)
    print(code, len(reviews), "pairs,", len(sources), "extracts,",
          sum(r["reason"] == "open" for r in reviews.values()), "open")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    parser.add_argument("--online", action="store_true", help="verify passages against Sefaria")
    available = [b for b in SUPPORTED if b in books()]
    parser.add_argument("--book", choices=available)
    args = parser.parse_args()
    for code in [args.book] if args.book else available:
        for path, text in build(code, args.online).items():
            if args.write:
                path.write_text(text, encoding="utf-8")
            else:
                require(path.is_file() and path.read_text(encoding="utf-8") == text, f"Stale {path}")


if __name__ == "__main__":
    main()
