"""Replay the original OC alerts against their source spans and current Lean scan."""
import argparse
import csv
import hashlib
import json
from collections import Counter
from html import escape

from consistency import matches
from profiles import ROOT, load

REVIEW = ROOT / "rules/review"
REPORT = ROOT / "results/consistency/oc"
BASELINE_SHA = "e50f9a16cb1ecc65bf723a26510fa95a92ac617f19aaa23a86b7cf9c1ff94d6e"
CATEGORIES = {
    "encoding": "תנאי חסר או שגוי בקידוד",
    "incompatible_inputs": "הקלט צירף עובדות שאינן מתיישבות",
    "different_issues": "השוואה בין שאלות שונות",
    "unresolved": "נותר לבירור",
}


def baseline():
    data = (REVIEW / "baseline.jsonl").read_bytes()
    if hashlib.sha256(data).hexdigest() != BASELINE_SHA:
        raise ValueError("Original OC evidence changed")
    cases = {}
    for old in map(json.loads, data.splitlines()):
        left, right = old["arms"]
        key = old["siman"], old["seif"], left["row"], right["row"]
        if (key in cases or left["tag"][:2] != right["tag"][:2] or left["tag"][2] == right["tag"][2]
                or not all(matches(a["guards"], old["facts"]) for a in old["arms"])):
            raise ValueError(f"Invalid original witness for {key}")
        cases[key] = old
    return cases


def judgments(path, cases):
    notes = {}
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.reader(f, delimiter="\t")
        if next(reader) != "siman seif a b category explanation".split():
            raise ValueError("Unexpected review columns")
        for s, k, a, b, category, note in reader:
            key = tuple(map(int, (s, k, a, b)))
            if key in notes or category not in CATEGORIES or not note.strip():
                raise ValueError(f"Invalid review for {key}")
            notes[key] = category, note
    if notes.keys() != cases.keys():
        raise ValueError(f"Unmatched reviews {notes.keys() ^ cases.keys()}")
    return notes


def replay(key, old, category, rows, tags, conflicts):
    # Disallow making a conflict disappear by dropping a guard, moving a
    # quotation, renaming a reading, or equating formerly different answers.
    for arm in old["arms"]:
        j = arm["row"]
        c = rows[j-1]
        if (not c.guards or any(getattr(c, n) != arm[n] for n in ("first", "last", "excerpt", "layer"))
                or tags[j][::2] != tuple(arm["tag"][::2])):
            raise ValueError(f"Changed evidence or disabled branch at {key}")
        if category != "different_issues" and tags[j][1] != arm["tag"][1]:
            raise ValueError(f"Changed question at {key}")
    if (tags[key[2]][1] != tags[key[3]][1]) != (category == "different_issues"):
        raise ValueError(f"Review does not explain the issue mapping at {key}")
    if (key in conflicts) != (category == "unresolved"):
        raise ValueError(f"Lean and review disagree at {key}")


def report():
    cases = baseline()
    notes = judgments(REVIEW / "oc.tsv", cases)
    _, rows, profiles = load()["oc"]
    with (REPORT / "scan.jsonl").open(encoding="utf-8") as f:
        scan = list(map(json.loads, f))
    if [(x["siman"], x["seif"]) for x in scan] != list(rows):
        raise ValueError("Incomplete scan")
    findings = {(x["siman"], x["seif"], *v["rows"]): v for x in scan
                for v in x["findings"] if v["kind"] == "conflict"}
    if any(v["kind"] == "unreachable" for x in scan for v in x["findings"]):
        raise ValueError("Check unreachable rules before accepting corrections")
    counts = Counter(c for c, _ in notes.values())
    unresolved = findings.keys() & cases.keys()
    lines = ["# בירור התראות העקביות המקוריות באורח חיים", "",
             "[הסריקה הנוכחית](README.md) · [העדויות המקוריות](../../../rules/review/baseline.jsonl) · "
             "[הסיווגים והנימוקים](../../../rules/review/oc.tsv)", "",
             f"בגרסה `c0705d5` מופו 512 קריאות. נמצאו {len(cases)} זוגות ב־{len({k[:2] for k in cases})} סעיפים. "
             "בדקנו כל זוג מול נוסח הסעיף. הסיווג הוא הצעת קריאה של צוות הקידוד. "
             "אין כאן קביעה הלכתית או הוכחה לסתירה בנוסח.", "",
             "| סיווג לפי הסיבה העיקרית | זוגות |", "|---|---:|"]
    lines += [f"| {label} | {counts[c]} |" for c, label in CATEGORIES.items()]
    lines += ["", f"לאחר התיקון {len(cases)-len(unresolved)} מהזוגות אינם מסומנים עוד. "
              f"{len(unresolved)} נשארו פתוחים ב־{len({k[:2] for k in unresolved})} סעיפים. "
              f"המיפוי הרחב העלה עוד {len(findings)-len(unresolved):,} זוגות מותנים "
              "ב[רשימת החשדות](conflict.md). הם מחוץ לסבב הבירור הזה. "
              "[מקרים שתלויים בהקשר](context_conflict.md) נספרים בנפרד.", "",
              "השחזור בודק שהקלט הישן הפעיל את שתי השורות. הסריקה החדשה מחפשת כל קלט אפשרי לפי התנאים "
              "והאילוצים הנוכחיים. כל אחת מהשורות עדיין ניתנת להפעלה בנפרד. "
              "ההסברים מציינים גם הנחות פרשניות שראוי לבדוק מחדש.", ""]
    for category in ("unresolved", "encoding", "incompatible_inputs", "different_issues"):
        lines += ["## " + CATEGORIES[category], ""]
        for key, old in sorted(cases.items()):
            if notes[key][0] != category:
                continue
            s, k, a, b = key
            tags = profiles[s, k].tags
            replay(key, old, category, rows[s, k], tags, findings)
            page = (s-1)//40*40 + 1
            lines += [f"### [{s}.{k}](../../details/From{page:03}.md#סימן-{s}) · שורות {a}, {b}", "",
                      notes[key][1], "", "קלט מקורי · `" + json.dumps(old["facts"], ensure_ascii=False) + "`", ""]
            for arm in old["arms"]:
                j = arm["row"]
                c = rows[s, k][j-1]
                lines += [f"* {j} · מילים {c.first}–{c.last} · ״{escape(c.excerpt, quote=False)}״",
                          f"  * במקור · `{arm['guards']}` ← {escape(arm['outcome'], quote=False)} "
                          f"· `{' / '.join(arm['tag'])}`",
                          f"  * כעת · `{c.guards}` ← {escape(c.outcome, quote=False)} · `{' / '.join(tags[j])}`"]
            if key in findings:
                result = "עדיין קיימת חפיפה · `" + json.dumps(findings[key]["facts"], ensure_ascii=False) + "`"
            elif category == "different_issues":
                result = "לכל תפקיד שאלה נפרדת"
            else:
                result = "לא נמצא קלט משותף תקף"
            lines += ["", f"בדיקה חוזרת · {result}", ""]
    return "\n".join(lines)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args()
    data = report().encode()
    path = REPORT / "review.md"
    if args.write:
        path.write_bytes(data)
    elif not path.is_file() or path.read_bytes() != data:
        raise SystemExit("Stale OC review. Run make consistency.")
