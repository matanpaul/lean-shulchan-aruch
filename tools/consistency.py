"""Check every section of a registered volume or inspect one address in detail."""
import argparse
import itertools
import json
import operator
import shlex
import subprocess
import sys
from collections import Counter
from html import escape

from corpus import ROOT
from details import NOTES, QUANTITY, ROLES
from profiles import Profile, books, check_book_registry, check_registry, load

KINDS = {
    "context_conflict": ("בירור הקשר באותה שיטה", "לפחות שורה אחת תלויה בהקשר הסעיף. הקלט מספק רק את התנאים המפורשים ונדרש בירור תחולה."),
    "context_divergence": ("בירור הקשר בין שיטות", "יש הבדל בתשובה ולפחות שורה אחת תלויה בהקשר. טרם נקבע אם השיטות מתייחסות לאותו מצב."),
    "conflict": ("חשד לסתירה באותה שיטה", "אותה שאלה, אותה שיטה ותוצאות שאינן מתיישבות לפי המיפוי. יש לבדוק תחילה את תחום הדין, ניסוח העובדות והחריגים."),
    "gap": ("מקרה ללא מענה בתחום שנבדק", "הקלט עומד בהנחות השאלה ומפריך לפחות תנאי אחד בכל אחת מהחלופות שנבחרו."),
    "unreachable": ("שורה ללא קלט אפשרי", "אין קלט שמקיים את כל התנאים ומכבד את האילוצים."),
    "excluded": ("חפיפה שנשללה באילוץ", "מוצג קלט פסול שהיה מפעיל את שתי השורות לפני החלת האילוצים. אין שום קלט תקף המפעיל את שתיהן."),
    "divergence": ("הבדל בין שיטות", "שתי שיטות נותנות תוצאות שונות על אותה שאלה. זה כולל גם השוואה למנהג או להכרעה שמובאים בטקסט."),
    "equivalent": ("תנאים שקולים לאותו נוסח תוצאה", "אותו נוסח תוצאה באותה שכבה ובאותו תפקיד. על קלט מלא ותקף כל אחת משתי השורות גוררת את האחרת."),
    "subsumed": ("תנאים כלולים לאותו נוסח תוצאה", "על קלט מלא ותקף השורה הראשונה גוררת את השנייה. יש קלט בכיוון ההפוך שבו הגרירה נכשלת."),
}
SERIOUS = {"conflict", "gap", "unreachable"}
OC_MODEL = ("קידוד מחקרי · השיוך לגוף או להגהה, השיטות, התנאים, השיעורים והתוצאות הם הצעות של העורכים. "
            "קטעים במירכאות מובאים מנוסח המהדורה. הממצאים מתייחסים למודל בלבד.")
TOTALS = ("operational", "guarded", "tagged", "pairs", "overlaps", "comparable", "questions")
COMPARE = {"≤": operator.le, "<": operator.lt, "=": operator.eq, "≥": operator.ge}


def valuations(expressions):
    # Include predecessors as well as cuts so boundary mistakes are observable.
    domains = {}
    for expr in expressions:
        for group in expr.split("+") if expr else []:
            for atom in group.lstrip("!").split("~"):
                m = QUANTITY.fullmatch(atom)
                if m:
                    n = int(m[3])
                    domains.setdefault(m[1], set()).update({0, max(n-1, 0), n, n+1})
                else:
                    domains[atom] = (False, True)
    for values in itertools.product(*domains.values()):
        yield dict(zip(domains, values))


def matches(expr, facts):
    """Evaluate with explicit unknowns. A raw excluded case may only supply
    the labels needed by its two rows, not every label in the constraints."""
    def atom(t):
        m = QUANTITY.fullmatch(t)
        if (m[1] if m else t) not in facts:
            return None
        if not m:
            value = facts[t]
            if type(value) is not bool:
                raise ValueError(f"Expected boolean {t}")
            return value
        v = facts[m[1]]
        if type(v) is not int or v < 0:
            raise ValueError(f"Expected natural number {m[1]}")
        return COMPARE[m[2]](v, int(m[3]))

    groups = []
    for g in expr.split("+") if expr else []:
        answers = [atom(t) for t in g.lstrip("!").split("~")]
        if True in answers:
            groups.append(not g.startswith("!"))
        elif None in answers:
            groups.append(None)
        else:
            groups.append(g.startswith("!"))
    return False if False in groups else (None if None in groups else True)


def verify(item, rows, profile):
    """Check counts, metadata and the actual examples using the source annotations."""
    active = [c for c in rows if c.role not in NOTES]
    n = sum(bool(c.guards) for c in active)
    paired = n + sum(not rows[j-1].guards for j in profile.tags)
    labels = list(profile.tags.values())
    comparable = sum(i == j and a != b for z, (_, i, a) in enumerate(labels)
                     for _, j, b in labels[:z])
    expected = dict(operational=len(active), guarded=n, tagged=len(labels),
                    pairs=paired*(paired-1)//2, comparable=comparable, questions=len(profile.questions))
    if any(item[k] != v for k, v in expected.items()) or not 0 <= item["overlaps"] <= item["pairs"]:
        raise ValueError("Lean inventory differs from the source")
    for f in item["findings"]:
        kind, ids, fs = f["kind"], f["rows"], f["facts"]
        if kind == "invalid_domain":
            raise ValueError(f"Empty coverage domain for {f['issue']}")
        if kind not in KINDS or not ids or len(set(ids)) != len(ids) or any(
                not 1 <= j <= len(rows) or rows[j-1].role in NOTES for j in ids):
            raise ValueError(f"Unknown finding or source row {f}")
        if kind == "unreachable":
            if fs is not None or len(ids) != 1:
                raise ValueError("Malformed negative result")
            continue
        statuses = [matches(expr, fs) for expr, _ in profile.avoid]
        if (True in statuses) != (kind == "excluded") or (kind != "excluded" and None in statuses):
            raise ValueError(f"Wrong domain status {f}")
        if kind == "gap":
            key = f["reading"], f["issue"]
            domain = next(expr for r, i, expr in profile.questions if (r, i) == key)
            arms = sorted(j for j, label in profile.tags.items() if label[:2] == key and rows[j-1].guards)
            if (ids != arms or not matches(domain, fs)
                    or any(matches(rows[j-1].guards, fs) is not False for j in ids)):
                raise ValueError(f"Not a gap {f}")
        else:
            if len(ids) != 2 or not all(matches(rows[j-1].guards, fs) for j in ids):
                raise ValueError(f"Not an overlap {f}")
            base = kind.removeprefix("context_")
            if base in {"conflict", "divergence", "excluded"}:
                contextual = any(not rows[idx-1].guards for idx in ids)
                if base != "excluded" and contextual != (kind != base):
                    raise ValueError(f"Wrong contextual status {f}")
                (r, i, a), (s, j, b) = [profile.tags[idx] for idx in ids]
                if i != j or i != f["issue"] or a == b or (
                        base != "excluded" and (r == s) != (base == "conflict")):
                    raise ValueError(f"Incomparable rows {f}")


def run(code, rows, ps, key=None):
    cmd = ["lake", "env", "lean", "--run", "Consistency.lean", code]
    if key:
        cmd.extend(map(str, key))
    output = subprocess.run(cmd, capture_output=True, encoding="utf-8", cwd=ROOT)
    if output.returncode:
        raise SystemExit(output.stderr + output.stdout[:1500])
    results = []
    for line in output.stdout.splitlines():
        item = json.loads(line)
        addr = item["siman"], item["seif"]
        if item["book"] != code or addr not in rows:
            raise ValueError(f"Unexpected address {code} {addr}")
        try:
            verify(item, rows[addr], ps.get(addr, Profile()))
        except (KeyError, ValueError, StopIteration) as exc:
            raise ValueError(f"{code} {addr} invalid Lean output: {exc}") from exc
        results.append(item)
    if [(item["siman"], item["seif"]) for item in results] != ([key] if key else list(rows)):
        raise ValueError(f"{code} omitted, repeated or misplaced sections")
    return results


def totals(results):
    stats = Counter(f["kind"] for row in results for f in row["findings"])
    stats.update({k: sum(row[k] for row in results) for k in TOTALS})
    stats["sections"] = len(results)
    stats["mapped_sections"] = sum(row["tagged"] > 0 for row in results)
    return stats


def example(code, key, f, rows, p):
    s, k = key
    ids = f["rows"]
    lines = [f"### {code} {s}.{k} · " + ", ".join(map(str, ids)), ""]
    if f["issue"]:
        lines.extend([" · ".join(f"\x60{t}\x60" for t in (f["issue"], f["reading"]) if t), ""])
    if f["kind"] == "gap":
        expr = next(e for r, i, e in p.questions if (r, i) == (f["reading"], f["issue"]))
        lines += ["תחום הבדיקה · \x60" + expr + "\x60", ""]
    fs = f["facts"]
    if fs is not None:
        args = [name + "=" + ("yes" if v is True else "no" if v is False else str(v))
                for name, v in sorted(fs.items())]
        lines += ["קלט · " + (" · ".join(f"\x60{a}\x60" for a in args) or "ללא תנאים מפורשים"), ""]
        if f["kind"] == "excluded":
            for expr, reason in p.avoid:
                if matches(expr, fs):
                    lines += [f"* {reason} · \x60{expr}\x60"]
            lines.append("")
    for j in ids:
        c = rows[j-1]
        layer = "גוף" if c.layer == "M" else "הגהה"
        labels = p.tags.get(j)
        tag = f" · \x60{labels[0]} / {labels[2]}\x60" if labels else ""
        lines += [f"* **{j} · {layer} · {ROLES[c.role]}**{tag} · מילים {c.first}–{c.last}",
                  f"  * \x60{c.guards or 'בהקשר הסעיף'}\x60 ← {escape(c.outcome, quote=False)}",
                  f"  * ״{escape(c.excerpt, quote=False)}״"]
    lines += ["", "\x60" + shlex.join(["python3", "tools/consistency.py", code, str(s), str(k)]) + "\x60", ""]
    return lines


def reports(code, results, rows, ps):
    stats = totals(results)
    summary = [f"# בדיקת עקביות · {code}", "",
               "[איך לפרש את הממצאים](../../../rules/consistency/README.md) · "
               "[שאלות מחקר](../../../ROADMAP.md) · [כל הסעיפים בפורמט JSONL](scan.jsonl)", "",
               f"נבדקה האפשרות להפעיל כל אחת מ־{stats['operational']:,} הקריאות ב־{len(results):,} סעיפים. "
               f"ב־{stats['guarded']:,} קריאות יש תנאים. בתוך כל סעיף נבדקו כל הזוגות המותנים, "
               f"ובסך הכול {stats['pairs']:,} זוגות. ב־{stats['overlaps']:,} מהם אפשר להפעיל את שתי השורות יחד.",
               "", f"**גבולות הבדיקה הסמנטית** · {stats['tagged']:,} שורות ב־{stats['mapped_sections']:,} "
               f"סעיפים מופו לשאלות ולשיטות. מתוך כל הזוגות, {stats['comparable']:,} עונים על אותה שאלה "
               f"בתוצאות שונות. נבדקה שלמות המענה ב־{stats['questions']} תחומים מפורשים.", "",
               "כל ספירה היא מספר ממצאים במודל. סיווג השיטות, תנאים חסרים וניסוחים שונים של אותה עובדה "
               "עשויים להסביר התראות. ייתכנו כמה ממצאים על אותו קטע.", "",
               "| סוג | מספר |", "|---|---:|"]
    guarded_pairs = sum(row["guarded"]*(row["guarded"]-1)//2 for row in results)
    contextual_pairs = stats["pairs"] - guarded_pairs
    if contextual_pairs:
        summary[4] = (f"מתוך {stats['operational']:,} קריאות ב־{len(results):,} סעיפים, "
                      f"ל־{stats['guarded']:,} יש תנאים מפורשים. נבדקו {stats['pairs']:,} זוגות בתוך סעיפים. "
                      f"ב־{guarded_pairs:,} זוגות שתי השורות מותנות וב־{contextual_pairs:,} לפחות אחת תלויה בהקשר. "
                      f"ב־{stats['overlaps']:,} זוגות התנאים המפורשים מתיישבים. "
                      "ממצאים שתלויים בהקשר מוצגים בנפרד ואינם סוגרים פערי כיסוי.")
    if code == "oc":
        summary[4] = OC_MODEL + "\n\n" + summary[4]
        summary[2] += " · [בירור 141 ההתראות המקוריות](review.md)"
        summary[2] += " · [בירור 1,348 ההתראות הנוספות](expanded.md) · [פירושים](commentary.md)"
        summary[2] += " · [בירור 190 מקרי ההקשר](context-review.md) · [ניסויים לפי זוג](experiments.md)"
    elif code == "yd":
        summary[2] += " · [בירור 2,348 זוגות מותנים](expanded.md) · [בירור 255 מקרי הקשר](context-review.md)"
        summary[2] += " · [בירור 27 זוגות ושני פערים לפי המפרשים](competition.md) · [עיון נוסף בתשובות](refinements.md)"
    elif code in ("eh", "cm"):
        summary[2] += (f" · [קריאות לפי סעיף](../../{code}/README.md)"
                       f" · [מיפוי כל שורה](../../../rules/consistency/{code}.tsv)"
                       f" · [אילוצים ושאלות](../../../rules/consistency/{code}.json)")
        summary[4] = ("המיפוי נעשה בסיוע בינה מלאכותית. ההשוואה מקומית לכל סעיף. "
                      "שורות שמביאות הפניה בלבד נשמרו לעיון. "
                      "גם מיפוי של כל השורות המעשיות אינו מאשר פרשנות או פסק.\n\n" + summary[4])
    out = {}
    for kind, (title, description) in KINDS.items():
        if kind.startswith("context_") and not contextual_pairs:
            continue
        if code == "oc":
            description = OC_MODEL + "\n\n" + description
        lines = [f"# {title} · {code}", "", "[חזרה לסיכום](README.md)", "", description, ""]
        # Split large lists by siman for the repository browser.
        pages = {}
        for item in results:
            key = item["siman"], item["seif"]
            for f in item["findings"]:
                if f["kind"] == kind:
                    start = (key[0]-1)//100*100 + 1 if stats[kind] > 1000 else 0
                    page = pages.setdefault(start, [])
                    page.extend(example(code, key, f, rows[key], ps.get(key, Profile())))
        for start, body in sorted(pages.items()):
            if start:
                name = f"{kind}-{start:03}.md"
                heading = f"{title} · {code} · {start}–{min(start+99, max(s for s, _ in rows))}"
                out[name] = "\n".join([f"# {heading}", "", f"[לכל הסימנים]({kind}.md)", "",
                                       description, "", *body])
                lines += [f"* [{heading}]({name})"]
            else:
                lines += body
        if pages and 0 not in pages:
            lines.append("")
        summary.append(f"| [{title}]({kind}.md) | {stats[kind]} |")
        if not stats[kind]:
            lines.extend(["לא נמצאו מקרים בבדיקה זו.", ""])
        out[kind + ".md"] = "\n".join(lines)
    summary += ["", "## תחומי הכיסוי שהוגדרו", "",
                "| סעיף | שיטה | שאלה | תחום | מענה לכל הקלטים |", "|---|---|---|---|---|"]
    for item in results:
        key = item["siman"], item["seif"]
        for r, i, expr in ps.get(key, Profile()).questions:
            gap = any(f["kind"] == "gap" and f["issue"] == i and f["reading"] == r
                      for f in item["findings"])
            summary.append(f"| {key[0]}.{key[1]} | {r} | {i} | \x60{expr}\x60 | {'לא' if gap else 'כן'} |")
    out["README.md"] = "\n".join(summary) + "\n"
    out["scan.jsonl"] = "".join(json.dumps(item, ensure_ascii=False, sort_keys=True,
                                           separators=(",", ":")) + "\n" for item in results)
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("book", nargs="?")
    parser.add_argument("address", type=int, nargs="*", metavar="N")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true", help="save reports")
    mode.add_argument("--check", action="store_true", help="compare with committed reports")
    mode.add_argument("--json", action="store_true", help="print one JSON object per seif")
    parser.add_argument("--strict", action="store_true", help="exit 1 on conflict, gap or unreachable rule")
    args = parser.parse_args()
    catalog = load(args.book)
    if args.book:
        if args.book not in catalog:
            parser.error("No encoded rules for this book. Available: " + ", ".join(books()))
        check_book_registry(args.book, catalog[args.book])
    else:
        check_registry(catalog)
    key = tuple(args.address) or None
    if key and (args.write or args.check or key not in catalog[args.book][1]):
        parser.error("Use BOOK SIMAN SEIF for an existing address without --write or --check")
    subprocess.run(["lake", "build", "ShulchanAruch.Consistency.Registry"],
                   cwd=ROOT, stdout=sys.stderr, check=True)
    status = 0
    for code in [args.book] if args.book else catalog:
        _, rows, ps = catalog[code]
        results = run(code, rows, ps, key)
        stats = totals(results)
        if args.strict and any(stats[t] for t in SERIOUS):
            status = 1
        if args.json:
            for row in results:
                print(json.dumps(row, ensure_ascii=False, sort_keys=True))
            continue
        if code == "oc":
            print(OC_MODEL)
        print(code, " ".join(f"{k}={stats[k]}" for k in ("sections", *TOTALS, *KINDS)))
        if key:
            for f in results[0]["findings"]:
                print(KINDS[f["kind"]][0])
                print("\n".join(example(code, key, f, rows[key], ps.get(key, Profile()))))
        if args.write or args.check:
            folder = ROOT / "results/consistency" / code
            for name, contents in reports(code, results, rows, ps).items():
                path = folder / name
                if args.write:
                    folder.mkdir(exist_ok=True, parents=True)
                    path.write_bytes(contents.encode())
                elif not path.is_file() or path.read_bytes() != contents.encode():
                    raise SystemExit(f"Stale {path}. Review changes and run make consistency.")
    return status


if __name__ == "__main__":
    sys.exit(main())
