"""Audit OC clause spans against the typography of the pinned Hebrew export."""
import argparse
import hashlib
import re
from collections import Counter
from html.parser import HTMLParser

from corpus import ROOT, book, plain
from details import NOTES, read

OUT = ROOT / "results/consistency/oc"
FIELDS = ("siman seif row first last layer role print review flags "
          "outcome_match guard_match small_only_terms anchor").split()


class PrintMap(HTMLParser):
    """Track small print per character before projecting onto normalized words."""

    def __init__(self):
        super().__init__()
        self.depth = 0
        self.chars = []
        self.flags = []

    def handle_starttag(self, tag, attrs):
        if tag == "small":
            self.depth += 1
        elif tag == "br":
            self.handle_data(" ")

    def handle_endtag(self, tag):
        if tag == "small":
            self.depth -= 1
            if self.depth < 0:
                raise ValueError("Unmatched small-print closing tag")

    def handle_data(self, text):
        self.chars.extend(text)
        self.flags.extend([bool(self.depth)] * len(text))


def normalize(raw):
    parser = PrintMap()
    parser.feed(raw)
    parser.close()
    text = "".join(parser.chars)
    if parser.depth or " ".join(text.split()) != plain(raw):
        raise ValueError("Cannot align print metadata to the pinned text")
    flags = []
    for match in re.finditer(r"\S+", text):
        if flags:
            flags.append(False)
        flags.extend(parser.flags[match.start():match.end()])
    return plain(raw), flags


def kind(text, flags):
    if len(text) != len(flags):
        raise ValueError("Print metadata length mismatch")
    letters = {small for ch, small in zip(text, flags) if ch.isalnum()}
    if not letters:
        return "none"
    if len(letters) > 1:
        return "mixed"
    return "small" if True in letters else "regular"


def locations(fragment, text, flags):
    return {kind(fragment, flags[m.start():m.end()])
            for m in re.finditer(re.escape(fragment), text)}


def inspect_seif(raw, addr, clauses):
    text, flags = normalize(raw)
    words = list(re.finditer(r"\S+", text))
    for j, c in enumerate(clauses, 1):
        if not 1 <= c.first <= c.last <= len(words):
            raise ValueError(f"Bad offsets at {addr} row {j}")
        lo, hi = words[c.first-1].start(), words[c.last-1].end()
        if text[lo:hi] != c.excerpt:
            raise ValueError(f"Bad excerpt at {addr} row {j}")
        style = kind(c.excerpt, flags[lo:hi])
        outcome = ("whole" if c.outcome == c.excerpt else "span" if c.outcome in c.excerpt
                   else "seif" if c.outcome in text else "absent")
        atoms = [v for g in c.guards.split("+") if g for v in g.lstrip("!").split("~")]
        guards = ("empty" if not atoms else "span" if all(v in c.excerpt for v in atoms)
                  else "seif" if all(v in text for v in atoms) else "absent")
        issues = []
        if style == "mixed":
            issues.append("mixed")
        elif style != {"M": "regular", "G": "small"}[c.layer]:
            issues.append("check_layout")
        local = locations(c.outcome, c.excerpt, flags[lo:hi])
        terms = []
        if c.layer == "M":
            if "הגה " in c.excerpt:
                issues.append("inline_gloss")
            if local == {"small"}:
                issues.append("small_outcome_here")
            if locations(c.outcome, text, flags) == {"small"}:
                issues.append("small_outcome_only")
            terms = [a for a in atoms if locations(a, text, flags) == {"small"}]
            if terms:
                issues.append("small_guard_only")
        elif local and local != {"small"}:
            issues.append("check_gloss_outcome")
        signature = hashlib.sha256(c.lean().encode()).hexdigest()[:16]
        yield dict(zip(FIELDS, (*addr, j, c.first, c.last, c.layer, c.role, style,
                              int(bool(issues)), ",".join(issues) or "-", outcome, guards,
                              "+".join(terms) or "-", signature)), review_outcome=c.outcome)


def inventory():
    parts = book("oc", False)
    for (s, k), clauses in read(parts).items():
        yield from inspect_seif(parts[s-1][k-1], (s, k), clauses)


def report(rows):
    active = [r for r in rows if r["role"] not in NOTES]
    review = [r for r in active if r["review"]]
    attr = [r for r in active if r["layer"] == "M" and
            set(r["flags"].split(",")) & {"small_guard_only", "small_outcome_only", "inline_gloss"}]
    addresses = {(r["siman"], r["seif"]) for r in attr}
    nonlocal_text = sum(r["outcome_match"] in ("absent", "seif") or r["guard_match"] == "absent"
                        for r in active)
    lines = [
        "# ביקורת גבולות הדפוס באורח חיים", "",
        f"נבדקו {len(rows):,} שורות מול מהדורת למברג שבמאגר, מהן {len(active):,} שורות מעשיות. "
        f"ב־{len(review):,} מהשורות המעשיות נמצא סימן לבדיקת גבולות הקטע או הייחוס. "
        "דפוס קטן יכול לציין גם פירוש, תוספת או הפניה. הגודל לבדו אינו מזהה מחבר.", "",
        "[טבלת כל השורות](print-audit.tsv) · [הבודק](../../../tools/print_audit.py)", "",
        "## שורות מעשיות לפי הסיווג בקובץ העריכה", "",
        "| סיווג | דפוס רגיל | דפוס קטן | קטע מעורב | סך הכול |",
        "|---|---:|---:|---:|---:|"]
    for layer, name in [("M", "גוף"), ("G", "הגהה")]:
        counts = Counter(r["print"] for r in active if r["layer"] == layer)
        lines.append(f"| {name} | {counts['regular']:,} | {counts['small']:,} | "
                     f"{counts['mixed']:,} | {sum(counts.values()):,} |")
    lines += ["", f"ב־{len(attr)} שורות מעשיות שסומנו כגוף, ב־{len(addresses)} סעיפים, "
              "נמצאה המילה הגה ואחריה רווח, או שנוסח התוצאה או אחד מתנאי היסוד מופיע בסעיף רק בדפוס קטן. "
              "התאמה מילולית עשויה להיות מקרית. לא משנים שיוך אוטומטית.", "",
              "## תוצאות המופיעות בתוך הקטע המצוטט רק בדפוס קטן", "",
              "כל אחת מהשורות הבאות סומנה כגוף אף שלשון התוצאה בתוך הקטע נמצאת בדפוס קטן. "
              "יש לשמר את הקטע המלא ולברר את גבולותיו לפני ייחוס ההוראה.", ""]
    for r in active:
        if "small_outcome_here" in r["flags"].split(","):
            s, k, j = r["siman"], r["seif"], r["row"]
            start = 1 + ((s-1)//40)*40
            marker = "כולל סימן הגה מפורש" if "inline_gloss" in r["flags"] else "תוספת בדפוס קטן"
            lines.append(f"* [{s}.{k} שורה {j}](../../details/From{start:03}.md#סימן-{s}) "
                         f"· {r['review_outcome']} · {marker}")
    lines += ["", "## דוגמאות לבדיקת אדם", "",
              "* ג׳ ז · המילה ״לא״ נמצאת בתוספת בדפוס קטן. מחיקה מכנית של התוספת עלולה להפוך את הדין.",
              "* ל״ח א · הסייג אפילו אין לו צער נכלל בתוצאה של שורת גוף על אף סימן הגה מפורש.",
              "* צ׳ ח · חלופת הרכיבה הנזכרת בדפוס קטן משפיעה גם על תנאי האיסור וגם על תנאי ההיתר.",
              "* קס״ז א · הגבלת הדין ליום חול ולאכילה לבד נשענת על ההגהה שבסוף הסעיף.",
              "* שנ״ה ד · המילה הגה מופיעה בדפוס רגיל. אין לזהות כל טקסט בדפוס רגיל עם גוף המחבר.", "",
              "## איך קוראים את הטבלה", "",
              "מסננים לפי `review=1` לרשימת בדיקת הדפוס. העמודה `flags` מפרטת את הסיבות. "
              "`mixed` מציין קטע עם אותיות או ספרות משני סוגי הדפוס, "
              "`check_layout` מסמן הבדל בין הסיווג לדפוס ו־`check_gloss_outcome` מסמן הגהה שתוצאתה אינה רק בדפוס קטן. "
              "אותיות וספרות נבדקות בכל תו בנפרד, תוך התעלמות מסימני פיסוק. "
              "טווחי המילים כוללים את שני הקצוות ומתחילים באחת.", "",
              f"ב־{nonlocal_text:,} שורות מעשיות התוצאה אינה מופיעה ברצף בקטע המצוטט או שלפחות תנאי אחד "
              "אינו מופיע ברצף בסעיף. בעמודות ההתאמה נבדקות מחרוזות מדויקות. בתנאים מפרידים חלופות, "
              "מתעלמים מסימן השלילה הלוגי ומשאירים סימוני כמות. חוסר התאמה יכול לנבוע גם מפירוק, "
              "מהשלמת הקשר או מהבדל כתיב. אפילו התאמה מלאה אינה הוכחה לנכונות ההסקה.", ""]
    return "\n".join(lines)


def outputs(rows):
    lines = ["\t".join(FIELDS)]
    lines.extend("\t".join(str(r[k]) for k in FIELDS) for r in rows)
    return {OUT / "print-audit.tsv": "\n".join(lines) + "\n", OUT / "print-audit.md": report(rows)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args()
    rows = list(inventory())
    for path, text in outputs(rows).items():
        if args.write:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(text.encode())
        elif not path.is_file() or path.read_bytes() != text.encode():
            raise SystemExit(f"Stale {path}. Run python3 tools/print_audit.py --write")
    print(f"OC print audit checked {len(rows)} rows")


if __name__ == "__main__":
    main()
