"""Revisit unresolved OC pairs and gaps in the baseline editorial model."""
import argparse
import itertools
import json
from collections import Counter

import competition
from competition import DATA, REPORT, ROOT, dnf, formula, holds, matches, q, table, valuations

KINDS = dict(answer="הוראה בפירוש המצוטט", inference="הסקה שלנו", referral="שאלה אחרת",
             disputed="מחלוקת", pending="פתוח")
DECISIONS = {"answer", "inference"}
TARGET = ROOT / "ShulchanAruch/Consistency/RefinementCases.lean"
SUKKAH = (640, 1)
PAIRS = list(itertools.combinations((1, 2, 3), 2))


def read_tables(previous):
    sources = {}
    for name in ("comparison-sources", "refinement-sources"):
        for ref, _, url in table(name, "ref edition url"):
            if ref in sources or not url.startswith("https://"):
                raise ValueError(ref)
            sources[ref] = url
    wanted = set()
    for key, r in previous.items():
        if not r["original"]["clean"]:
            wanted.add((*key, "pair"))
        for author, ws in r["original"]["witnesses"].items():
            if "gap" in ws:
                wanted.add((*key, author))
    # OC 640 is handled jointly, using the six actual author/pair filters.
    cases = {(*SUKKAH, *p, "pair"): [] for p in PAIRS}
    columns = "siman seif a b target when kind result sources explanation"
    for s, k, a, b, target, when, kind, result, refs, note in table("refinements", columns):
        key = (int(s), int(k), int(a), int(b), target)
        paths = cases.setdefault(key, [])
        if (kind not in KINDS or key[:2] == SUKKAH or set(refs.split("|")) - sources.keys()
                or result in {p["result"] for p in paths}):
            raise ValueError(f"Bad path {key} {result} {refs}")
        paths.append(dict(when=when, terms=formula(when), kind=kind, result=result,
                          refs=refs.split("|"), note=note))
    if cases.keys() != wanted:
        raise ValueError(f"Review inventory changed {cases.keys() ^ wanted}")
    return cases, sources


def classify(paths, fs):
    found = [p for p in paths if holds(p["terms"], fs)]
    if len(found) != 1:
        raise ValueError(f"Expected exactly one path at {fs}, got {len(found)}")
    return found[0]


def audit(previous, target, paths, retained):
    need = previous["need"] + (previous["prior"] if retained else [])
    reject = previous["avoid"].copy()
    if target != "pair":
        reader, = [r for r in previous["readings"] if r["author"] == target]
        reject += reader["left"] + reader["right"] + previous["other"]
    witnesses = {}
    inputs = 0
    for fs in valuations(need + reject + [term for p in paths for term in p["terms"]]):
        if not all(matches(e, fs) for e in need) or holds(reject, fs):
            continue
        inputs += 1
        p = classify(paths, fs)
        witnesses.setdefault(p["result"], fs)
    live = [p["result"] in witnesses for p in paths]
    if not retained and not all(live):
        raise ValueError(f"Dead path {previous['siman']} {target} {live}")
    if target != "pair":
        old = previous["retained" if retained else "original"]["witnesses"][target]
        if bool(inputs) != ("gap" in old):
            raise ValueError("Changed gap")
    kinds = sorted({p["kind"] for p, exists in zip(paths, live) if exists})
    keep = list(next(valuations(previous["prior"]))) if retained else []
    return dict(inputs=inputs, live=live, keep=keep, decisive=bool(inputs) and set(kinds) <= DECISIONS,
                kinds=kinds, witnesses=witnesses)


def sukkah(previous):
    labels = ["נשים", "עבדים", "קטנים", "טומטום ואנדרוגינוס", "וכן מי שחציו עבד וחציו בן חורין"]
    records = {p: previous[(*SUKKAH, *p)] for p in PAIRS}
    readings = {p: {r["author"]: r for r in rec["readings"]} for p, rec in records.items()}
    cases = []
    for values in itertools.product((False, True), repeat=5):
        w, s, m, d, h = values
        fs = dict(zip(labels, values))
        fs["הדיון בישיבה בסוכה בלבד"] = True
        raw = {j for j, yes in enumerate((w or s or m, d, h), 1) if yes}
        pairs = []
        for (a, b), rec in records.items():
            match = all(matches(g, fs) for g in rec["need"]) and not holds(rec["avoid"], fs)
            if match != ({a, b} <= raw and not (w and d)):
                raise ValueError(f"Changed OC 640 domain {fs}")
            if match:
                if not all(matches(g, fs) for g in rec["prior"]):
                    raise ValueError("Different retained OC 640 domain")
                pairs.append([a, b])
        if not pairs:
            continue
        exempt = w or m or (s and not h)
        grade = "exempt" if exempt else "doubt" if d else "unqualified"
        survivors = {}
        for author in ("kaf", "sah"):
            kept = raw.copy()
            for a, b in pairs:
                r = readings[a, b][author]
                for j, side in [(a, "left"), (b, "right")]:
                    if not holds(r[side], fs):
                        kept.discard(j)
            expected = {1} if exempt else raw - {1}
            if author == "sah" and 2 in expected:
                expected.discard(3)
            if not kept or kept != expected:
                raise ValueError(f"OC 640 disagreement {author} {fs} {kept}")
            survivors[author] = sorted(kept)
        cases.append(dict(facts=fs, rows=sorted(raw), pairs=pairs, survivors=survivors,
                          action="exempt" if exempt else "sit", grade=grade,
                          freeSide=h and not exempt))
    return cases


def build():
    previous = competition.run()[0]
    cases, sources = read_tables(previous)
    outputs = {}
    for key, paths in cases.items():
        if key[:2] == SUKKAH:
            continue
        before = previous[key[:4]]
        outputs[key] = dict(paths=paths, original=audit(before, key[-1], paths, False),
                            retained=audit(before, key[-1], paths, True))
    return outputs, sukkah(previous), sources


def witness(fs):
    if fs is None:
        return "none"
    if any(type(v) is not bool for v in fs.values()):
        raise ValueError("Extend witness encoding before using numeric labels")
    return "some [" + ", ".join(f"({q(k)}, .{'yes' if v else 'no'})" for k, v in fs.items()) + "]"


def lean(outputs):
    lines = ["-- Generated by tools/refinements.py from rules/commentary/refinements.tsv.",
             "import ShulchanAruch.Consistency.Refinement", "",
             "namespace ShulchanAruch.Consistency.Refinement",
             "open ShulchanAruch.Consistency.Competition", "",
             "set_option maxRecDepth 16384", "set_option maxHeartbeats 20000000", ""]
    for (s, k, a, b, target), item in outputs.items():
        pair = f"p{s:03}_{k}_{a}_{b}"
        name = f"{pair}_{target}_paths"
        lines.append(f"def {name} : List Path := [")
        rows = [f"  ⟨{dnf(p['terms'])}, .{p['kind']}, {q(p['result'])}⟩" for p in item["paths"]]
        lines.append(",\n".join(rows) + "]")
        for mode in ("original", "retained"):
            report = item[mode]
            dom = f"{name}_{mode}"
            src = f"{pair}_{mode}"
            expr = f"({src}.getD default)"
            if target != "pair":
                expr = f"onGap {expr} {pair}_{target}"
            keep = q(report["keep"])
            cert = ",\n    ".join(witness(report["witnesses"].get(p["result"])) for p in item["paths"])
            lines += [f"example : {src}.isSome = true := by decide",
                      f"def {dom} := {expr}",
                      f"theorem {dom}_partition : partitioned {dom} {name} = true :=",
                      "  partition_of_relax _ _ (by decide)",
                      f"theorem {dom}_live : live {dom} {name} = {str(report['live']).lower()} :=",
                      f"  verified {dom} {keep} {name} [",
                      f"    {cert}] (by decide)",
                      f"example : decisive {dom} {name} = {str(report['decisive']).lower()} := by",
                      f"  rw [decisive, {dom}_partition, {dom}_live]",
                      "  decide"]
        lines.append("")
    return "\n".join(lines + ["end ShulchanAruch.Consistency.Refinement", ""])


def grade_counts(cases):
    counts = Counter(r["grade"] for r in cases)
    return [counts[x] for x in ("exempt", "doubt", "unqualified")]


def title(key):
    s, k, a, b, target = key
    return f"{s}.{k} · {a}–{b} · {target}"


def render(outputs, cases, sources):
    def links(ids):
        return " · ".join(f"[{ref}]({sources[ref]})" for ref in ids)

    def scope(data):
        if not data["inputs"]:
            return "מחוץ לתחום"
        return " · ".join(KINDS[k] for k in data["kinds"])

    complete = [k for k, item in outputs.items() if k[-1] == "pair" and item["original"]["decisive"]]
    gaps = [k for k in outputs if k[-1] != "pair"]
    gap_complete = sum(outputs[k]["original"]["decisive"] for k in gaps)
    lines = ["# בדיקה חוזרת של החפיפות ושל פערי הכיסוי", "",
             "זהו ניסוי מחקרי. ההוראות המיוחסות למפרשים וההסקות של העורכים נבדקות בנפרד מנוסח השולחן ערוך.", "",
             f"מתוך עשרת הזוגות שנותרו ב[השוואת הפירושים](competition.md), "
             f"ב־{len(complete) + len(PAIRS)} יש כעת תשובה אחת למעשה לכל קלט בתחום הבסיס לפי ההנחות החדשות. "
             "שלושה מהם בתר״מ א, ושניים בצ׳ יב ובת״ק ג. מדובר בהסקות פרשניות. "
             "הבדיקה משאירה את הסריקה ואת הניסוי הקודם ללא שינוי.", "",
             f"נבדקו גם {len(gaps)} קריאות שבהן נותר פער, בחמישה זוגות. " +
             (f"ב־{gap_complete} מהן נמצא מענה לכל הקלטים החסרים באותה שאלה. "
              if gap_complete else "בכל אחת מהן נותרו קלטים ללא הכרעה באותה שאלה. ") +
             "יש תשובות לחלק מהמקרים והפניות לשאלות אחרות. נותרו גם ספקות וחוסרים בעובדות.", "",
             "[טבלת התנאים](../../../rules/commentary/refinements.tsv) · "
             "[בדיקות Lean](../../../ShulchanAruch/Consistency/RefinementCases.lean) · "
             "[קלטים לדוגמה](refinements.jsonl) · [כל צירופי תר״מ א בחפיפה](sukkah.jsonl)", "",
             "## תר״מ א · ישיבה בסוכה", "",
             "שורה 1 עוסקת בפטור, שורה 2 בחיוב מספק ושורה 3 בחיוב מצד החירות. "
             "הקידוד הקודם בדק כל זוג לבדו והשאיר את התשובה השלישית בתוקף. "
             "כעת מחילים על כל תשובה את כל ההשוואות הנוגעות לה באותו קלט. "
             "כל מסלול נבחן בנפרד לפי כף החיים ולפי שולחן ערוך הרב.", "",
             "* פטור מחמת קטנות או נקבה ודאית נשמר. עבדות פוטרת אם אין צד חירות. "
             "לא הוספנו אילוץ המוציא את חצי העבד מתחום העבדות הכללי.",
             "* כשאין פטור עצמאי, שתי לשונות החיוב דורשות ישיבה. "
             "צד החירות נשמר כטעם נוסף גם כשהחיוב מספק. חיוב סתמי אינו הוכחה לוודאות.",
             "* דוגמה מבחינה היא גדול שמינו בספק וחציו עבד. בקריאה לפי כף החיים נשארות שורות 2 ו־3, "
             "ובקריאה לפי שולחן ערוך הרב רק שורה 2. בשתיהן נדרשת ישיבה והספק נשמר. "
             "אצל קטן באותם תנאים נשמר הפטור מן התורה.", "",
             "| חיתוך השורות | פטור מן התורה | ישיבה מספק | ישיבה בחיוב סתמי | סך הכול |",
             "|---|---:|---:|---:|---:|"]
    groups = [(f"{a}–{b}", [r for r in cases if [a, b] in r["pairs"]]) for a, b in PAIRS]
    groups += [("כל השלוש", [r for r in cases if len(r["rows"]) == 3]), ("איחוד ללא כפילות", cases)]
    for label, rows in groups:
        lines.append(f"| {label} | " + " | ".join(map(str, grade_counts(rows))) + f" | {len(rows)} |")
    lines += ["", "החיתוך המשולש נכלל בכל אחת משורות הזוגות. סופרים השמות של תוויות, לא אנשים. "
              "התוצאות זהות בתנאי הניסוי הקודם. [בדיקת Lean](../../../ShulchanAruch/Consistency/Refinement.lean) "
              "משווה את פעולת שני המודלים לכל 32 ההשמות לפני סינון. "
              "נקבה ודאית וספק מין יחד מוחרגים כבר במודל הקודם. אין החלטה למי שאינו נכלל באף שורה.", "",
              "השילוב של מעמד חלקי עם ספק הוא הסקה שלנו. חיוב חינוך לפי סעיף ב מצריך בירור נפרד "
              "של גילו של הקטן ומידת תלותו באמו. גם הברכה אינה נלמדת ישירות מחיוב הישיבה. "
              "כף החיים מביא מחלוקת בברכה, והמשנה ברורה ושולחן ערוך הרב דנים ברשות לברך.", "",
              links(["Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:" + str(n) + ":1"
                     for n in (1, 2, 3, 7, 8)] + ["Shulchan Arukh HaRav, Orach Chayim 640:" + str(n)
                     for n in (1, 2, 3)] + ["Mishnah Berurah 640:3"]), "",
              "## יתר הזוגות", "",
              "כל שורה בטבלה משווה את חיתוך התנאים בקידוד הבסיס לאותו חיתוך בצירוף תנאי הניסוי הקודם. "
              "תשובה מלאה יכולה להיות תלויה בהסקה. שאלה אחרת, מחלוקת או פרט חסר משאירים את השאלה המקורית פתוחה.", ""]
    for gap in (False, True):
        if gap:
            lines += ["## פערים לפי פירוש", "",
                      "כאן נבדקים רק קלטים שבהם שתי התשובות וכל חלופה אחרת נשללו בקריאה הקודמת. "
                      "השורות אינן משנות שום קלט שכבר קיבל תשובה. "
                      "מחוץ לתחום משמעו שהניסוי הקודם לא כלל את קלטי הפער. "
                      "היעדרם אינו תיקון של הפער. תקל״ז י נבדק כאן גם אם קריאה אחרת כבר פתרה את הזוג.", ""]
        subset = {k: v for k, v in outputs.items() if (k[-1] != "pair") == gap}
        lines += ["| סעיף · שורות · מסלול | תחום הבסיס | בתנאי הניסוי | מענה מלא בבסיס |",
                  "|---|---|---|---|"]
        for key, item in subset.items():
            orig, prior = item["original"], item["retained"]
            lines.append(f"| {title(key)} | {scope(orig)} | {scope(prior)} "
                         f"| {'כן' if orig['decisive'] else 'לא'} |")
        lines += ["", "מסלול pair בודק את הזוג כולו. mb מציין משנה ברורה וביאור הלכה, "
                  "ma מגן אברהם ו־kaf כף החיים.", ""]
        for key, item in subset.items():
            lines += [f"### {title(key)}", ""]
            for p, still_live in zip(item["paths"], item["retained"]["live"]):
                clause = f"`{p['when']}`" if p["when"] != "*" else "כל החיתוך"
                suffix = "" if still_live else " מצב זה אינו נכלל בניסוי המצומצם."
                lines.append(f"* **{KINDS[p['kind']]}** · {clause} · {p['note']}{suffix} {links(p['refs'])}")
            lines.append("")
    return "\n".join(lines)


def jsonl(rows):
    return "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    parser.add_argument("address", nargs="*", type=int)
    args = parser.parse_args()
    outputs, cases, sources = build()
    rows = [dict(siman=s, seif=k, rows=[a, b], target=author, **data)
            for (s, k, a, b, author), data in outputs.items()]
    if args.address:
        if args.write or args.check or len(args.address) != 2:
            parser.error("Use SIMAN SEIF without flags")
        subset = cases if tuple(args.address) == SUKKAH else [
            r for r in rows if [r["siman"], r["seif"]] == args.address]
        if not subset:
            parser.error("No review at this address")
        print(json.dumps(subset, indent=2, ensure_ascii=False))
        return
    for path, data in [(TARGET, lean(outputs)), (REPORT / "refinements.jsonl", jsonl(rows)),
                       (REPORT / "sukkah.jsonl", jsonl(cases)),
                       (REPORT / "refinements.md", render(outputs, cases, sources))]:
        if args.write:
            path.write_bytes(data.encode())
        elif not path.is_file() or path.read_bytes() != data.encode():
            raise SystemExit(f"Stale {path}. Run make consistency.")
    print("OC 640:1", grade_counts(cases), "other pairs and gap readings", len(rows))


if __name__ == "__main__":
    main()
