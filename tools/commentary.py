"""Look up Sefaria references and separately attributed notes for one OC seif."""
import argparse
import csv
import hashlib
import json
import re
from collections import defaultdict
from urllib.parse import quote

from review import REPORT, ROOT

DATA = ROOT / "rules/commentary"
INDEX_SHA = "118322a27dbf2e3fc9f9389fbe3603cf15ca3ca442d3be98907e37123e45eda9"
WORKS = ["Mishnah Berurah", "Magen Avraham", "Turei Zahav on Shulchan Arukh, Orach Chayim",
         "Biur Halacha", "Be'er HaGolah on Shulchan Arukh, Orach Chayim"]
KINDS = {"context": "רקע", "direct": "דיון ישיר", "scope": "תחולה",
         "dispute": "מחלוקת", "cross": "השוואה לסעיף אחר"}


def index():
    path = DATA / "links.tsv"
    if hashlib.sha256(path.read_bytes()).hexdigest() != INDEX_SHA:
        raise ValueError("Commentary index changed")
    by_key = {}
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.reader(f, delimiter="\t")
        if next(reader) != ["siman", "seif", *WORKS]:
            raise ValueError("Unexpected commentary columns")
        for s, k, *cells in reader:
            key = int(s), int(k)
            if key in by_key or len(cells) != len(WORKS):
                raise ValueError(f"Invalid commentary index at {key}")
            refs = {}
            for work, cell in zip(WORKS, cells):
                ids = [] if cell == "-" else cell.split()
                if len(ids) != len(set(ids)) or any(not re.fullmatch("[0-9:-]+", x) for x in ids):
                    raise ValueError(f"Bad reference at {key}")
                refs[work] = [work + " " + x for x in ids]
            by_key[key] = refs
    return by_key


def notes(links, path=DATA / "notes.tsv"):
    cited = {ref for row in links.values() for refs in row.values() for ref in refs}
    entries = defaultdict(dict)
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.reader(f, delimiter="\t")
        if next(reader) != "siman seif sourceRef kind note".split():
            raise ValueError("Unexpected commentary notes columns")
        for s, k, ref, kind, note in reader:
            key = int(s), int(k)
            if (key not in links or ref in entries[key] or not note.strip() or kind not in KINDS
                    or ref not in cited or (kind != "cross" and
                                            not any(ref in v for v in links[key].values()))):
                raise ValueError(f"Invalid commentary note at {key}: {ref}")
            entries[key][ref] = kind, note
    return entries


def url(ref):
    work, num = ref.rsplit(" ", 1)
    return "https://www.sefaria.org/" + quote(work.replace(" ", "_"), safe=",") + "." + num.replace(":", ".")


def render(links, entries):
    with (REPORT / "scan.jsonl").open(encoding="utf-8") as f:
        scan = list(map(json.loads, f))
    if list(links) != [(x["siman"], x["seif"]) for x in scan]:
        raise ValueError("Mismatched commentary addresses")
    issues = {(x["siman"], x["seif"]) for x in scan
              if any(v["kind"] in {"conflict", "gap"} for v in x["findings"])}
    if issues - entries.keys():
        raise ValueError(f"Missing evidence review for {issues - entries.keys()}")
    lines = ["# פירושים לצד ממצאי הבדיקה", "", "[הסריקה](README.md) · [הבירור השני](expanded.md) · "
             "[מפתח הפירושים](../../../rules/commentary/links.tsv) · "
             "[תוצאות לכל זוג](experiments.md) · [ניסויים ב־Lean](../../../ShulchanAruch/Consistency/Experiments.lean)", "",
             f"עיינו ב־{sum(map(len, entries.values()))} הפניות ב־{len(entries)} סעיפים. "
             "נכללו כל הסעיפים שנותרו בהם חשדות מותנים, שלושת פערי הכיסוי וסעיף ביקורת שכ״ה י״א. "
             "הסיכומים הם קריאות מוצעות. קישור בספריא כשלעצמו אינו ראיה לעמדת הפרשן.", "",
             "## מה משתנה בניסויים", "",
             "[הבדיקה המלאה](experiments.md) מכסה את כל הזוגות שנותרו אחרי [בירור ההקשר](context-review.md). "
             "בטבלה הבאה מובאות שש דוגמאות ובדיקת כיסוי אחת. לכל זוג אפשר להריץ "
             "`lake env lean --run Compare.lean SIMAN SEIF` עם נתוני המקרה.", "",
             "כל ניסוי משתמש בעותק של הכללים. הסריקה הראשית מייצגת את נוסח היסוד וההגהות בלבד. "
             "בכל ניסוי הבודק מחפש גם שורה שהתיקון הפך בלתי אפשרית.", "",
             "| סעיף | הנחת הפירוש | תוצאה בעותק |", "|---|---|---|",
             "| 90.12 | משנה ברורה צ ס״ק מג, יציאה לבית המדרש ללמוד | המקרה המסוים מותר בריצה. היעד הכללי נשאר פתוח |",
             "| 204.7 | משנה ברורה רד ס״ק מ ומב, השערה שהנאת החך מבחינה בין מטרות השתייה | שתי חפיפות נעלמות. הצירוף המסוים הוא הסקה שלנו |",
             "| 298.8 | מגן אברהם תרכד ס״ק ז, יום הכיפורים שחל בשבת | בענף האש החדשה נשארת שלילת הברכה |",
             "| 301.13 | משנה ברורה שא ס״ק נא, מניעת צער גם כשנחסך לכלוך | ההיתר נשמר במקרה המשולב |",
             "| 316.2 | משנה ברורה שטז ס״ק ז, הבחנה לפי יכולת להישמט | החשד נעלם בהנחה זו. גדרי המחלה עוד שנויים במחלוקת |",
             "| 345.11 | משנה ברורה שמה ס״ק מב, רוחב חסר גם בעומק עשרה ומעלה | פער הכיסוי בגומא נסגר בסיווג מקום פטור |",
             "| 671.5 | משנה ברורה תרעא ס״ק כב–כג, הבחנה לפי פתח ישיר לחצר | החלון ופתח החצר מופרדים |", "",
             "## היקף המפתח", "", "| פירוש | סעיפים עם קישור | הפניות לפי סעיף |", "|---|---:|---:|"]
    for work in WORKS:
        sizes = [len(v[work]) for v in links.values()]
        lines.append(f"| {work} | {sum(bool(n) for n in sizes):,} | {sum(sizes):,} |")
    for (s, k), row in sorted(entries.items()):
        lines += ["", f"## {s}.{k}", "", f"[לסעיף ולפירושים בספריא](https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.{s}.{k}?with=Commentary)", ""]
        for ref, (kind, note) in sorted(row.items()):
            lines.append(f"* [{ref}]({url(ref)}) · **{KINDS[kind]}** · {note}")
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("address", type=int, nargs="*")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args()
    links = index()
    studies = notes(links)
    if args.write or args.check:
        if args.address:
            parser.error("Select a section or generate the report, not both")
        path = REPORT / "commentary.md"
        data = render(links, studies).encode()
        if args.write:
            path.write_bytes(data)
        elif not path.is_file() or path.read_bytes() != data:
            raise SystemExit("Stale commentary report. Run make consistency.")
    else:
        key = tuple(args.address)
        if key not in links:
            parser.error("Expected OC SIMAN SEIF")
        refs = dict.fromkeys(ref for group in links[key].values() for ref in group)
        refs.update(studies.get(key, {}))
        for ref, item in refs.items():
            print(ref, url(ref))
            if item:
                print(KINDS[item[0]], item[1])
        if not refs:
            print("No indexed references for this section.")
