"""Study external positions over the live unanswered OC questions, without overrides."""
import argparse
import csv
import hashlib
import itertools
import json
import subprocess
import sys
from collections import Counter, defaultdict

from competition import dnf, formula, holds
from consistency import totals, valuations
from dimensions import REPORT, projection, annotations
from profiles import ID, ROOT, as_list, load, q

DATA = ROOT / "rules/external/oc"
TARGET = ROOT / "ShulchanAruch/External/Studies.lean"
OUT = REPORT / "external"
STATES = {"answer": "הכרעה", "advice": "הנחיה למעשה", "scope": "בירור תחולה", "open": "ספק"}
VIA = {"direct": "דיון ישיר", "reported": "עמדה מובאת", "inference": "הסקה שלנו"}
TOPICS = {"question": "השאלה המקורית", "spirit": "רוח רעה בלבד",
          "shared_lamp": "מנורה אחת משותפת", "extreme_intoxication": "שכרות של לוט"}


def table(name, columns):
    with (DATA / f"{name}.tsv").open(encoding="utf8", newline="") as f:
        reader = csv.reader(f, delimiter="\t", quoting=csv.QUOTE_NONE)
        if next(reader) != columns.split():
            raise ValueError(f"Unexpected columns in {name}")
        for row in reader:
            if len(row) != len(columns.split()) or not all(x and x.strip() == x for x in row):
                raise ValueError(f"Malformed {name} line {reader.line_num}")
            yield row


def digest(rows):
    return hashlib.sha256("\n".join(c.lean() for c in rows).encode()).hexdigest()[:16]


def read_studies(rows, ps, baseline):
    authors = dict(table("authorities", "id name"))
    sources = {}
    for ref, edition, url in table("sources", "reference edition url"):
        if ref in sources or not url.startswith("https://www.sefaria.org/"):
            raise ValueError(ref)
        sources[ref] = dict(edition=edition, url=url)
    inventory = {(x["siman"], x["seif"], f["reading"], f["issue"])
                 for x in baseline for f in x["no_answer"]}
    notes = annotations(rows, ps)
    cases = {}
    for s, k, reading, issue, context, title, note in table(
            "questions", "siman seif reading issue context_rows question context"):
        addr = int(s), int(k)
        if addr in cases or (*addr, reading, issue) not in inventory:
            raise ValueError(f"Stale question {addr}")
        cs, p, _ = projection(rows[addr], ps[addr], notes.get(addr, {}))
        local = list(map(int, context.split(",")))
        family = [j for j, t in p.tags.items() if t[:2] == (reading, issue) and cs[j-1].guards]
        triggers = [j for j in family if p.tags[j][2] == "uncertain"]
        if (not triggers or not set(triggers) <= set(local)
                or any(j < 1 or j > len(cs) for j in local)):
            raise ValueError(f"Missing source row {addr}")
        cases[addr] = dict(siman=addr[0], seif=addr[1], reading=reading, issue=issue,
                           question=title, context=note, source_digest=digest(cs),
                           source_rows=[dict(row=j, layer=cs[j-1].layer, excerpt=cs[j-1].excerpt)
                                        for j in local], trigger_rows=triggers,
                           triggers=[cs[j-1].guards for j in triggers],
                           exclude=[e for e, _ in p.avoid] +
                                   [cs[j-1].guards for j in family if j not in triggers],
                           parallels=[], views=[])
    if len(cases) != len(inventory):
        raise ValueError("Incomplete inventory of unanswered questions")
    for s, k, a, b, sha, note in table(
            "parallels", "siman seif target_siman target_seif target_digest explanation"):
        addr, other = (int(s), int(k)), (int(a), int(b))
        if other == addr or other not in rows or digest(rows[other]) != sha:
            raise ValueError(f"Recheck reference {addr} to {other}")
        cases[addr]["parallels"].append(dict(siman=int(a), seif=int(b), note=note))
    used = set()
    cols = "siman seif authority citations attribution target status conclusion conditions note"
    for s, k, author, refs, via, target, status, result, guards, note in table("views", cols):
        addr = int(s), int(k)
        refs = refs.split("|")
        if (author not in authors or status not in STATES or via not in VIA or target not in TOPICS
                or not set(refs) <= sources.keys() or not ID.fullmatch(author)
                or (result != "-" and not ID.fullmatch(result))
                or (result == "-" and status == "answer") or guards == "-"):
            raise ValueError(f"Unverified attribution {addr} {author} {refs}")
        used.update(refs)
        terms = formula(guards)
        cases[addr]["views"].append(dict(authority=author, citations=refs, attribution=via,
                                       target=target, status=status, conclusion=result,
                                       conditions=guards, terms=terms, note=note))
    if used != sources.keys():
        raise ValueError("Unused reference")
    for key, c in cases.items():
        if not c["parallels"] or len({v["authority"] for v in c["views"]}) < 2:
            raise ValueError(f"Insufficient evidence {key}")
    return cases, authors, sources


def asserted(v):
    return v["target"] == "question" and v["status"] == "answer"


MODES = {"direct": {"direct"}, "reported": {"direct", "reported"}, "all": set(VIA)}


def check(c, mode="all"):
    views = [v for v in c["views"] if v["attribution"] in MODES[mode]]
    authorities = list(dict.fromkeys(v["authority"] for v in views if asserted(v)))
    reachable = {}
    opposed = {}
    missing = {}
    any_input = False
    residual = None
    for fs in valuations(c["triggers"] + c["exclude"] + [g for v in views for g in v["terms"]]):
        if not holds(c["triggers"], fs) or holds(c["exclude"], fs):
            continue
        any_input = True
        decided = []
        covered = set()
        for j, v in enumerate(views, 1):
            if holds(v["terms"], fs):
                reachable.setdefault(j, fs)
                if v["status"] == "answer":
                    decided.append((j, v))
                    if asserted(v):
                        covered.add(v["authority"])
        for a in authorities:
            if a not in covered:
                missing.setdefault(a, fs)
        if not covered and residual is None:
            residual = fs
        for (i, x), (j, y) in itertools.combinations(decided, 2):
            if x["target"] != y["target"] or x["conclusion"] == y["conclusion"]:
                continue
            if x["authority"] == y["authority"]:
                raise ValueError(f"Within-author collision {c['siman']}.{c['seif']} {i},{j}")
            opposed.setdefault((i, j), fs)
    if not any_input or len(reachable) != len(views):
        raise ValueError(f"Empty study or dead branch at {c['siman']}.{c['seif']}")
    return dict(view_order=[j for j, v in enumerate(c["views"], 1) if v in views],
                coverage="none" if not authorities else "partial" if residual is not None else "full",
                single_author=[a for a in authorities if a not in missing],
                reachable=[reachable[j] for j in range(1, len(views)+1)],
                oppositions=[dict(rows=[i,j], target=views[i-1]["target"], facts=fs)
                             for (i,j), fs in sorted(opposed.items())],
                uncovered=residual, author_gaps=missing)


def lean(cases):
    lines = ["-- Generated by tools/external.py from rules/external/oc.",
             "-- These are attributed external hypotheses. They are never registered as source clauses.",
             "import ShulchanAruch.External.Commentary", "",
             "namespace ShulchanAruch.External", "open ShulchanAruch.Orach.Detail", "",
             "set_option maxRecDepth 16384", "set_option maxHeartbeats 12000000", ""]
    names = []
    for (s, k), c in cases.items():
        name = f"study{s:03}_{k}"
        names.append(name)
        refs = [f"⟨{r['siman']}, {r['seif']}, {q(r['note'])}⟩" for r in c["parallels"]]
        entries = []
        for v in c["views"]:
            label = "unresolved" if v["status"] == "open" else v["status"]
            entries.append(f"⟨{q(v['authority'])}, {as_list(map(q, v['citations']))}, "
                           f".{v['attribution']}, {q(v['target'])}, .{label}, "
                           f"{q(v['conclusion'])}, {dnf(v['terms'])}⟩")
        lines += [f"def {name} : Study :=",
                  f"  ⟨{s}, {k}, {q(c['reading'])}, {q(c['issue'])},",
                  "   [" + ",\n    ".join(refs) + "],",
                  "   [" + ",\n    ".join(entries) + "]⟩",
                  f"def {name}Region := ocRegion {name} oc{s:03}_{k}"]
        for mode in MODES:
            findings = c[mode]
            selected = name + ".views"
            if mode == "direct":
                selected = f"({selected}.filter (fun v => decide (v.attribution = .direct)))"
            if mode == "reported":
                selected = f"({selected}.filter (fun v => decide (v.attribution ≠ .inference)))"
            reachable = as_list("true" for _ in findings["reachable"])
            matches = as_list(str(tuple(x["rows"])) for x in findings["oppositions"])
            miss = str(findings["uncovered"] is not None).lower()
            full = as_list(map(q, findings["single_author"]))
            lines += [f"theorem {name}_{mode} : audit {name}Region {selected} =",
                      f"    ⟨true, {reachable}, {miss}, {matches}, {full}⟩ := by decide"]
        lines.append("")
    return "\n".join(lines + ["def studies : List Study := " + as_list(names), "",
                              "end ShulchanAruch.External", ""])


def build():
    _, rows, ps = load()["oc"]
    baseline = list(map(json.loads, (REPORT / "dimensions.jsonl").read_text().splitlines()))
    if [(r["siman"], r["seif"]) for r in baseline] != list(rows):
        raise ValueError("Run the full OC dimensions scan first")
    cases, authors, sources = read_studies(rows, ps, baseline)
    for c in cases.values():
        for mode in MODES:
            c[mode] = check(c, mode)
    return cases, authors, sources, totals(baseline)


COVERAGE = dict(full="מלא", partial="חלקי", none="אין")
OUTCOMES = {
    "-": "ללא קביעה", "yes": "מצטרפים", "valid": "כשר או תקף", "invalid": "אינו מועיל",
    "forbidden": "אסור", "permitted": "מותר", "required": "נדרש", "exempt": "אין חובה",
    "absent": "אין רוח רעה", "fulfilled": "מועיל", "wash_and_bless": "נטילה וברכה",
    "wash_three_unblessed": "שלוש נטילות בלי ברכה", "wash_unblessed": "נטילה בלי ברכה",
    "repeat_at_dawn": "חזרה עם אור היום", "repeat_pouring": "חזרה בעירוי",
    "avoid": "להימנע", "avoid_delay": "להימנע מדחייה", "avoid_wearing": "להימנע מלבישה",
    "complete_tear": "קרע שלם", "conditional_permission": "היתר לפי שיטה מסוימת",
    "no_repeat": "אין צורך בקבלה חוזרת", "no_repeat_for_prayer": "אין חזרה מצד תפילה",
    "repair": "תיקון הסכך", "single_blessing": "ברכה אחת", "accept_each": "קבלה לכל יום",
    "rewash_without_blessing": "נטילה נוספת בלי ברכה", "sit_without_blessing": "ישיבה בלי ברכה",
    "measurement_restricted": "הגבלת מדידה", "limits_apply": "תחומין חלים"
}


def counts(cases, mode):
    return Counter(c[mode]["coverage"] for c in cases.values())


def oc(s, k):
    start = (s-1)//40*40+1
    path = f"ShulchanAruch/Orach/Details/From{start:03}.lean"
    lines = (ROOT/path).read_text().splitlines()
    line = next(j for j, t in enumerate(lines, 1) if t.startswith(f"def oc{s:03}_{k} :"))
    return f"[או״ח {s}.{k}](../../../../{path}#L{line})"


def describe(fs):
    def fmt(v):
        return ("כן" if v else "לא") if type(v) is bool else str(v)
    return " · ".join(f"{k}={fmt(v)}" for k, v in fs.items())


def render(cases, authors, sources, stats):
    views = [v for c in cases.values() for v in c["views"]]
    cross = sum(len(c["parallels"]) for c in cases.values())
    lines = ["# אורח חיים · פירושים חיצוניים לשאלות הפתוחות", "",
             f"כל {len(cases)} השאלות נשארות פתוחות בשיטה שנבדקה ב[מודל הבסיס](../dimensions.md). "
             "הפירושים מוצגים בנפרד. אין כאן תיקון של נוסח הספר או פסיקה.",
             "", f"נבדקו {len(views)} קריאות מתוך {len(sources)} מראי מקום ו־{cross} הפניות בתוך אורח חיים. "
             f"במודל העריכתי ללא קדימות בתר״מ א נותרו {stats['conflict']} התראות באותה שיטה ו־{stats['gap']} פערי כיסוי בתחומים המוצהרים. "
             "השאלות כאן הן מקרים שבהם שורת ספק חלה בלי תשובה מכריעה באותה שיטה.",
             "", "## מה מוסיפים הפירושים", "",
             "| שכבת עיון | מענה לכל התחום | מענה לחלק מהתחום | ללא הכרעה בשאלה המקורית |",
             "|---|---:|---:|---:|"]
    for mode, title in [("direct", "דיון ישיר בלבד"), ("reported", "בתוספת עמדות מובאות"),
                        ("all", "כולל עמדות מובאות והסקות מסומנות")]:
        stats = counts(cases, mode)
        lines.append(f"| {title} | {stats['full']} | {stats['partial']} | {stats['none']} |")
    lines += ["", "כיסוי מלא פירושו שיש תשובה חיצונית לכל קלט בתחום הספק. עמודת המפרשים מציינת מי מכסה את כל התחום לבדו. "
              "אין מסיקים מכך הסכמה בין המפרשים. עצה מעשית, שאלה סמוכה ודיון שנותר בספק אינם ממלאים את החסר.",
              "", "בטבלה ובעמודי העיון המונח ״ישיר״ מתאר עמדה במקור החיצוני המצוטט. "
              "״מובאת״ מציין דעה שנמסרה בחיבור אחר. ״הסקה שלנו״ מסמנת הרחבה פרשנית. "
              "כל ניסוח של תנאי לוגי הוא עבודת קידוד.",
              "", "[הגדרות והוכחות ב־Lean](../../../../ShulchanAruch/External/Studies.lean) · "
              "[קובץ הקלטים](studies.jsonl) · [מהדורות וקישורים](../../../../rules/external/oc/sources.tsv) · "
              "[שיטת הבדיקה](../../../../rules/external/oc/README.md)", "",
              "| סעיף | שאלה | ישיר | עם עמדות מובאות | עם הסקות | מי מכסה את כל התחום לבדו |",
              "|---|---|---|---|---|---|"]
    for (s, k), c in cases.items():
        names = " · ".join(authors[a] for a in c["all"]["single_author"]) or "—"
        lines.append(f"| [{s}.{k}](#oc-{s}-{k}) | {c['question']} | {COVERAGE[c['direct']['coverage']]} "
                     f"| {COVERAGE[c['reported']['coverage']]} | {COVERAGE[c['all']['coverage']]} | {names} |")
    lines += ["", "## עמדות הפוכות באותו קלט", "",
              "בט׳ ד מדובר בהחלת כלל על צירוף מסוים. בקפ״ה ה מובאות דעות שונות במקרה צר. "
              "בש״ג יח מובחנת השיטה המקילה שמביא הלבוש מן ההכרעה המחמירה. "
              "ברס״ג ח ההבדל הוא בשאלת המשך על מנורה אחת בלבד.", ""]
    for (s, k), c in cases.items():
        for pair in c["all"]["oppositions"]:
            x, y = [c["views"][i-1] for i in pair["rows"]]
            lines.append(f"* [{s}.{k}](#oc-{s}-{k}) · {TOPICS[pair['target']]} · "
                         f"{authors[x['authority']]} ({VIA[x['attribution']]}) — {OUTCOMES[x['conclusion']]} · "
                         f"{authors[y['authority']]} ({VIA[y['attribution']]}) — {OUTCOMES[y['conclusion']]}")
    for (s, k), c in cases.items():
        lines += ["", f"## OC-{s}-{k}", "", f"**{c['question']}**", "",
                  f"**במקור** · {oc(s,k)} · `{c['reading']}/{c['issue']}` · {c['context']}", ""]
        for row in c["source_rows"]:
            layer = "הגהה" if row["layer"] == "G" else "גוף"
            lines.append(f"* {layer} · שורה {row['row']} · {row['excerpt']}")
        lines += ["", "**הקבלות פנימיות** · הקשר בין הסעיפים הוא הצעת עיון.", ""]
        for ref in c["parallels"]:
            lines.append(f"* {oc(ref['siman'],ref['seif'])} · {ref['note']}")
        lines += ["", "**פירושים חיצוניים**", ""]
        for j, v in enumerate(c["views"], 1):
            links = " · ".join(f"[{ref}]({sources[ref]['url']})" for ref in v["citations"])
            scope = "כל תחום הספק" if v["conditions"] == "*" else f"`{v['conditions']}`"
            kind = STATES[v["status"]]
            if v["target"] != "question":
                kind += " בשאלה נפרדת — " + TOPICS[v["target"]]
            lines += [f"{j}. **{authors[v['authority']]}** · {VIA[v['attribution']]} · {kind} · "
                      f"{OUTCOMES[v['conclusion']]} · {scope}",
                      f"   {v['note']} {links}"]
        lines += ["", f"**כיסוי השאלה המקורית** · ישיר {COVERAGE[c['direct']['coverage']]} · "
                  f"מורחב {COVERAGE[c['all']['coverage']]}"]
        for pair in c["all"]["oppositions"]:
            a, b = pair["rows"]
            lines += ["", f"קלט משותף לעמדות {a} ו־{b} · {TOPICS[pair['target']]} · {describe(pair['facts'])}"]
        if c["all"]["uncovered"] is not None:
            lines += ["", "קלט לדוגמה שנשאר ללא הכרעה גם בשכבה המורחבת · " + describe(c["all"]["uncovered"])]
    return "\n".join(lines) + "\n"


def sync(path, text, write):
    if write:
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(text.encode())
    elif not path.is_file() or path.read_bytes() != text.encode():
        raise SystemExit(f"Stale {path}. Run make external.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    parser.add_argument("address", nargs="*", type=int)
    args = parser.parse_args()
    cases, authors, sources, stats = build()
    if args.address:
        addr = tuple(args.address)
        if args.write or args.check or addr not in cases:
            parser.error("Use SIMAN SEIF from the open inventory, without flags")
        print(json.dumps(cases[addr], ensure_ascii=False, indent=2))
        return
    sync(TARGET, lean(cases), args.write)
    subprocess.run(["lake", "build", "ShulchanAruch.External.Checks"],
                   cwd=ROOT, check=True, stdout=sys.stderr)
    entries = "".join(json.dumps(c, ensure_ascii=False) + "\n" for c in cases.values())
    sync(OUT / "studies.jsonl", entries, args.write)
    sync(OUT / "README.md", render(cases, authors, sources, stats), args.write)
    print(f"External review: {len(cases)} editorial questions unchanged")
    for layer in MODES:
        print(layer, dict(counts(cases, layer)))


if __name__ == "__main__":
    main()
