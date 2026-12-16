"""Replay the second OC review, preserving the original witness and row identity."""
import argparse
import csv
import hashlib
import io
import json
from collections import Counter, defaultdict
from html import escape

from consistency import matches
from profiles import load
from review import REPORT, REVIEW, baseline

SHA = "26ca3d17c3bb29c58534bc2277e673f31dcd68ea4d4d3c5d0fe3022edc53c11d"
STATUS = {
    "guards": "אין קלט משותף תקף לפי התנאים והאילוצים",
    "issue": "שאלות נפרדות",
    "reading": "עמדות נפרדות",
    "answer": "תוצאה תואמת לאחר תיקון",
    "open": "פתוח",
}


def snapshot():
    data = (REVIEW / "expanded.jsonl").read_bytes()
    if hashlib.sha256(data).hexdigest() != SHA:
        raise ValueError("Expanded baseline changed")
    evidence = {}
    original = baseline()
    for item in map(json.loads, data.splitlines()):
        key = item["siman"], item["seif"]
        arms = {r["row"]: r for r in item["rows"]}
        pairs = {}
        for a, b, facts in item["cases"]:
            left, right = arms[a]["tag"], arms[b]["tag"]
            if (a >= b or (a, b) in pairs or (*key, a, b) in original
                    or left[:2] != right[:2] or left[2] == right[2]
                    or not all(matches(arms[j]["guards"], facts) for j in (a, b))):
                raise ValueError(f"Invalid witness {key} {a} {b}")
            pairs[a, b] = facts
        if key in evidence or not pairs:
            raise ValueError(f"Bad section {key}")
        evidence[key] = arms, pairs
    return evidence


def decisions(evidence, path=REVIEW / "expanded.tsv"):
    notes = {}
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.reader(f, delimiter="\t")
        if next(reader) != "siman seif reason explanation open_pairs".split():
            raise ValueError("Unexpected review columns")
        for s, k, reason, note, pending in reader:
            key = int(s), int(k)
            pairs = [] if pending == "-" else [tuple(map(int, p.split("-"))) for p in pending.split(",")]
            if (key in notes or key not in evidence or not note.strip()
                    or reason not in {"scope", "inputs", "mapping", "readings", "open", "mixed"}
                    or len(pairs) != len(set(pairs)) or not set(pairs) <= evidence[key][1].keys()):
                raise ValueError(f"Invalid review at {key}")
            notes[key] = reason, note, set(pairs)
    if notes.keys() != evidence.keys():
        raise ValueError("Missing section reviews")
    return notes


def classify(left, right, active):
    if left[1] != right[1]:
        return "issue"
    if left[2] == right[2]:
        return "answer"
    if left[0] != right[0]:
        return "reading"
    return "open" if active else "guards"


def reports():
    evidence = snapshot()
    notes = decisions(evidence)
    _, rows, ps = load()["oc"]
    with (REPORT / "scan.jsonl").open(encoding="utf-8") as f:
        scan = list(map(json.loads, f))
    if [(x["siman"], x["seif"]) for x in scan] != list(rows):
        raise ValueError("Incomplete scan")
    live = set()
    for item in scan:
        for f in item["findings"]:
            if f["kind"] == "unreachable":
                raise ValueError("A rule became unreachable")
            if f["kind"] == "conflict":
                live.add((item["siman"], item["seif"], *f["rows"]))
    counts = Counter()
    pages = defaultdict(list)
    pending = []
    log = io.StringIO()
    writer = csv.writer(log, delimiter="\t", lineterminator="\n")
    writer.writerow("siman seif a b status reason explanation".split())
    for key, (arms, pairs) in evidence.items():
        s, k = key
        tags = ps[key].tags
        reason, note, expected = notes[key]
        start = (s-1)//40*40+1
        page = f"review-{start:03}.md"
        lines = pages[page]
        lines += [f"## {s}.{k}", "", f"[הסעיף](../../details/From{start:03}.md#סימן-{s}) · "
                  f"[פירושים בספריא](https://www.sefaria.org/Shulchan_Arukh,_Orach_Chayim.{s}.{k}?with=Commentary)",
                  "", note, ""]
        if expected:
            pending.append(f"* [{s}.{k}]({page}#{s}{k}) · " +
                           ", ".join(f"{a}–{b}" for a, b in sorted(expected)))
        for a, b in sorted(pairs):
            active = (*key, a, b) in live
            state = classify(tags[a], tags[b], active)
            if active != ((a, b) in expected) or active != (state == "open"):
                raise ValueError(f"Unexpected outcome {key} {a} {b}")
            counts[state] += 1
            writer.writerow([s, k, a, b, state, reason, note])
            facts = json.dumps(pairs[a, b], ensure_ascii=False)
            lines += [f"* **{a}–{b}** · {STATUS[state]} · קלט קודם `{facts}`"]
        lines.append("")
        for j, arm in sorted(arms.items()):
            c = rows[key][j-1]
            if not c.guards or any(getattr(c, n) != arm[n] for n in ("first", "last", "excerpt", "role", "layer")):
                raise ValueError(f"Source moved or guard erased {key} {j}")
            lines += [f"* **{j}** · מילים {c.first}–{c.last} · ״{escape(c.excerpt, quote=False)}״",
                      f"  * קודם · `{arm['guards']}` ← {escape(arm['outcome'], quote=False)} · `{' / '.join(arm['tag'])}`",
                      f"  * כעת · `{c.guards}` ← {escape(c.outcome, quote=False)} · `{' / '.join(tags[j])}`"]
        lines.append("")
    lines = ["# הסבב השני · אורח חיים", "",
             "[סריקת Lean](README.md) · [תוצאות לפי זוג](pairs.tsv) · [פירושים](commentary.md) · "
             "[הסבב הראשון](review.md) · [עדויות קודמות](../../../rules/review/expanded.jsonl)", "",
             f"מתוך 1,353 חשדות בגרסה `d9f0333` נבדקו כאן {sum(counts.values()):,} זוגות "
             f"ב־{len(notes)} סעיפים. חמשת הזוגות הפתוחים מהסבב הראשון נשמרו בנפרד. "
             "בכל סעיף נבדק הנוסח לצד ההקשר. מספר שורות יכולות להשתתף באותו תיקון.", "",
             "| מצב הזוג לאחר הסריקה | מספר |", "|---|---:|"]
    lines += [f"| {label} | {counts[state]} |" for state, label in STATUS.items()]
    lines += ["", "בטבלה כל זוג מופיע פעם אחת. בודקים לפי הסדר אם השאלה הופרדה, אם התוצאה זהה, "
              "אם השיטות שונות ולבסוף אם יש קלט תקף שמפעיל את שני הכללים. ייתכנו כמה תיקונים באותו זוג. "
              "ההסבר לכל סעיף משותף לזוגות שבו. ההצעות לפענוח התנאים טעונות ביקורת. "
              "שתי שורות יכולות להישאר פתוחות גם אם פירוש מסוים מציע דרך להכריע ביניהן.", "",
              "## מקרים פתוחים", "", *pending, "", "## פירוט לפי סימנים", ""]
    out = {"pairs.tsv": log.getvalue()}
    for page, body in sorted(pages.items()):
        start = int(page[7:10])
        heading = f"סימנים {start}–{min(start+39,697)}"
        lines += [f"* [{heading}]({page})"]
        out[page] = "\n".join([f"# {heading}", "", "[חזרה לבירור](expanded.md)", "", *body])
    out["expanded.md"] = "\n".join(lines) + "\n"
    return out


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    for name, text in reports().items():
        path = REPORT / name
        if args.write:
            path.write_bytes(text.encode())
        elif not path.exists() or path.read_bytes() != text.encode():
            raise SystemExit(f"Stale {name}. Run make consistency.")
