"""Compare attributed readings on every surviving pair, on identical facts."""
import argparse
import csv
import itertools
import json
from collections import defaultdict
from dataclasses import dataclass

from commentary import DATA, index, notes
from consistency import matches, valuations
from details import group_lean
from experiments import read_experiments
from profiles import ROOT, as_list, load, q
from review import REPORT

TARGET = ROOT / "ShulchanAruch/Consistency/ComparisonCases.lean"
BASIS = {"direct": "הוראה במקור", "inference": "הסקה", "scope": "בדיקת תחולה"}
OC_BASIS = {"direct": "הוראה בפירוש המצוטט", "inference": "הסקה שלנו", "scope": "בדיקת תחולה"}
FINDINGS = ("leftOnly", "rightOnly", "both", "neither", "gap", "withOther")


def table(name, columns, directory=DATA):
    with (directory / (name + ".tsv")).open(encoding="utf8", newline="") as f:
        reader = csv.reader(f, delimiter="\t", quoting=csv.QUOTE_NONE)
        if next(reader) != columns.split():
            raise ValueError(f"Invalid columns in {name}")
        for row in reader:
            if len(row) != len(columns.split()) or not all(x.strip() == x and x for x in row):
                raise ValueError(f"Malformed {name} line {reader.line_num}")
            yield row


def formula(expr):
    if expr in ("*", "-"):
        return [""] if expr == "*" else []
    for term in expr.split(";"):
        for g in term.split("+"):
            if g in ("*", "-"):
                raise ValueError(expr)
            group_lean(g)
    return expr.split(";")


@dataclass
class Reading:
    author: str
    refs: list
    basis: str
    left: list
    right: list
    note: str


def inventory():
    scan = list(map(json.loads, (REPORT / "scan.jsonl").read_text().splitlines()))
    experiments = read_experiments(scan, notes(index()))
    return {(*key, a, b): [g for ids, g in exp.additions if a in ids or b in ids]
            for key, exp in experiments.items() for a, b in exp.remaining}


def read_cases(targets):
    refs = {}
    for ref, work, url in table("comparison-sources", "ref edition url"):
        if ref in refs or not url.startswith("https://"):
            raise ValueError(ref)
        refs[ref] = url
    cases = defaultdict(dict)
    authors = dict(table("authors", "author name"))
    used = set()
    columns = "siman seif a b author sources basis left right explanation"
    for s, k, a, b, author, src, basis, left, right, note in table("competition", columns):
        key = tuple(map(int, [s, k, a, b]))
        if author not in authors or author in cases[key] or basis not in BASIS:
            raise ValueError(f"Invalid or duplicate reading {key} {author}")
        used.update(src.split("|"))
        cases[key][author] = Reading(author, src.split("|"), basis, formula(left), formula(right), note)
    if cases.keys() != targets.keys() or any(len(c) < 2 for c in cases.values()):
        raise ValueError(f"Check multiple readings for each live pair {cases.keys() ^ targets.keys()}")
    sections = {key[:2] for key in cases}
    related = defaultdict(list)
    for s, k, x, y, explanation in table("related", "siman seif source1 source2 explanation"):
        key = int(s), int(k)
        if key not in sections:
            raise ValueError(key)
        used.update((x, y))
        related[key].append(([x, y], explanation))
    if used != refs.keys():
        raise ValueError(f"Unverified or unused references {used ^ refs.keys()}")
    domains = {}
    for s, k, need, avoid, note in table("domains", "siman seif require exclude rationale"):
        key = int(s), int(k)
        if key in domains or key not in sections:
            raise ValueError(key)
        (extra,) = formula(need)
        domains[key] = extra, formula(avoid), note
    disputes = {}
    cols = "siman seif a b left_author right_author topic facts explanation"
    for s, k, a, b, x, y, topic, facts, text in table("disputes", cols):
        key = tuple(map(int, [s, k, a, b]))
        if (key not in cases or key in disputes or x == y or
                any(cases[key][i].basis != "direct" for i in (x, y))):
            raise ValueError(f"Unsubstantiated dispute {key}")
        (scenario,) = formula(facts)
        disputes[key] = dict(left=x, right=y, topic=topic, facts=scenario, explanation=text)
    return cases, domains, disputes, related, authors, refs


def holds(arms, fs):
    return any(matches(g, fs) for g in arms)


def states(left, right, other):
    return (left and not right and not other, right and not left and not other,
            left and right, not left and not right, not left and not right and not other,
            (left or right) and other)


def analyze(need, avoid, other, readings, dispute=None):
    expressions = need + avoid + other + [g for r in readings.values() for g in r.left + r.right]
    if dispute:
        expressions.append(dispute["facts"])
    witnesses = {a: {} for a in readings}
    oppositions = {}
    count = 0
    confirmed = None
    for fs in valuations(expressions):
        if not all(matches(g, fs) for g in need) or holds(avoid, fs):
            continue
        count += 1
        third = holds(other, fs)
        decisions = {}
        for a, r in readings.items():
            flags = states(holds(r.left, fs), holds(r.right, fs), third)
            for name, exists in zip(FINDINGS, flags):
                if exists:
                    witnesses[a].setdefault(name, fs)
            if flags[0] or flags[1]:
                decisions[a] = "left" if flags[0] else "right"
        for x, y in itertools.combinations(decisions, 2):
            if decisions[x] != decisions[y]:
                oppositions.setdefault((x, y), dict(authors=[x, y], first=decisions[x], witness=fs))
        if dispute and matches(dispute["facts"], fs):
            if any(decisions.get(dispute[side]) != side for side in ("left", "right")):
                raise ValueError("Reported dispute fails on its stated facts")
            confirmed = fs
    if not count:
        raise ValueError("Empty comparison domain")
    clean = [a for a, w in witnesses.items() if not {"both", "gap", "withOther"} & w.keys()]
    return dict(inputs=count, clean=clean, witnesses=witnesses,
                opposed=list(oppositions.values()), confirmed=confirmed)


def compare(key, readings, extra, invalid, prior, rows, profile, dispute):
    s, k, a, b = key
    x, y = profile.tags[a], profile.tags[b]
    if x[:2] != y[:2] or x[2] == y[2]:
        raise ValueError(f"Incomparable pair {key}")
    other = [rows[i-1].guards for i, t in profile.tags.items() if t[:2] == x[:2]
             and t[2] not in (x[2], y[2]) and rows[i-1].guards]
    avoid = [g for g, _ in profile.avoid] + invalid
    need = [rows[i-1].guards for i in (a, b)] + ([extra] if extra else [])
    base = analyze(need, avoid, other, readings, dispute)
    if dispute and not base["confirmed"]:
        raise ValueError(f"No witness for reported dispute {key}")
    return dict(siman=s, seif=k, rows=[a, b], issue=x[1], results=[x[2], y[2]],
                need=need, avoid=avoid, other=other, prior=prior, dispute=dispute,
                readings=[vars(r) for r in readings.values()], original=base,
                retained=analyze(need + prior, avoid, other, readings, dispute))


def joint(cases, results, section, indices):
    """On a three-way intersection keep an answer only if both comparisons allow it."""
    i, j, k = indices
    ab, ac, bc = [(*section, x, y) for x, y in ((i, j), (i, k), (j, k))]
    base = results[ab]
    third, = base["other"]
    if not cases[ab].keys() == cases[ac].keys() == cases[bc].keys():
        raise ValueError("Incomplete three-way reading")

    def both(x, y):
        return ["+".join(filter(None, pair)) for pair in itertools.product(x, y)]

    output = {}
    for author, x in cases[ab].items():
        y, z = cases[ac][author], cases[bc][author]
        r = Reading(author, [], "inference", both(x.left, y.left), both(x.right, z.left), "")
        keep_third = both(y.right, z.right)
        data = analyze(base["need"] + [third], base["avoid"], keep_third, {author: r})
        output[author] = data["witnesses"][author]
    return output


def groups(expr):
    return as_list(group_lean(g) for g in expr.split("+")) if expr else "[]"


def dnf(terms):
    return as_list(map(groups, terms))


def audit_checks(lines, dom, name, readings, data, dispute=None, *, evaluate=False):
    """Check the Python enumeration against Lean for each reading and each pair of readings."""
    def check(expr, value):
        statement = f"{dom}.map (fun d => {expr}) = some {value}"
        lines.append(f"#guard decide ({statement})" if evaluate else f"example : {statement} := by decide")

    check("possible d [[]] [[]] []", "true")
    for author, ws in data["witnesses"].items():
        flags = ", ".join(str(f in ws).lower() for f in FINDINGS)
        check(f"audit d {name}_{author}", "⟨" + flags + "⟩")
    for x, y in itertools.combinations(readings, 2):
        diff = any(t["authors"] == [x, y] for t in data["opposed"])
        check(f"opposed d {name}_{x} {name}_{y}", str(diff).lower())
    if dispute:
        t = dispute
        check(f"distinguished d {name}_{t['left']} {name}_{t['right']} {groups(t['facts'])}",
              str(bool(data["confirmed"])).lower())


def lean(cases, domains, results):
    lines = ["-- Generated by tools/competition.py. Edit rules/commentary/*.tsv.",
             "import ShulchanAruch.Consistency.Experiments",
             "import ShulchanAruch.Consistency.Competition", "",
             "namespace ShulchanAruch.Consistency.Competition",
             "open ShulchanAruch.Orach ShulchanAruch.Orach.Detail",
             "open ShulchanAruch.Consistency.Commentary", "",
             "set_option maxRecDepth 16384", "set_option maxHeartbeats 20000000", ""]
    for (s, k, a, b), result in results.items():
        key = s, k, a, b
        name = f"p{s:03}_{k}_{a}_{b}"
        extra, invalid, _ = domains.get((s, k), ("", [], ""))
        for author, r in cases[key].items():
            lines += [f"def {name}_{author} : Reading :=",
                      f"  ⟨{q(author)}, {as_list(map(q, r.refs))}, {q(r.basis)},",
                      f"   {dnf(r.left)}, {dnf(r.right)}⟩"]
        for layer, prefix in [("original", "oc"), ("retained", "variant")]:
            dom = name + "_" + layer
            lines += [f"def {dom} := domain? {prefix}{s:03}_{k} (ocProfile {s} {k}) "
                      f"{a} {b} {groups(extra)} {dnf(invalid)}"]

            audit_checks(lines, dom, name, cases[key], result[layer], result["dispute"])
        lines.append("")
    for (s, k, i, j), result in results.items():
        if "joint" not in result:
            continue
        third = result["joint"]["third"]
        name = f"p{s:03}_{k}"
        for author, ws in result["joint"]["witnesses"].items():
            flags = ", ".join(str(f in ws).lower() for f in FINDINGS)
            lines += [f"example : ({name}_{i}_{j}_original.bind fun d =>",
                      f"    joint d {name}_{i}_{j}_{author} {name}_{i}_{third}_{author}"
                      f" {name}_{j}_{third}_{author}) =",
                      f"    some ⟨{flags}⟩ := by decide"]
    return "\n".join(lines + ["", "end ShulchanAruch.Consistency.Competition", ""])


def run():
    targets = inventory()
    cases, domains, disputes, related, authors, refs = read_cases(targets)
    _, rows, ps = load()["oc"]
    results = {}
    for key, readings in sorted(cases.items()):
        section = key[:2]
        extra, invalid, _ = domains.get(section, ("", [], ""))
        results[key] = compare(key, readings, extra, invalid, targets[key],
                               rows[section], ps[section], disputes.get(key))
    for key, data in results.items():
        if data["other"]:
            s, k, i, j = key
            third, = data["other"]
            idx, = [r for r, row in enumerate(rows[s, k], 1) if row.guards == third
                    and ps[s, k].tags.get(r, ())[:2] == ps[s, k].tags[i][:2]]
            if j < idx:
                data["joint"] = dict(third=idx, witnesses=joint(cases, results, (s, k), (i, j, idx)))
    return results, lean(cases, domains, results), domains, related, authors, refs


def outcome(ws):
    labels = [label for field, label in (("both", "חפיפה"), ("gap", "פער"),
                                        ("withOther", "התנגשות עם תשובה שלישית")) if field in ws]
    return " וגם ".join(labels) or "תשובה יחידה"


def example(fs):
    return " · ".join(f"{k}={('כן' if v else 'לא') if type(v) is bool else v}" for k, v in fs.items())


def display(arms):
    if not arms:
        return "אף פעם"
    return " או ".join(f"`{g}`" if g else "תמיד" for g in arms)


def counts(results, layer):
    panels = [r[layer] for r in results.values()]
    ws = [w for d in panels for w in d["witnesses"].values()]
    return dict(pairs=len(panels), readings=len(ws),
                clean=sum(bool(d["clean"]) for d in panels),
                direct=sum(any(t["basis"] == "direct" and t["author"] in r[layer]["clean"]
                               for t in r["readings"]) for r in results.values()),
                unique=sum(len(d["clean"]) for d in panels),
                gaps=sum(any("gap" in w for w in d["witnesses"].values()) for d in panels),
                gap_readings=sum("gap" in w for w in ws),
                opposed=sum(bool(d["opposed"]) for d in panels),
                disputes=sum(bool(d["confirmed"]) for d in panels),
                topics=len({r["dispute"]["topic"] for r in results.values() if r[layer]["confirmed"]}))


def render(results, domains, related, authors, refs):
    def links(ids):
        return " · ".join(f"[{i}]({refs[i]})" for i in ids)

    def names(ids):
        return ", ".join(authors[i] for i in ids) or "—"

    sections = {k[:2] for k in results}
    stats = counts(results, "original")
    lines = ["# השוואת פירושים בחפיפות שנותרו באורח חיים", "",
             f"נבדקו {stats['readings']} קריאות ב־{len(results)} זוגות מתוך "
             f"[הניסוי הקודם](experiments.md), ב־{len(sections)} סעיפים. "
             "ההשוואה בוחנת פירושים חיצוניים והסקות של העורכים על אותם קלטים. התוצאות מותנות בקידוד ואין בהן פסיקה.", "",
             "| תחום | זוגות עם פתרון אחד לפחות | קריאות עם תשובה יחידה תמיד | זוגות עם פער בקריאה כלשהי | קריאות עם פער | זוגות עם תשובות הפוכות | מתוכם זוגות עם מחלוקת מתועדת | מחלוקות שונות |",
             "|---|---:|---:|---:|---:|---:|---:|---:|"]
    for title, layer in [("חיתוך התנאים בקידוד הבסיס", "original"), ("גם בתנאי הניסוי הקודם", "retained")]:
        c = counts(results, layer)
        lines.append(f"| {title} | {c['clean']} | {c['unique']} | {c['gaps']} | {c['gap_readings']} "
                     f"| {c['opposed']} | {c['disputes']} | {c['topics']} |")
    lines += ["", f"מבין {stats['clean']} הזוגות שיש להם פתרון בתחום הבסיס, "
              f"ב־{stats['direct']} יש פתרון המבוסס על הוראה בפירוש המצוטט. "
              f"ב־{stats['clean'] - stats['direct']} האחרים הפתרון תלוי בהסקה פרשנית. "
              f"ב־{stats['pairs'] - stats['clean']} זוגות אף קריאה שנבדקה אינה נותנת תשובה יחידה לכל קלט.",
              "", "תחום הבסיס כולל את ההנחות המשותפות המפורטות בכל סעיף. "
              "בעמודת הניסוי מוסיפים גם את תנאי הניסוי הראשון. שתי הבדיקות דורשות קלט אפשרי.",
              "", "פתרון דורש תשובה יחידה לכל קלט בתחום. פער הוא קלט שאיבד את כל התשובות לאותה שאלה ושיטה. "
              "פער עשוי לסמן את גבול הפירוש הנבדק. חפיפה ופער עשויים להופיע בקלטים שונים באותה קריאה. "
              "הספירות חופפות.",
              "", "מחלוקת מתועדת דורשת שתי עמדות מיוחסות הפוכות במקרה משותף ומקור שמבסס את ההבחנה. "
              "שוני הנובע מהסקה שלנו, מהיעדר הכרעה או מהחלת כלל על צירוף חדש נשאר הבדל בין מודלים.",
              "", "[כל הקלטים המדגימים את התוצאות](competition.jsonl) · "
              "[שיטת הבדיקה](../../../rules/consistency/README.md#השוואה-בין-מפרשים) · "
              "[הוכחות ב־Lean](../../../ShulchanAruch/Consistency/ComparisonCases.lean)", "",
              "## השוואה לפי זוג", "",
              "| סעיף ושורות | תשובה יחידה בכל תחום הבסיס | פער בחלק מהקלטים | תשובות הפוכות |",
              "|---|---|---|---|"]
    for (s, k, a, b), r in results.items():
        d = r["original"]
        gaps = [x for x, w in d["witnesses"].items() if "gap" in w]
        level = "מחלוקת מתועדת" if d["confirmed"] else "הבדל במודל" if d["opposed"] else "—"
        lines.append(f"| [{s}.{k} · {a}–{b}](#oc-{s}-{k}-{a}-{b}) | {names(d['clean'])} "
                     f"| {names(gaps)} | {level} |")
    for (s, k, a, b), r in results.items():
        left, right = r["results"]
        original, retained = r["original"], r["retained"]
        lines += ["", f"## OC-{s}-{k}-{a}-{b}", "",
                  f"שאלה `{r['issue']}` · שורה {a} `{left}` · שורה {b} `{right}`", "",
                  "התנאים בקידוד הבסיס · " + " וגם ".join(f"`{expr}`" for expr in r["need"][:2]), ""]
        if (s, k) in domains:
            lines += [domains[s, k][2], ""]
        lines += ["בניסוי הקודם נוסף " + " וגם ".join(f"`{g}`" for g in dict.fromkeys(r["prior"])), "",
                  "| פירוש | בסיס הקריאה | תחום הבסיס | בתנאי הניסוי |",
                  "|---|---|---|---|"]
        for t in r["readings"]:
            x = t["author"]
            lines.append(f"| {authors[x]} | {OC_BASIS[t['basis']]} | {outcome(original['witnesses'][x])} "
                         f"| {outcome(retained['witnesses'][x])} |")
        lines.append("")
        if r["dispute"]:
            note = "גם בניסוי הקודם יש קלט מתאים." if retained["confirmed"] else (
                "תנאי הניסוי הקודם מוציאים את המקרה מתחום הבדיקה.")
            lines += ["**מחלוקת מתועדת** · " + r["dispute"]["explanation"] + " " + note, ""]
        for t in r["readings"]:
            x = t["author"]
            lines += [f"* **{authors[x]}** · {t['note']} {links(t['refs'])}"]
            lines.append(f"  * בחיתוך, שורה {a} חלה בתנאי הבא · {display(t['left'])}. "
                         f"שורה {b} · {display(t['right'])}.")
            for layer, title in [(original, "דוגמת פער"), (retained, "פער בתנאי הניסוי")]:
                w = layer["witnesses"][x]
                if "gap" in w:
                    lines.append(f"  * {title} · {example(w['gap'])}")
        for diff in original["opposed"]:
            x, y = diff["authors"]
            u, v = (a, b) if diff["first"] == "left" else (b, a)
            lines += ["", f"באותו קלט מתקבלת שורה {u} לפי קריאת {authors[x]} ושורה {v} לפי קריאת "
                      f"{authors[y]} · {example(original['confirmed'] or diff['witness'])}"]
        if "joint" in r:
            lines += ["", "**שלוש השורות יחד** · במקום להשאיר את התשובה השלישית ללא שינוי, "
                      "כעת כל תשובה חייבת לשרוד את שתי ההשוואות שבהן היא משתתפת. "
                      "הבדיקה מוגבלת לקלט המפעיל את כל שלוש השורות."]
            for author, ws in r["joint"]["witnesses"].items():
                lines.append(f"* {authors[author]} · {outcome(ws)}")
                if "withOther" in ws:
                    lines.append("  * דוגמה להתנגשות עם השורה השלישית · " + example(ws["withOther"]))
    lines += ["", "## מחלוקות והסתייגויות בשאלות סמוכות", "",
              "דיונים אלה אינם נספרים כמחלוקות על הצירוף שנבדק.", ""]
    for (s, k), entries in sorted(related.items()):
        for ids, text in entries:
            lines.append(f"* **{s}.{k}** · {text} {links(ids)}")
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    parser.add_argument("address", nargs="*", type=int)
    args = parser.parse_args()
    results, code, *context = run()
    if args.address:
        if args.write or args.check or len(args.address) not in (2, 4):
            parser.error("Use SIMAN SEIF [ROW_A ROW_B] without flags")
        subset = {k: r for k, r in results.items() if list(k[:len(args.address)]) == args.address}
        if not subset:
            parser.error("No surviving pair at this address")
        for row in subset.values():
            print(json.dumps(row, ensure_ascii=False, indent=2))
        return
    records = "".join(json.dumps(v, ensure_ascii=False) + "\n" for v in results.values())
    for path, data in [(TARGET, code), (REPORT / "competition.jsonl", records),
                       (REPORT / "competition.md", render(results, *context))]:
        if args.write:
            path.write_bytes(data.encode())
        elif not path.is_file() or path.read_bytes() != data.encode():
            raise SystemExit(f"Stale {path}. Run make consistency.")
    for layer in ("original", "retained"):
        print(layer, counts(results, layer))


if __name__ == "__main__":
    main()
