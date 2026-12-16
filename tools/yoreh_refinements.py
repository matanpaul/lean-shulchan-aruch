"""Additional YD commentaries on the remaining pair intersections and gaps."""
import argparse
import json
from collections import defaultdict

import yoreh_commentary as prior
from competition import (BASIS, analyze, audit_checks, display, dnf, example,
                         formula, groups, outcome, table)
from consistency import matches, valuations
from profiles import ROOT, as_list, q
from refinements import witness

DATA = prior.DATA / "refinements"
TARGET = ROOT / "ShulchanAruch/Yoreh/RefinementCases.lean"


def remaining(previous):
    return {key: row for key, row in previous.items()
            if row["kind"] == "gap" or not (row["original"]["clean"]
                                            or row.get("scoped", {}).get("clean"))}


def keyed(name, fields, targets, directory):
    data = {}
    for s, k, a, b, *values in table(name, "siman seif a b " + fields, directory):
        key = int(s), int(k)
        if (a, b) != ("-", "-"):
            key += int(a), int(b)
        if key not in targets or key in data:
            raise ValueError(f"Invalid {name} address {key}")
        data[key] = values
    return data


def sources(targets, directory=DATA):
    topics = keyed("topics", "topic summary", targets, directory)
    if topics.keys() != targets.keys():
        raise ValueError(f"Missing topics {targets.keys()-topics.keys()}")
    probes = keyed("probes", "condition rationale", targets, directory)
    for key, (condition, _) in probes.items():
        if len(formula(condition)) != 1 or condition == "*":
            raise ValueError(f"Expected one specific conjunction at {key}")
    related = defaultdict(list)
    cited = set()
    for s, k, src, note in table("related", "siman seif sources explanation", directory):
        key = int(s), int(k)
        if key not in {x[:2] for x in targets}:
            raise ValueError(f"Unrelated reference at {key}")
        related[key].append(dict(refs=src.split("|"), note=note))
        cited.update(src.split("|"))
    cases, authors, refs = prior.read_cases(targets, directory, related_refs=cited)
    for ref, label in table("responsa", "ref label", directory):
        if ref not in refs or "responsum" in refs[ref]:
            raise ValueError(f"Unverified or duplicate responsum {ref}")
        refs[ref]["responsum"] = label
    for key, panel in cases.items():
        ids = {src for item in panel.values() for src in item.refs}
        ids.update(src for item in related[key[:2]] for src in item["refs"])
        if not any("responsum" in refs[src] for src in ids):
            raise ValueError(f"No responsum indexed for {key}")
        old = {ref for item in targets[key]["readings"] for ref in item["refs"]}
        if any(not set(r.refs) - old for r in panel.values()):
            raise ValueError(f"No new source for a reading at {key}")
    return cases, authors, refs, topics, probes, related


def base_domain(row):
    # Remove each region in which a first-round reading supplied an answer.
    avoid = list(row["avoid"])
    if row["kind"] == "gap":
        for r in row["readings"]:
            avoid.extend(r["left"] + r["right"])
    return list(row["need"]), list(dict.fromkeys(avoid)), row["other"]


def assess(old, panel, topic, probe, related):
    need, avoid, other = base_domain(old)
    result = {k: old[k] for k in ("siman", "seif", "kind", "rows", "issue", "results", "clauses")}
    result.update(topic=topic[0], summary=topic[1], need=need, avoid=avoid, other=other,
                  readings=[vars(r) for r in panel.values()], related=related,
                  original=analyze(need, avoid, other, panel))
    if old["kind"] == "gap":
        # Preserve all facts of the actual scan witness, then find a total
        # extension on which NONE of the additional readings applies.
        reject = avoid + [term for r in panel.values() for term in r.left + r.right]
        result["unanswered"] = next((
            fs for fs in valuations(need + reject)
            if old["witness"].items() <= fs.items()
            and fs.get("ספק אם היה שישים", True)
            and all(matches(g, fs) is True for g in need)
            and all(matches(g, fs) is False for g in reject)), None)
        if result["unanswered"] is None:
            raise ValueError("Reassess the remaining gap and update its report")
    if probe:
        condition, rationale = probe
        result.update(condition=condition, rationale=rationale,
                      scoped=analyze(need + [condition], avoid, other, panel))
    return result


def run():
    targets = remaining(prior.run()[0])
    cases, authors, refs, topics, probes, related = sources(targets)
    results = {key: assess(row, cases[key], topics[key], probes.get(key), related[key[:2]])
               for key, row in targets.items()}
    for row in results.values():
        cited = {ref for item in row["readings"] + row["related"] for ref in item["refs"]}
        row["responsa"] = {ref: refs[ref]["responsum"] for ref in sorted(cited)
                           if "responsum" in refs[ref]}
    return results, lean(targets, cases, results), authors, refs


def lean(targets, cases, results):
    lines = ["-- Generated by tools/yoreh_refinements.py from rules/commentary/yd/refinements.",
             "import ShulchanAruch.Yoreh.ComparisonCases",
             "import ShulchanAruch.Consistency.Refinement", "",
             "namespace ShulchanAruch.Yoreh.Commentary",
             "open ShulchanAruch.Consistency.Competition ShulchanAruch.Consistency.Refinement",
             "open ShulchanAruch.Orach ShulchanAruch.Orach.Detail", "",
             "set_option maxRecDepth 16384", "set_option maxHeartbeats 20000000", ""]
    for key, data in results.items():
        base = "yd_" + "_".join(map(str, key))
        name = "deep_" + base
        expr = base + "_original"
        if data["kind"] == "gap":
            for r in targets[key]["readings"]:
                expr = f"({expr}.map fun d => onGap d {base}_{r['author']})"
        domain = name + "_base"
        lines.append(f"def {domain} := {expr}")
        for author, r in cases[key].items():
            lines += [f"def {name}_{author} : Reading :=",
                      f"  ⟨{q(author)}, {as_list(map(q, r.refs))}, {q(r.basis)},",
                      f"   {dnf(r.left)}, {dnf(r.right)}⟩"]
        if "unanswered" in data:
            extra = " ++ ".join(f"{name}_{a}.left ++ {name}_{a}.right" for a in cases[key])
            fs = witness(data["unanswered"]).removeprefix("some ")
            lines += [f"private def {name}_facts : Facts := {fs}",
                      f"example : {domain}.map (fun d =>",
                      f"    accepts {name}_facts [d.need] &&",
                      f"    ShulchanAruch.Consistency.valid (d.avoid ++ {extra}) {name}_facts) = some true := by decide"]
        for layer in ("original", "scoped"):
            if layer not in data:
                continue
            if layer == "scoped":
                scoped = name + "_probe"
                lines.append(f"def {scoped} := {domain}.map fun d => "
                             f"{{ d with need := d.need ++ ({groups(data['condition'])} : List Group) }}")
                domain = scoped
            audit_checks(lines, domain, name, cases[key], data[layer],
                         evaluate=key[:2] not in {(367, 4), (381, 2)})
        lines.append("")
    return "\n".join(lines + ["end ShulchanAruch.Yoreh.Commentary", ""])


def choices(row, layer):
    """A scope-only test can leave one row without endorsing it."""
    return [r["author"] for r in row["readings"] if r["basis"] != "scope"
            and r["author"] in row.get(layer, {}).get("clean", [])]


def category(row):
    if choices(row, "original"):
        return "whole"
    if choices(row, "scoped"):
        return "probe"
    if row.get("scoped", {}).get("clean"):
        return "scope"
    return "open"


def render(results, authors, refs):
    labels = dict(whole="הסקה בכל החיתוך", probe="הסקה בתרחיש בלבד",
                  scope="צמצום תחולה בלבד", open="אין הכרעה")
    pairs = [d for d in results.values() if d["kind"] != "gap"]
    total = sum(len(d["readings"]) for d in results.values())

    def links(ids):
        return " · ".join(f"[{ref}]({refs[ref]['url']})" for ref in ids)

    def status(d, layer, a, sides):
        if layer not in d:
            return "—"
        w = d[layer]["witnesses"][a]
        desc = outcome(w)
        if a in d[layer]["clean"]:
            flags = [label for flag, label in zip(("leftOnly", "rightOnly"), sides)
                     if flag in w]
            if flags:
                return " או ".join(flags)
        return desc

    lines = ["# יורה דעה · עיון נוסף במפרשים ובתשובות", "",
             "[ההשוואה הקודמת](competition.md) · [מראי מקום ומהדורות](../../../rules/commentary/yd/refinements/comparison-sources.tsv) · "
             "[נתוני הבדיקה](refinements.jsonl) · [בדיקות Lean](../../../ShulchanAruch/Yoreh/RefinementCases.lean)", "",
             f"נבדקו {len(pairs)} זוגות ושני פערים ב־{len(set(k[:2] for k in results))} סעיפים. "
             f"לכל ממצא תרחיש נוסף. יש כאן {total} קריאות מ־{len(refs)} מראי מקום נוספים. "
             f"ביניהם נבדקו במקור {sum('responsum' in v for v in refs.values())} תשובות. "
             "קריאות המקור וההשוואה הקודמת נשמרו ללא שינוי.", "",
             "## מה התברר", "",
             "* **שני המקרים במקוואות** · מקום הנפילה הראשון והשאוב עשויים להיות אותו מקווה. "
             "גם כשתיאורי המקום שונים, השאלה אם נוסף פסול נפרדת משאלת הייחוס.",
             "* **תשעת זוגות השאלות בסימן רמ״ו** · בתשובות נודע ביהודה מבחינים בין צורך שאינו סובל דיחוי "
             "לעיון שאפשר לדחות. במקרה אחר השואל יוצא לדרך. אין במקורות שנבדקו סדר כולל של כל סוגי השאלות.",
             "* **שני פערי הכיסוי** · בל״ז ג׳ נבדקה ליחה סמיכה, ובצ״ח ב׳ נבדק ספק באיסור דרבנן. "
             "בשניהם נשארו קלטים ללא מענה גם אחרי העיון הנוסף.", "",
             "| תוצאת הבדיקה בזוגות | מספר |", "|---|---:|"]
    for kind, text in labels.items():
        lines.append(f"| {text} | {sum(category(d) == kind for d in pairs)} |")
    lines += ["", "הספירה לפי זוג. די בקריאה אחת המשאירה תוצאה יחידה בכל הקלטים שנבדקו באותו תחום. "
              "גם אז ייתכן שמפרש אחר מוביל בכיוון הפוך. סינון של שורה בגלל גבולות הדיון בלבד אינו נחשב להכרעה. "
              "לא נמצאה כאן הוראה ישירה המכריעה בכל חיתוך התנאים. אין בדוח פסיקה.", "",
              "## מפתח", "", "| סעיף ושורות | נושא | קריאות | ממצא |", "|---|---|---:|---|"]
    for key, d in results.items():
        result = labels[category(d)] if len(key) == 4 else "מענה חלקי בפער"
        lines.append(f"| [{prior.title(key)}](#{prior.heading(key).lower()}) | {d['topic']} "
                     f"| {len(d['readings'])} | {result} |")
    lines += ["", "## פירוט", "",
              "בכל זוג נבדק תחילה מלוא החיתוך. בפערים הוצאו גם המקרים שכבר קיבלו מענה באחת מקריאות הסבב הקודם. "
              "התרחיש המצומצם מוסיף תנאים לאותו תחום. בשתי העמודות נשמרות התשובות האחרות לאותה שאלה ושיטה.", "",
              "מספר יחיד בטבלה מציין את השורה ששרדה. שתי שורות עם ״או״ מציינות בחירה התלויה בקלט. "
              "חפיפה פירושה ששתי השורות יכולות לחול יחד, ופער פירושו שאף תשובה ממופה אינה חלה. "
              "הבדל בין התוצאות של שני קידודים אינו כשלעצמו מחלוקת הלכתית.", ""]
    for key, d in results.items():
        gap = d["kind"] == "gap"
        sides = (["כשר", "פסול"] if key == (37, 3) else ["מותר", "אסור"]) if gap else [
            f"שורה {j}" for j in d["rows"]]
        anchor = prior.heading(key)
        lines += [f"## {anchor}", "", f"**{d['topic']}** · [הבירור הקודם](competition.md#{anchor.lower()}) · "
                  "[למפתח](#מפתח)", "", d["summary"], ""]
        lines += ["**תשובות לעיון** · " + " · ".join(
            f"[{label}]({refs[ref]['url']})" for ref, label in d["responsa"].items()), ""]
        if gap:
            lines += ["הבדיקה הנוספת מוגבלת למה שנותר ללא מענה. " +
                      ("שתי בועות סמוכות שהוכרו כמלאות רוח בלי שפיכה כבר נבדקו." if key == (37, 3)
                       else "ספק שישים באיסור תורה כבר נבדק."), ""]
        else:
            for j, answer in zip(d["rows"], d["results"]):
                lines.append(f"* **{j}** · `{answer}` · ״{d['clauses'][j]}״")
            lines.append("")
        if "condition" in d:
            lines += [f"**תרחיש** · {d['rationale']}", "", f"`{d['condition']}`", ""]
        lines += ["| פירוש | מעמד | בכל התחום | בתרחיש |", "|---|---|---|---|"]
        for r in d["readings"]:
            a = r["author"]
            lines.append(f"| {authors[a]} | {BASIS[r['basis']]} | {status(d, 'original', a, sides)} "
                         f"| {status(d, 'scoped', a, sides)} |")
        lines.append("")
        for r in d["readings"]:
            a = r["author"]
            lines += [f"* **{authors[a]}** · {r['note']} {links(r['refs'])}",
                      f"  * {sides[0]} · {display(r['left'])} · {sides[1]} · {display(r['right'])}"]
        if "unanswered" in d:
            lines += ["", "**קלט שעדיין אינו מקבל תשובה** · " + example(d["unanswered"]),
                      "", "קלט זה שומר את כל הנתונים של דוגמת המקור. הערכים הנוספים הם דוגמה אפשרית במודל בלבד."]
        for ref in d["related"]:
            lines += ["", f"**גבולות הראיה מן התשובה** · {ref['note']} {links(ref['refs'])}"]
        for diff in d.get("scoped", {}).get("opposed", []):
            a, b = diff["authors"]
            u, v = sides if diff["first"] == "left" else sides[::-1]
            lines += ["", f"**הבדל באותו תרחיש** · {authors[a]} ← {u} · {authors[b]} ← {v}. "
                      + example(diff["witness"])]
        lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--write", action="store_true")
    group.add_argument("--check", action="store_true")
    parser.add_argument("address", nargs="*", type=int)
    args = parser.parse_args()
    results, code, authors, refs = run()
    if args.address:
        if args.write or args.check or len(args.address) not in (2, 4):
            parser.error("Expected SIMAN SEIF [ROW_A ROW_B] without flags")
        selected = [d for k, d in results.items() if k[:len(args.address)] == tuple(args.address)]
        if not selected:
            parser.error("No second-round review at this address")
        for d in selected:
            print(json.dumps(d, ensure_ascii=False, indent=2))
        return
    records = "".join(json.dumps(d, ensure_ascii=False) + "\n" for d in results.values())
    for path, text in [(TARGET, code), (prior.REPORT / "refinements.jsonl", records),
                       (prior.REPORT / "refinements.md", render(results, authors, refs))]:
        if path.is_file() and path.read_bytes() == text.encode():
            continue
        if args.write:
            path.write_bytes(text.encode())
        else:
            raise SystemExit(f"Stale {path}. Run make consistency.")
    print("YD follow-up", len(results), "findings,", sum(len(d["readings"]) for d in results.values()),
          "readings,", len(refs), "references")


if __name__ == "__main__":
    main()
