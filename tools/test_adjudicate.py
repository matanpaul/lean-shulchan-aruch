import json
import unittest
from collections import Counter

from adjudicate import (LEDGER, REPORT, TARGET, apply, conflicts, lean, load_review,
                        read, summary)


class ReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows, cls.ps, cls.ds = load_review()
        cls.updated, cls.final = apply(cls.rows, cls.ps, cls.ds)
        cls.held = {a for a, d in cls.ds.items() if d.group == "held"}

    def test_complete_anchored_review(self):
        self.assertEqual(len(self.held), 544)
        self.assertEqual(len(self.ds) - len(self.held), 14)
        self.assertEqual(Counter(self.ds[a].status for a in self.held),
                         dict(correct=163, retain=161, contextual=205, uncertain=15))
        self.assertEqual(lean(self.ds), TARGET.read_text())
        self.assertEqual(len({d.reason for d in self.ds.values()}), len(self.ds))

    def test_reject_missing_duplicate_stale_or_silent_edits(self):
        lines = LEDGER.read_text().splitlines()
        for bad in [lines[:-1], lines + [lines[1]],
                    [lines[0], lines[1].replace("69f0cfe12dc80936", "stale"), *lines[2:]],
                    [lines[0], lines[1].replace("correct", "retain"), *lines[2:]]]:
            with self.assertRaises(ValueError):
                read(self.rows, self.ps, self.held, "\n".join(bad))

    def test_layers_exceptions_and_attribution(self):
        self.assertEqual(self.rows[1, 5][2].guards, "!בציבור")
        self.assertEqual(self.updated[1, 5][2].guards, "")
        self.assertIn("שעומד בפניה", self.updated[325, 11][0].guards)
        for s, k, j in [(529, 1, 5), (614, 4, 4), (500, 1, 8), (287, 1, 5)]:
            self.assertEqual(self.updated[s, k][j-1].layer, "G")
            self.assertTrue(self.final[s, k].tags[j][0].startswith("gloss"))
        for s, k, j in [(600, 2, 1), (3, 7, 2), (310, 8, 9)]:
            self.assertNotIn(j, self.final[s, k].tags)
            self.assertEqual(self.updated[s, k][j-1].role, "reference")

    def test_unchanged_spans_and_domains(self):
        for key, cs in self.rows.items():
            self.assertEqual([(c.first, c.last, c.excerpt) for c in cs],
                             [(c.first, c.last, c.excerpt) for c in self.updated[key]])
        for key, p in self.ps.items():
            self.assertEqual((p.avoid, p.questions), (self.final[key].avoid, self.final[key].questions))
            for j in p.tags:
                if (*key, j) not in self.ds:
                    self.assertEqual(self.updated[key][j-1], self.rows[key][j-1])
                    self.assertEqual(self.final[key].tags[j], p.tags[j])

    def test_controlled_comparison(self):
        def items(file):
            return list(map(json.loads, (REPORT / file).read_text().splitlines()))
        old, current = items("dimensions.jsonl"), items("adjudicated.jsonl")
        self.assertTrue(all(r["origin"] == "editorial:adjudicated" for r in current))
        t = summary(current)
        self.assertEqual((len(current), t["operational"], t["tagged"]), (4171, 17232, 17232))
        self.assertEqual((t["conflict"], t["gap"], t["no_answer"], t["unreachable"]), (44, 3, 17, 0))
        self.assertEqual(conflicts(old) - conflicts(current), {(310, 8, 9, 15)})
        self.assertEqual(conflicts(current) - conflicts(old), {
            (253, 1, 3, 9), (425, 1, 12, 15), (515, 4, 4, 5), (610, 1, 1, 2)})
