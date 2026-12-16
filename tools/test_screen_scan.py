import json
import unittest
from dataclasses import replace

from details import parse_seif
from profiles import load
from review import REPORT
from screen_scan import HOLDS, QUARANTINE, conflicts, controlled, eligible, literal, quarantine, questions, select


class ScreenScanTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        _, cls.rows, cls.profiles = load()["oc"]
        cls.keep, cls.tsv = select(cls.rows)
        cls.base = conflicts(map(json.loads, (REPORT / "scan.jsonl").read_text().splitlines()))

    def test_literal_has_no_operators_or_editorial_rewording(self):
        c, = parse_seif("א ב", ["M.rule א>ב|א ב"])
        self.assertTrue(literal(c, "regular"))
        self.assertFalse(literal(c, "mixed"))
        self.assertFalse(literal(replace(c, layer="G"), "regular"))
        self.assertFalse(literal(replace(c, role="reason"), "regular"))
        self.assertFalse(literal(replace(c, outcome="ג"), "regular"))
        for g in ("", "!א", "א+ג", "א~ג", "א≥1", "א=1", "א≤1", "א<1"):
            self.assertFalse(literal(replace(c, guards=g, excerpt=g + " ב"), "regular"))

    def test_screened_inventory_and_exclusions(self):
        self.assertEqual(len(self.tsv.splitlines()) - 1, 17452)
        reviewed, exact = self.keep["reviewed"], self.keep["literal"]
        self.assertLess(exact, reviewed)
        self.assertEqual((len(reviewed), len(exact)), (16908, 1140))
        self.assertNotIn((38, 1, 1), reviewed)
        self.assertNotIn((25, 5, 8), reviewed)
        self.assertNotIn((355, 4, 2), reviewed)
        self.assertTrue(any(self.rows[s, k][j-1].layer == "G" for s, k, j in reviewed))

    def test_quarantine_matches_reviewed_exclusions(self):
        reviewed = self.keep["reviewed"]
        self.assertEqual(set(HOLDS), {(1, 5, 3), (325, 11, 1)})
        self.assertTrue(reviewed.isdisjoint(HOLDS))
        generated = quarantine(self.rows, reviewed)
        self.assertEqual(QUARANTINE.read_text(), generated)
        self.assertIn("  | 1, 5 => [3]\n", generated)
        self.assertIn("  | 325, 11 => [1]\n", generated)

    def test_quarantine_preserves_domains_and_marks_untestable_pairs(self):
        before, after = [list(map(json.loads, (REPORT / name).read_text().splitlines()))
                         for name in ("dimensions.jsonl", "screen-dimensions.jsonl")]
        controlled(before, after, self.keep["reviewed"])
        self.assertEqual(len(after), 4171)
        self.assertTrue(all(r["origin"] == "editorial:screened" for r in after))
        self.assertEqual(conflicts(before) - conflicts(after),
                         {(298, 6, 1, 3), (310, 8, 9, 15), (357, 1, 3, 16)})
        with self.assertRaisesRegex(ValueError, "coverage"):
            controlled(before, [dict(after[0], questions=1), *after[1:]], self.keep["reviewed"])

    def test_missing_arms_are_not_resolutions(self):
        self.assertEqual(len(self.base), 43)
        domains = list(questions(self.rows, self.profiles))
        self.assertEqual(len(domains), 17)
        for band, expected_pairs, intact in [("reviewed", 40, 16), ("literal", 1, 0)]:
            keep = self.keep[band]
            self.assertEqual(sum(eligible(pair, keep) for pair in self.base), expected_pairs)
            self.assertEqual(sum(all((*key, j) in keep for j in arms)
                                 for key, _, _, arms in domains), intact)
