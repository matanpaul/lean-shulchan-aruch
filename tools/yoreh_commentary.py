"""Test attributed readings on live YD overlaps and unanswered inputs."""
import argparse
import json
from collections import defaultdict

from competition import (BASIS, Reading, analyze, audit_checks, compare, display, dnf,
                         example, formula, groups, outcome, table)
from profiles import ID, ROOT, as_list, load, q
from consistency import matches

DATA = ROOT / "rules/commentary/yd"
REPORT = ROOT / "results/consistency/yd"
TARGET = ROOT / "ShulchanAruch/Yoreh/ComparisonCases.lean"
CONTEXT = (153, 3, 2, 4)
INVALID = {(218, 1): ["מוכח שהנדר מכוון למשא בלבד+מוכח שהנדר מכוון ללבישה בלבד"]}
# Re-test a narrower case without dropping any valuation from the primary comparison.
PROBES = {
    (201, 72, 2, 4): "רוב מים כשרים במקווה שבאים להכשיר",
    (227, 1, 5, 6): "!אסר הנאתו עליהם+!אסר את נכסיהם עליו",
    (227, 1, 8, 9): "!אסר הנאתו עליהם+!אסר את נכסיהם עליו",
    (253, 1, 4, 10): "כלי תשמיש רגילים+נוטל בסתר מיחידים",
    (268, 10, 1, 3): "הוחזק תחילה כנכרי",
    (354, 1, 4, 6): "האיש הוא החכם שבין השניים",
    (354, 1, 5, 6): "האיש הוא תלמיד החכם",
}
SCENARIOS = {
    ("main", "blisters"): (["valid", "invalid"],
                           "יש בה שתי אבעבועות סמוכות זו לזו+!שופכות למקום אחד+נתברר שהן שתי בועות מלאות רוח"),
    ("main", "spilled"): (["permitted", "forbidden"], "איסור תורה+ספק אם היה שישים"),
}


def inventory():
    targets = {}
    with (REPORT / "scan.jsonl").open(encoding="utf8") as f:
        for item in map(json.loads, f):
            for finding in item["findings"]:
                kind = finding["kind"]
                if kind not in {"conflict", "context_conflict", "gap"}:
                    continue
                key = item["siman"], item["seif"]
                if kind != "gap":
                    key += tuple(finding["rows"])
                if key in targets or (kind == "context_conflict") != (key == CONTEXT):
                    raise ValueError(f"Check scope for {key}")
                targets[key] = finding
    return targets


def read_cases(targets, directory=DATA, *, related_refs=()):
    refs, authors = {}, {}
    for ref, edition, url in table("comparison-sources", "ref edition url", directory):
        if ref in refs or not url.startswith("https://"):
            raise ValueError(f"Invalid source {ref}")
        refs[ref] = dict(edition=edition, url=url)
    for author, name in table("authors", "author name", directory):
        if author in authors or not ID.fullmatch(author):
            raise ValueError(f"Invalid author {author}")
        authors[author] = name
    cases = defaultdict(dict)
    used, named = set(related_refs), set()
    for name, columns in (("competition", "siman seif a b"), ("gaps", "siman seif")):
        for row in table(name, columns + " author sources basis left right explanation", directory):
            author, src, basis, left, right, note = row[-6:]
            key = tuple(map(int, row[:-6]))
            sources = src.split("|")
            if (author not in authors or author in cases[key] or basis not in BASIS
                    or not set(sources) <= refs.keys() or len(set(sources)) != len(sources)):
                raise ValueError(f"Check attribution {key} {author}")
            used.update(sources)
            named.add(author)
            cases[key][author] = Reading(author, sources, basis, formula(left), formula(right), note)
    if cases.keys() != targets.keys() or any(len(rs) < 2 for rs in cases.values()):
        raise ValueError(f"Incomplete comparisons {cases.keys() ^ targets.keys()}")
    if used != refs.keys() or named != authors.keys():
        raise ValueError(f"Unused sources or authors {refs.keys()-used} {authors.keys()-named}")
    return cases, authors, refs


def coverage(key, finding, panel, rows, p):
    tag = finding["reading"], finding["issue"]
    domain, = [g for r, i, g in p.questions if (r, i) == tag]
    arms = {j: rows[j-1].guards for j, t in p.tags.items()
            if t[:2] == tag and rows[j-1].guards}
    if sorted(arms) != finding["rows"]:
        raise ValueError(f"Stale coverage arms at {key}")
    avoid = [expr for expr, _ in p.avoid] + list(arms.values())
    if not matches(domain, finding["facts"]) or any(
            matches(g, finding["facts"]) is not False for g in avoid):
        raise ValueError(f"Invalid gap witness at {key}")
    answers, scope = SCENARIOS[tag]
    if set(answers) != {p.tags[j][2] for j in arms}:
        raise ValueError(f"Unexpected answers at {key}")
    return dict(siman=key[0], seif=key[1], rows=sorted(arms), issue=tag[1], reading=tag[0],
                results=answers, need=[domain], avoid=avoid, other=[], scope=scope,
                readings=[vars(r) for r in panel.values()],
                original=analyze([domain], avoid, [], panel),
                scoped=analyze([domain, scope], avoid, [], panel))


def run():
    targets = inventory()
    cases, authors, refs = read_cases(targets)
    _, sections, ps = load("yd")["yd"]
    topics = {}
    for s, k, a, b, topic, summary in table("topics", "siman seif a b topic summary", DATA):
        key = int(s), int(k)
        if (a, b) != ("-", "-"):
            key += (int(a), int(b))
        if key in topics or key not in targets:
            raise ValueError(f"Unexpected topic {key}")
        topics[key] = topic, summary
    if topics.keys() != targets.keys():
        raise ValueError(f"Missing topics {targets.keys() - topics.keys()}")
    results = {}
    for key, evidence in sorted(targets.items()):
        rows, p = sections[key[:2]], ps[key[:2]]
        if len(key) == 2:
            data = coverage(key, evidence, cases[key], rows, p)
        else:
            extra = rows[2].guards if key == CONTEXT else ""
            if key == CONTEXT and (not extra or rows[3].guards):
                raise ValueError("Revisit contextual scope at 153.3")
            probe = [PROBES[key]] if key in PROBES else []
            data = compare(key, cases[key], extra, INVALID.get(key[:2], []), probe, rows, p, None)
            if probe:
                data.update(scope=probe[0], scoped=data["retained"])
            for field in ("prior", "retained", "dispute"):
                del data[field]
        data.update(topic=topics[key][0], summary=topics[key][1], kind=evidence["kind"], witness=evidence["facts"],
                    clauses={j: rows[j-1].excerpt for j in evidence["rows"]})
        results[key] = data
    return results, lean(cases, results), authors, refs


def lean(cases, results):
    lines = ["-- Generated by tools/yoreh_commentary.py from rules/commentary/yd.",
             "import ShulchanAruch.Yoreh.Commentary", "",
             "namespace ShulchanAruch.Yoreh.Commentary",
             "open ShulchanAruch.Orach ShulchanAruch.Orach.Detail",
             "open ShulchanAruch.Consistency ShulchanAruch.Consistency.Competition",
             "open ShulchanAruch.Yoreh.Detail", "",
             "set_option maxRecDepth 16384", "set_option maxHeartbeats 20000000", ""]
    for key, result in results.items():
        name = "yd_" + "_".join(map(str, key))
        s, k = key[:2]
        cs = "contextual153" if key == CONTEXT else f"yd{s:03}_{k}"
        for author, r in cases[key].items():
            lines += [f"def {name}_{author} : Reading :=",
                      f"  ⟨{q(author)}, {as_list(map(q, r.refs))}, {q(r.basis)},",
                      f"   {dnf(r.left)}, {dnf(r.right)}⟩"]
        if len(key) == 2:
            expr = (f"unanswered? {cs} (ydProfile {s} {k}) "
                    f"{q(result['reading'])} {q(result['issue'])}")
            layers = [("original", expr + " []"), ("scoped", expr + " " + groups(result["scope"]))]
        else:
            a, b = key[2:]
            avoid = dnf(INVALID.get(key[:2], []))
            layers = [("original", f"domain? {cs} (ydProfile {s} {k}) {a} {b} [] {avoid}")]
            if key in PROBES:
                layers.append(("scoped", f"domain? {cs} (ydProfile {s} {k}) {a} {b} "
                               f"{groups(PROBES[key])} {avoid}"))
        for layer, expr in layers:
            dom = name + "_" + layer
            lines += [f"def {dom} := {expr}"]
            # Use executable Lean checks for the large truth tables. The smaller
            # comparisons also get kernel proofs by reduction.
            audit_checks(lines, dom, name, cases[key], result[layer],
                         evaluate=key[:2] in {(201, 72), (246, 14), (267, 80)})
        lines.append("")
    return "\n".join(lines + ["end ShulchanAruch.Yoreh.Commentary", ""])


def heading(key):
    return "YD-" + "-".join(map(str, key))


def title(key):
    s, k, *pair = key
    return f"{s}.{k} · " + ("–".join(map(str, pair)) if pair else "פער")


def render(results, authors, refs):
    pairs = [d for d in results.values() if d["kind"] != "gap"]
    total = sum(len(d["readings"]) for d in results.values())
    unique = sum(bool(d["original"]["clean"]) for d in pairs)
    direct = sum(any(r["basis"] == "direct" and r["author"] in d["original"]["clean"]
                     for r in d["readings"]) for d in pairs)
    lines = ["# יורה דעה · בירור על פי המפרשים", "",
             "[סריקת היסוד](README.md) · [עיון נוסף במפרשים ובתשובות](refinements.md) · [מקורות ומהדורות](../../../rules/commentary/yd/comparison-sources.tsv) · "
             "[נתונים ועדויות](competition.jsonl) · [מבחני Lean](../../../ShulchanAruch/Yoreh/ComparisonCases.lean)", "",
             f"נבדקו {total} קריאות על סמך {len(refs)} מראי מקום. ההשוואה כוללת {len(pairs)} זוגות "
             f"ו־{len(results)-len(pairs)} פערי כיסוי. בכל זוג הצגנו את אותן עובדות לכל הפירושים. "
             "הקידוד הוא הצעת קריאה בלבד. אין כאן פסיקה או שינוי בסריקת היסוד.", "",
             f"ב־{unique} זוגות לפחות קריאה אחת משאירה תשובה יחידה לכל קלט בחיתוך. "
             f"ב־{direct} מהם יש לכך הוראה ישירה במקור שנבדק. בשאר המקרים הללו נדרשת הסקה. "
             "שני הפערים נבדקים בכל תחומם וגם בתרחיש מצומצם.", "",
             "## מפתח", "",
             "| סעיף ושורות | שאלה | קריאות | תשובה יחידה בכל התחום | תשובה יחידה בתרחיש המצומצם |",
             "|---|---|---:|---|---|"]

    def clean(d):
        return " · ".join(authors[a] for a in d["clean"]) or "אין"

    for key, d in results.items():
        sub = clean(d["scoped"]) if "scoped" in d else "—"
        lines.append(f"| [{title(key)}](#{heading(key).lower()}) | {d['topic']} | {len(d['readings'])} "
                     f"| {clean(d['original'])} | {sub} |")
    lines += ["", "## איך לקרוא את התוצאות", "",
              "בזוג נבדק החיתוך של שתי השורות. בפער נבדקים רק קלטים בתחום השאלה ששוללים במפורש את כל התשובות המקוריות. "
              "אין להסיק מחוסר ידיעה על עובדה שהיא שקרית. תרחיש מצומצם מוסיף הנחה בלי לגרוע קלטים מהבדיקה הראשית.", "",
              "תשובה יחידה פירושה שבכל קלט נשארת תוצאה אחת. התוצאה יכולה להשתנות עם הקלט. "
              "חפיפה היא הפעלה של שתי החלופות, ופער הוא מצב שבו אין תשובה מקודדת. "
              "התנגשות עם תשובה שלישית נבדקת גם כשהזוג לבדו נפרד. "
              "כששתי שורות מציינות אותו אדם או אותו מקווה, אפשר שהחפיפה היא רק בין התיאורים.", "",
              "הוראה במקור נבדלת מהסקה שלנו ומבדיקת תחולה. בבדיקת תחולה משאירים טענות שלא נדונו כדי לבדוק אם החפיפה נשארת. "
              "תוצאות מנוגדות במודל אינן כשלעצמן מחלוקת בין הפוסקים. "
              "ייתכן שהתשובה שהציע מפרש אינה מיוצגת כלל בשתי השורות.", ""]
    for key, d in results.items():
        s, k = key[:2]
        page = (s-1)//40*40+1
        gap = d["kind"] == "gap"
        lines += [f"## {heading(key)}", "",
                  f"[סעיף {s}.{k}](../../yoreh/From{page:03}.md#סימן-{s}) · "
                  f"[ממצא היסוד]({d['kind']}.md) · [למפתח](#מפתח)", ""]
        lines += [f"**{d['topic']}** · {d['summary']}", ""]
        if gap:
            lines += [f"**פער בשאלה `{d['issue']}`** · תחום `{d['need'][0]}`. "
                      "השורות שאינן מספקות תשובה כאן הן " + ", ".join(map(str, d["rows"])) + ".", ""]
            labels = d["results"]
        else:
            labels = [f"שורה {j}" for j in d["rows"]]
            for j, answer in zip(d["rows"], d["results"]):
                lines.append(f"* **{j}** · `{answer}` · ״{d['clauses'][j]}״")
            lines.append("")
        if key == CONTEXT:
            lines += ["**בירור הקשר** · בשורה 4 אין תנאי עצמאי. בעותק בלבד הוספנו את תנאי שורה 3 "
                      f"`{d['need'][-1]}`. ההשוואה לרמב״ם בוחנת תוצאה של שיטה אחרת ואינה מיישבת את שתי ההגהות.", ""]
        if key[:2] in INVALID:
            lines += ["לא ייתכנו בו בזמן שתי הוכחות לכוונה בלעדית הפוכה.", ""]
        lines += [f"קלט לדוגמה בסריקה המקורית · {example(d['witness'])}", ""]
        if "scoped" in d:
            lines += [f"תרחיש מצומצם · `{d['scope']}`", ""]
        lines += ["| פירוש | בסיס | בכל התחום | בתרחיש המצומצם |", "|---|---|---|---|"]
        for r in d["readings"]:
            a = r["author"]
            sub = outcome(d["scoped"]["witnesses"][a]) if "scoped" in d else "—"
            lines.append(f"| {authors[a]} | {BASIS[r['basis']]} | {outcome(d['original']['witnesses'][a])} | {sub} |")
        lines.append("")
        for r in d["readings"]:
            a = r["author"]
            links = " · ".join(f"[{ref}]({refs[ref]['url']})" for ref in r["refs"])
            lines += [f"* **{authors[a]}** · {r['note']} {links}",
                      f"  * {labels[0]} · {display(r['left'])} · {labels[1]} · {display(r['right'])}"]
            ws = d["original"]["witnesses"][a]
            if a in d["original"]["clean"] or gap:
                for flag, label in zip(("leftOnly", "rightOnly"), labels):
                    if flag in ws:
                        lines.append(f"  * דוגמה לבחירה ב{label} · {example(ws[flag])}")
            if "gap" in ws:
                lines.append("  * דוגמה שנותרה ללא תשובה · " + example(ws["gap"]))
        for diff in d["original"]["opposed"]:
            x, y = diff["authors"]
            u, v = labels if diff["first"] == "left" else labels[::-1]
            lines += ["", f"**הבדל באותו קלט** · {authors[x]} ← {u} · {authors[y]} ← {v} · "
                      + example(diff["witness"])]
        lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    parser.add_argument("address", nargs="*", type=int)
    args = parser.parse_args()
    results, code, authors, refs = run()
    if args.address:
        if args.write or args.check or len(args.address) not in (2, 4):
            parser.error("Expected SIMAN SEIF [ROW_A ROW_B] without flags")
        selected = {k: v for k, v in results.items() if k[:len(args.address)] == tuple(args.address)}
        if not selected:
            parser.error("No open YD finding at this address")
        for item in selected.values():
            print(json.dumps(item, ensure_ascii=False, indent=2))
        return
    records = "".join(json.dumps(d, ensure_ascii=False) + "\n" for d in results.values())
    for path, data in [(TARGET, code), (REPORT / "competition.jsonl", records),
                       (REPORT / "competition.md", render(results, authors, refs))]:
        if args.write:
            if not path.exists() or path.read_bytes() != data.encode():
                path.write_bytes(data.encode())
        elif not path.exists() or path.read_bytes() != data.encode():
            raise SystemExit(f"Stale {path}. Run make consistency.")
    print("YD", len(results), "findings,", sum(len(d["readings"]) for d in results.values()),
          "readings,", len(refs), "references")


if __name__ == "__main__":
    main()
