"""Inventory editorial OC rules against the pinned edition and three review snapshots."""
import argparse
import hashlib
import json
from collections import Counter, defaultdict

from corpus import BOOKS, book, plain
from details import NOTES, read
from dimensions import annotations
from expanded_review import snapshot
from orach import QUANTITY, selected
from profiles import RULES, Profile, bind_tags, profiles
from review import REPORT, baseline


def screen(guard, outcome, seif, excerpt=None):
    """Literal containment only. No combination of flags grants source authority."""
    groups = guard.split("+") if guard else []
    atoms = [a for g in groups for a in g.lstrip("!").split("~")]
    flags = []
    if groups:
        flags.append("guarded")
        if any(g.startswith("!") for g in groups):
            flags.append("negative")
        if any(QUANTITY.fullmatch(a) for a in atoms):
            flags.append("numeric")
        if guard not in seif:
            flags.append("expression_outside_seif")
        if any(a not in seif for a in atoms):
            flags.append("atom_outside_seif")
        if excerpt is not None:
            if guard not in excerpt:
                flags.append("expression_outside_span")
            if any(a not in excerpt for a in atoms):
                flags.append("atom_outside_span")
    if outcome not in seif:
        flags.append("outcome_outside_seif")
    if excerpt is not None and outcome not in excerpt:
        flags.append("outcome_outside_span")
    return flags


def other_layer(c, clauses):
    """A guard term occurs solely in excerpts attributed to the other voice."""
    hits = {}
    for group in c.guards.split("+") if c.guards else []:
        for atom in group.lstrip("!").split("~"):
            if any(atom in x.excerpt and c.layer == x.layer for x in clauses):
                continue
            refs = [j for j, x in enumerate(clauses, 1) if atom in x.excerpt]
            if refs:
                hits[atom] = refs
    return hits


def evidence():
    """Each wave predates different edits. Compare independently, never backfill."""
    history = defaultdict(dict)
    for (s, k, _, _), pair in baseline().items():
        for arm in pair["arms"]:
            history[s, k, arm["row"]]["baseline"] = arm
    for name in ("expanded", "context"):
        for (s, k), (arms, _) in snapshot(name == "context").items():
            for j, arm in arms.items():
                history[s, k, j][name] = arm
    return history


def compare(arm, clause, tag):
    if (arm["first"], arm["last"], arm["excerpt"]) != (clause.first, clause.last, clause.excerpt):
        raise ValueError("Historical review refers to a different source span")
    changes = {}
    original = arm["guards"].split("+") if arm["guards"] else []
    current = clause.guards.split("+") if clause.guards else []
    if original != current:
        changes["previous_guard"] = arm["guards"]
        changes["new_groups"] = [g for g in current if g not in original]
        changes["removed_groups"] = [g for g in original if g not in current]
    if arm["outcome"] != clause.outcome:
        changes["previous_outcome"] = arm["outcome"]
    if tuple(arm["tag"]) != tag:
        changes["previous_tag"] = arm["tag"]
    return changes


def inventory():
    parts = book("oc", False)
    excerpts = read(parts)
    chosen = selected(parts)
    tags = bind_tags(excerpts, RULES / "oc.tsv", complete=True)
    ps = profiles(excerpts, tags, json.loads((RULES / "oc.json").read_text(encoding="utf8")))
    notes = annotations(excerpts, ps)
    history = evidence()
    for (s, k), clauses in excerpts.items():
        text = plain(parts[s-1][k-1])
        words = text.split()
        p = ps.get((s, k), Profile())
        records = []
        for v, (_, conditions, effect) in enumerate(chosen[s, k], 1):
            guard = "+".join(conditions)
            records.append(dict(kind="selected", row=v, origin="editorial", span=None,
                                guard=guard, outcome=effect, flags=screen(guard, effect, text)))
        for j, c in enumerate(clauses, 1):
            if " ".join(words[c.first-1:c.last]) != c.excerpt:
                raise ValueError(f"Source span mismatch {s}.{k}.{j}")
            tag = p.tags.get(j)
            item = dict(kind="note" if c.role in NOTES else "operational", row=j,
                        origin="editorial", span=[c.first, c.last], layer=c.layer, role=c.role,
                        guard=c.guards, outcome=c.outcome, tag=tag,
                        flags=screen(c.guards, c.outcome, text, c.excerpt))
            hits = other_layer(c, clauses)
            if hits:
                item["other_layer_matches"] = hits
                item["flags"].append("body_to_gloss" if c.layer == "M" else "gloss_to_body")
            if j in notes.get((s, k), {}):
                answer, grounds, extra, _ = notes[s, k][j]
                item["dimensions"] = dict(answer=answer, grounds=grounds, additional=extra)
            previous = history.pop((s, k, j), {})
            if previous:
                item["reviews"] = {name: compare(arm, c, tag) for name, arm in previous.items()}
            records.append(item)
        yield dict(siman=s, seif=k, source_sha256=hashlib.sha256(text.encode()).hexdigest(),
                   rules=records, editorial_exclusions=p.avoid, editorial_domains=p.questions)
    if history:
        raise ValueError("Review snapshot contains unknown addresses")


def totals(sections):
    result = defaultdict(Counter)
    for section in sections:
        for row in section["rules"]:
            c = result[row["kind"]]
            c["rows"] += 1
            c.update(row["flags"])
            c["tagged"] += int(row.get("tag") is not None)
            c["dimensions"] += int("dimensions" in row)
            changes = list(row.get("reviews", {}).values())
            c["reviewed"] += bool(changes)
            c["guard_changed"] += any("previous_guard" in x for x in changes)
            c["guard_added"] += any(x.get("new_groups") for x in changes)
            c["formerly_unguarded"] += any(x.get("previous_guard") == "" for x in changes)
            c["mapping_changed"] += any("previous_tag" in x for x in changes)
    return result


def render(sections):
    stats = totals(sections)
    ops = stats["operational"]
    seq = ("selected", "operational", "note")
    lines = ["# אורח חיים · בדיקת מקור מול שכבת העריכה", "",
             "**כל ההתניות, התוצאות הלוגיות והתיוגים במלאי הם עבודת עריכה.** "
             "גם כאשר המילים מופיעות בקטע, בחירת המילים וחיבורן לכלל דורשים פרשנות.", "",
             f"[המלאי המלא](provenance.jsonl) מכסה {len(sections):,} סעיפים לפי {BOOKS['oc'][1]}. "
             "הוא משתמש בנוסח העברי המנורמל שבייצוא המאומת.", "",
             "| בדיקה | קריאות נבחרות | שורות מעשיות בפירוק | הערות בפירוק |",
             "|---|---:|---:|---:|"]
    for label, metric in [("שורות", "rows"), ("עם תנאי", "guarded"),
                          ("עם שלילת קבוצה", "negative"), ("עם השוואה כמותית", "numeric"),
                          ("רכיב תנאי חסר בקטע", "atom_outside_span"),
                          ("רכיב תנאי חסר בסעיף", "atom_outside_seif"),
                          ("נוסח התוצאה חסר בקטע", "outcome_outside_span"),
                          ("נוסח התוצאה חסר בסעיף", "outcome_outside_seif")]:
        cells = ["—" if kind == "selected" and metric.endswith("_span")
                 else f"{stats[kind][metric]:,}" for kind in seq]
        lines.append(f"| {label} | " + " | ".join(cells) + " |")
    lines += ["", "הבדיקה מחפשת מחרוזת רצופה. מפרידים קבוצות ותנאים בחיבור ובחלופה ומשמיטים את סימן השלילה לפני בדיקת המילים. "
              "השוואה כמותית נבדקת עם הסימן והמספר. שורות עשויות להיספר בכמה בדיקות. "
              "הבדל לשוני עשוי לנבוע מקיצור, המרת שיעור למספר או שימוש בהקשר. "
              "הספירה אינה אומדן של טעויות ואינה מוכיחה שאמירה נלקחה ממפרש מסוים.", "",
              "## התאמות בין הגוף להגהה", "",
              f"ב־{ops['body_to_gloss']:,} שורות מעשיות שסווגו כגוף הסעיף נמצא רכיב תנאי שהופיע כלשונו רק בקטעי הגהה באותו סעיף. "
              f"ב־{ops['gloss_to_body']:,} שורות הגהה נמצאה התאמה בכיוון ההפוך. "
              "השדה `other_layer_matches` מציג לכל רכיב את מספרי השורות שבהן אותר. "
              "גם מילה קצרה או המשך של אותו עניין יכולים ליצור התאמה. יש לקרוא את ההקשר לפני הסקת מסקנה על מקור התנאי.", "",
              "למשל, [כ״ה ה](../../details/From001.md#סימן-25) שורה 8 משתמשת בתנאי ״לא הפסיק״. "
              "הביטוי מצוי בשורה 9 שבהגהה. ההגבלה בשורה 8 היא קריאת העורך.", "",
              "## מיפוי ותיקונים", "",
              f"במלאי {ops['tagged']:,} מיפויי שאלה ושיטה, {ops['dimensions']:,} הערות מפורשות בשכבת התוצאה והטעם, "
              f"{sum(len(x['editorial_exclusions']) for x in sections)} אילוצי קלט ו־"
              f"{sum(len(x['editorial_domains']) for x in sections)} תחומי כיסוי בהגדרות המיפוי.", "",
              f"בשלושת תצלומי הביקורת נכללו {ops['reviewed']:,} שורות מעשיות שונות. "
              f"ב־{ops['guard_changed']:,} השתנה ביטוי התנאי בהשוואה לתצלום אחד לפחות, "
              f"ב־{ops['guard_added']:,} נמצאה קבוצה שלא הופיעה בו וב־{ops['formerly_unguarded']:,} נוסף תנאי לשורה ללא תנאי. "
              f"ב־{ops['mapping_changed']:,} השתנה המיפוי. "
              "ניסוח חלופי לקבוצה קיימת עשוי להיראות כהוספה. אין מידע היסטורי מלא על שורות שלא נכללו בתצלומים.", "",
              "### דוגמאות לשיקול עריכתי", "",
              "* [ד׳ יב, שורה 2](../../details/From001.md#סימן-4) · החרגת שלוש החלפות מים מצמצמת את התחום שבו השכשוך אינו מועיל להסרת רוח רעה.",
              "* [י׳ א, שורה 1](../../details/From001.md#סימן-10) · הביטוי על העדר ארבע כנפות נקרא כפחות מארבע על סמך ההמשך.",
              "* [י״ז ב, שורה 10](../../details/From001.md#סימן-17) · תנאי שלילת נקבה ודאית נוסף לחיוב מספק.",
              "* [שכ״ה יא, שורות 6 ו־12](../../details/From321.md#סימן-325) · החשש שירבה בשבילו משמש להבחנה בין ענפים.", "",
              "## קריאת המלאי", "",
              "כל רשומה מייצגת סעיף, עם כתובת וחתימת SHA-256 על נוסחו. "
              "בתוך `rules`, השדה `row` הוא מספר החלופה בקריאות הנבחרות או מספר השורה בפירוק הכולל הערות. "
              "`span` הוא טווח מילים כולל בסעיף החל מאחת. בקריאות הנבחרות ההפניה לסעיף כולו. "
              "`layer` ו־`role` מציגים את שיוך הקטע ותפקידו לפי העורך. "
              "`tag` מכיל שיטה, שאלה ותוצאה. `dimensions` מתעד קריאה נוספת. "
              "`reviews` משווה בנפרד לכל תצלום זמין. רשומה ריקה בתצלום משמעה שלא נמצא שינוי בשדות שנבדקו.", "",
              "[ביקורת ראשונה](../../../rules/review/baseline.jsonl) · "
              "[הרחבת המיפוי](../../../rules/review/expanded.jsonl) · "
              "[בירור הקשר](../../../rules/review/context.jsonl)", ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args()
    sections = list(inventory())
    data = "".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) + "\n" for x in sections)
    for name, text in [("provenance.md", render(sections)), ("provenance.jsonl", data)]:
        path = REPORT / name
        if args.write:
            path.write_bytes(text.encode())
        elif not path.is_file() or path.read_bytes() != text.encode():
            raise SystemExit(f"Stale {path}. Run python3 tools/provenance.py --write")
    print("OC editorial provenance", {k: v["rows"] for k, v in totals(sections).items()})


if __name__ == "__main__":
    main()
