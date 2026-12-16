"""Compile the annotated clauses. Never guess where a condition ends."""
import argparse
import csv
import io
import re
from collections import Counter
from dataclasses import dataclass
from html import escape
from corpus import ROOT, book, plain
from orach import OUT, GROUP_SIZE, QUANTITY, lean_test, q

SRC = ROOT / "rules/details"
PAGES = ROOT / "results/details"
CODE = OUT / "Details"
ROLES = dict(rule="דין", opinion="דעה", custom="מנהג", exception="חריג",
             preference="עדיפות", decision="הכרעה", doubt="ספק",
             classification="סיווג", definition="הגדרה", reason="טעם", reference="הפניה",
             illustration="דוגמה")
NOTES = {"definition", "reason", "reference", "illustration"}
LAYERS = dict(M="body", G="gloss")
HEADER = "-- Generated from rules/details by tools/details.py. Editorial classifications, guards and outcomes."


@dataclass(frozen=True)
class Clause:
    first: int
    last: int
    layer: str
    role: str
    guards: str
    outcome: str
    excerpt: str

    def lean(self):
        tests = ", ".join(group_lean(g) for g in self.guards.split("+") if g)
        return (f"⟨{self.first}, {self.last}, .{LAYERS[self.layer]}, .{self.role}, "
                f"[{tests}], {q(self.outcome)}⟩")


def group_lean(g):
    negative = g.startswith("!")
    options = g[int(negative):].split("~")
    if len(options) != len(set(options)):
        raise ValueError(f"Duplicate alternative in {g!r}")
    for obj in options:
        if not obj or obj != obj.strip() or re.search(r"[!|>+]", obj):
            raise ValueError(f"Malformed alternative in {g!r}")
        if re.search(r"[<≥=≤]", obj) and not re.fullmatch(r"[^<≥=≤]+[<≥=≤](?:0|[1-9][0-9]*)", obj):
            raise ValueError(f"Invalid quantity in {g!r}")
    tag = "noneOf" if negative else "anyOf"
    return f".{tag} [{', '.join(map(lean_test, options))}]"


def parse_seif(raw, lines):
    """Each quote consumes exactly the next words. Empty = reuse the SAME source span."""
    text = plain(raw)
    title = re.match(r"^<b>(.*?)</b>\s*<br>", raw)
    if title:
        if not lines or lines[0] != "H|" + plain(title[1]):
            raise ValueError("Missing or altered title")
        covered = [plain(title[1])]
        lines = lines[1:]
    else:
        covered = []
    n = len(" ".join(covered).split())
    entries = []
    types = {}
    for line in lines:
        body, quoted = line.split("|")
        label, implication = body.split(" ", 1)
        layer, role = label.split(".")
        guards, effect = implication.split(">")
        if (layer not in LAYERS or role not in ROLES or not effect.strip()
                or effect.strip() != effect or "\t" in line or quoted.strip() != quoted):
            raise ValueError(line)
        if quoted:
            first = n + 1
            n += len(quoted.split())
            covered.append(quoted)
        elif not entries:
            raise ValueError("No previous quote to share")
        if guards:
            groups = guards.split("+")
            for g in groups:
                group_lean(g)
                for term in g.lstrip("!").split("~"):
                    bound = QUANTITY.fullmatch(term)
                    name = bound[1] if bound else term
                    if name.strip() != name or types.setdefault(name, bool(bound)) != bool(bound):
                        raise ValueError(f"Inconsistent input name or type in {term!r}")
            if len(set(groups)) != len(groups) or any("!" + g in groups for g in groups):
                raise ValueError("Duplicate or contradictory condition " + guards)
        c = Clause(first, n, layer, role, guards, effect, covered[-1])
        if c in entries:
            raise ValueError("Duplicate implication at same words")
        entries.append(c)
    if not entries or " ".join(covered) != text:
        raise ValueError("Source mismatch. Check for omitted, reordered or repeated words.")
    return entries


def read(parts, src=None):
    expected = [(s, k) for s, row in enumerate(parts, 1) for k in range(1, len(row)+1)]
    rows = {}
    for path in sorted((SRC if src is None else src).glob("From*.txt")):
        for block in path.read_text(encoding="utf-8").strip().split("@"):
            if not block:
                continue
            address, *lines = block.rstrip("\n").splitlines()
            s, k = map(int, address.split("."))
            if (len(rows) >= len(expected) or (s, k) != expected[len(rows)]
                    or path.name != f"From{(s-1)//GROUP_SIZE*GROUP_SIZE+1:03}.txt"):
                raise ValueError(f"Missing, misplaced or duplicate section before {address}")
            try:
                rows[s, k] = parse_seif(parts[s-1][k-1], lines)
            except ValueError as err:
                raise ValueError(f"OC {address} {err}") from err
    if len(rows) != len(expected):
        raise ValueError(f"Missing OC {expected[len(rows)]}")
    return rows


def render_guards(guards):
    if not guards:
        return "בהקשר הסעיף"
    def group(g):
        options = escape(g.lstrip("!").replace("~", " או "), quote=False)
        return "שלילה של (" + options + ")" if g.startswith("!") else options
    return "<br>".join(group(g) for g in guards.split("+"))


def make(parts):
    readings = read(parts)
    files, imports, batches = {}, [], []
    counts = Counter()
    inventory = io.StringIO()
    writer = csv.writer(inventory, lineterminator="\n")
    writer.writerow(["siman", "seif", "words", "heading_words", "distinct_spans",
                     "guarded", "local", "notes", *ROLES, "source_file", "first_lean_line"])
    index = ["# אורח חיים · קידוד מחקרי לצד קטעי המקור", "",
             "[הסבר והרצה](../../README.md) · [עריכת הקריאות](../../rules/README.md) · "
             "[מלאי נפרד לכל סעיף](inventory.csv)", "",
             "עמודת המקור מציגה את מילות המהדורה. העורכים סיווגו את הקטעים וניסחו את התנאים והתוצאות. "
             "האות מ מציינת שיוך לגוף הטקסט והאות ה מציינת שיוך להגהה או לתוספת. "
             "כל שורה נקראת בתוך ההקשר המלא של הסעיף. הדעות מוצגות זו לצד זו. "
             "אין כאן הכרעה בין שיטות או אישור לנכונות הפירוש.", "",
             "| סימנים | סעיפים | עם תנאים | בהקשר הסעיף | מתוכן דעות | חריגים | קטעי הסבר |",
             "|---|---:|---:|---:|---:|---:|---:|"]
    for start in range(1, len(parts)+1, GROUP_SIZE):
        last = min(start+GROUP_SIZE-1, len(parts))
        module = f"From{start:03}"
        batch = f"part{start:03}"
        code = CODE / (module + ".lean")
        imports.append(f"import ShulchanAruch.Orach.Details.{module}")
        batches.append(batch)
        lines = [HEADER, "import ShulchanAruch.Orach.Detail", "",
                 "namespace ShulchanAruch.Orach.Detail", "",
                 "set_option maxRecDepth 12000", "set_option maxHeartbeats 5000000", ""]
        page = [f"# אורח חיים · {start}–{last}", "",
                "[למפתח](README.md) · [מקרא](../../rules/README.md) · "
                f"[לקובץ העריכה](../../rules/details/{module}.txt)", "",
                "**קידוד מחקרי** · עמודת המקור מציגה את מילות המהדורה. "
                "השיוך לגוף או להגהה, הסוג, התנאים והתוכן הם הצעת קריאה של העורכים.", ""]
        stats = Counter()
        for s in range(start, last+1):
            page.extend([f"## סימן {s}", "",
                         "| סעיף ושורה | סוג | תנאים מצטברים | תוכן | מקור |", "|---|---|---|---|---|"])
            for k, _ in enumerate(parts[s-1], 1):
                lines.append(f"def oc{s:03}_{k} : List Clause := [")
                stats["seifim"] += 1
                rows = readings[s, k]
                roles = Counter(c.role for c in rows)
                notes = sum(roles[r] for r in NOTES)
                guarded = sum(bool(c.guards) and c.role not in NOTES for c in rows)
                writer.writerow([s, k, rows[-1].last, rows[0].first-1, len({c.first for c in rows}),
                                 guarded, len(rows)-guarded-notes, notes,
                                 *(roles[r] for r in ROLES), code.relative_to(ROOT), len(lines)])
                for v, c in enumerate(rows, 1):
                    lines.append("  " + c.lean() + ",")
                    link = f"[{k}.{v}](../../{code.relative_to(ROOT)}#L{len(lines)})"
                    label = ("מ" if c.layer == "M" else "ה") + " · " + ROLES[c.role]
                    page.append(f"| {link} | {label} | {render_guards(c.guards)} | "
                                f"{escape(c.outcome, quote=False)} | {escape(c.excerpt, quote=False)} |")
                    stats[c.role] += 1
                    stats["notes" if c.role in NOTES else "operational"] += 1
                    if c.role not in NOTES:
                        stats["guarded" if c.guards else "local"] += 1
                lines[-1] = lines[-1][:-1]
                lines.extend(["]", ""])
            page.append("")
            names = ", ".join(f"oc{s:03}_{k+1}" for k in range(len(parts[s-1])))
            lines.extend([f"def chapter{s:03} := [{names}]", ""])
        names = ", ".join(f"chapter{s:03}" for s in range(start, last+1))
        lines.extend([f"def {batch} := [{names}]", "", "end ShulchanAruch.Orach.Detail", ""])
        index.append(f"| [{start}–{last}]({module}.md) | {stats['seifim']} | "
                     f"{stats['guarded']} | {stats['local']} | {stats['opinion']} | "
                     f"{stats['exception']} | {stats['notes']} |")
        counts.update(stats)
        files[code] = "\n".join(lines)
        files[PAGES / (module + ".md")] = "\n".join(page)
    index.extend([f"| **סך הכול** | {len(readings):,} | {counts['guarded']:,} | "
                  f"{counts['local']:,} | {counts['opinion']:,} | {counts['exception']:,} | "
                  f"{counts['notes']:,} |", "",
                  "הדעות והחריגים כלולים בשתי עמודות הקריאות. אותה פסקה עשויה לתמוך בכמה תוצאות. "
                  "ייתכנו כמה דינים באותו קטע גם אחרי הפיצול.", "",
                  "## סוגי הקריאות", "",
                  "| תפקיד | שורות |", "|---|---:|"])
    index.extend(f"| {title} | {counts[role]:,} |" for role, title in ROLES.items())
    index.extend(["", "## סעיפים שכל תוכנם הוגדר לעיון", ""])
    for (s, k), rs in readings.items():
        if all(c.role in NOTES for c in rs):
            start = (s-1)//GROUP_SIZE*GROUP_SIZE+1
            index.append(f"* [{s}.{k}](From{start:03}.md#סימן-{s}) · "
                         + " · ".join(dict.fromkeys(ROLES[c.role] for c in rs)))
    index.append("")
    files[PAGES / "README.md"] = "\n".join(index)
    files[PAGES / "inventory.csv"] = inventory.getvalue()
    files[OUT / "Details.lean"] = "\n".join([
        HEADER, *imports, "", "namespace ShulchanAruch.Orach.Detail", "",
        "def volume : List (List (List Clause)) := [" + ", ".join(batches) + "].flatten",
        "", "def atSeif (s k : Nat) : List Clause :=",
        "  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []",
        "", "end ShulchanAruch.Orach.Detail", ""])
    print("Details", dict(counts))
    return files


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    for path, value in make(book("oc", False)).items():
        if args.write:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(value.encode())
        elif not path.exists() or path.read_bytes() != value.encode():
            raise SystemExit(f"Stale {path}. Run make generate.")
