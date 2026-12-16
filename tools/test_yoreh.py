"""Check the Yoreh De'ah inventory, independent of the OC numbering."""
import csv
import json
import re
import unittest

from consistency import matches
from corpus import book, plain
from expanded_review import REPORT, YD_SPANS, decisions, review_path, snapshot
from details import NOTES, ROLES, YD, read


class YorehTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.parts = book("yd", False)
        cls.rows = read(cls.parts, YD.src, "yd")

    def test_addresses_and_headings(self):
        self.assertEqual((len(self.parts), len(self.rows)), (403, 3701))
        self.assertEqual([s for s, row in enumerate(self.parts, 1) if not row], [169])
        self.assertIn((168, 27), self.rows)
        self.assertNotIn((169, 1), self.rows)
        self.assertIn((170, 1), self.rows)
        self.assertEqual(list(self.rows)[-1], (403, 10))
        headings = {key for key, rows in self.rows.items() if rows[0].first > 1}
        self.assertEqual(headings, {(s, 1) for s in range(1, 404) if s != 169} | {(297, 41)})
        self.assertIn("בלע המות", self.rows[403, 10][-1].excerpt)
        self.assertIn(self.rows[403, 10][-1].role, NOTES)

    def test_inventory(self):
        with (YD.pages / "inventory.csv").open(encoding="utf-8", newline="") as f:
            items = list(csv.DictReader(f))
        self.assertEqual([(int(x["siman"]), int(x["seif"])) for x in items], list(self.rows))
        for x, ((s, k), rs) in zip(items, self.rows.items()):
            self.assertEqual(int(x["words"]), len(plain(self.parts[s-1][k-1]).split()))
            self.assertEqual(int(x["heading_words"]), rs[0].first - 1)
            self.assertEqual(int(x["distinct_spans"]), len({(r.first, r.last) for r in rs}))
            active = [r for r in rs if r.role not in NOTES]
            if (s, k) == (321, 23):
                self.assertEqual([r.role for r in rs], ["reference"])
                self.assertIn('בסימן שט"ו', rs[0].excerpt)
            else:
                self.assertTrue(active, (s, k))
            self.assertEqual(int(x["guarded"]), sum(bool(r.guards) for r in active))
            self.assertEqual(int(x["local"]), sum(not r.guards for r in active))
            self.assertEqual(int(x["notes"]), len(rs)-len(active))
            self.assertEqual(sum(int(x[role]) for role in ROLES), len(rs))
        self.assertEqual([sum(int(x[col]) for x in items)
                          for col in ("words", "guarded", "local", "notes")],
                         [198819, 11695, 3662, 3492])

        self.assertEqual(sum(int(x["guarded"]) > 0 for x in items), 3535)

    def test_qualifications_and_repeated_spans(self):
        # A qualification following a ruling must not become an independent trigger.
        self.assertEqual([r.guards for r in self.rows[36, 13] if r.layer == "M" and r.role not in NOTES],
                         ["ריאה שיבשה אפילו מקצתה+שתהא נפרכת בצפורן"])
        # An inline definition in the gloss interrupts the condition in the body.
        guard, = [r.guards for r in self.rows[201, 25] if r.outcome == "נפסל"]
        cause = "שינוי מראה מחמת יין או מוהל"
        self.assertEqual(guard, "נפל לתוכו יין~נפל לתוכו מוהל+שינו מראיו מכמות שהיה+" + cause)
        for liquid in ("יין", "מוהל"):
            facts = {"נפל לתוכו " + liquid: True, "שינו מראיו מכמות שהיה": True}
            self.assertIsNone(matches(guard, facts))
            self.assertIs(matches(guard, {**facts, cause: True}), True)
            self.assertIs(matches(guard, {**facts, cause: False}), False)
        self.assertEqual([r.guards for r in self.rows[294, 4] if r.outcome == "רבעי"],
                         ["שנה לחנטה=4+!חנטה לפני טו בשבט", "שנה לחנטה=5+חנטה לפני טו בשבט"])
        left, right = self.rows[294, 4][6:8]
        self.assertEqual((left.first, left.last), (right.first, right.last))

    def test_review_covers_every_alert(self):
        seen, pending, corrections = set(), set(), set()
        for context, count, pairs in [(False, 1111, 2348), (True, 181, 255)]:
            evidence = snapshot(context, code="yd")
            self.assertEqual(len(evidence), count)
            cases = {(*key, *pair) for key, (_, ps) in evidence.items() for pair in ps}
            self.assertEqual(len(cases), pairs)
            self.assertTrue(seen.isdisjoint(cases))
            seen.update(cases)
            notes = decisions(evidence, review_path("yd", context).with_suffix(".tsv"))
            pending.update((*key, *p) for key, (_, _, ps) in notes.items() for p in ps)
            for (s, k), (arms, _) in evidence.items():
                words = plain(self.parts[s-1][k-1]).split()
                for j, arm in arms.items():
                    start, end = arm["first"], arm["last"]
                    self.assertEqual(arm["excerpt"], " ".join(words[start-1:end]))
                    c = self.rows[s, k][j-1]
                    if (c.first, c.last) != (start, end):
                        self.assertEqual(abs(c.first-start) + abs(c.last-end), 1)
                        corrections.add((s, k, j))
        self.assertEqual(corrections, YD_SPANS.keys())
        with (REPORT.parent / "yd/scan.jsonl").open(encoding="utf-8") as f:
            live = {(x["siman"], x["seif"], *v["rows"]) for x in map(json.loads, f)
                    for v in x["findings"] if v["kind"] in {"conflict", "context_conflict"}}
        self.assertEqual(live, pending)

    def test_each_table_link(self):
        total = 0
        for page in YD.pages.glob("From*.md"):
            path = YD.out / "Details" / page.with_suffix(".lean").name
            code = path.read_text(encoding="utf-8").splitlines()
            links = re.findall(r"^\| \[\d+\.\d+\]\(([^)]+\.lean)#L(\d+)\)",
                               page.read_text(encoding="utf-8"), re.M)
            self.assertEqual([int(n) for _, n in links],
                             [i for i, line in enumerate(code, 1) if line.startswith("  ⟨")])
            self.assertEqual({(page.parent / target).resolve() for target, _ in links}, {path})
            total += len(links)
        self.assertEqual(total, 18849)
