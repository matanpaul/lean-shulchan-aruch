"""The original review addresses must stay linked to live clauses and findings."""
import tempfile
import unittest
from pathlib import Path

from review import REVIEW, baseline, judgments, replay
from profiles import load


class ReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cases = baseline()
        cls.notes = judgments(REVIEW / "oc.tsv", cls.cases)
        _, cls.rows, cls.profiles = load()["oc"]

    def test_original_inventory(self):
        self.assertEqual(len(self.cases), 141)
        self.assertEqual(len({key[:2] for key in self.cases}), 102)
        self.assertEqual({key for key, (kind, _) in self.notes.items() if kind == "unresolved"},
                         {(264, 2, 1, 4), (264, 2, 3, 4), (298, 11, 2, 5),
                          (301, 31, 1, 2), (316, 2, 1, 2)})

    def test_missing_or_duplicate_review(self):
        lines = (REVIEW / "oc.tsv").read_text(encoding="utf-8").splitlines()
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "notes.tsv"
            for edited in [lines[:-1], lines + [lines[-1]]]:
                path.write_text("\n".join(edited), encoding="utf-8")
                with self.assertRaises(ValueError):
                    judgments(path, self.cases)

    def test_cannot_hide_alert_by_changing_reading(self):
        key = 325, 11, 6, 12
        tags = self.profiles[key[:2]].tags.copy()
        tags[6] = ("other", *tags[6][1:])
        with self.assertRaisesRegex(ValueError, "Changed evidence"):
            replay(key, self.cases[key], "encoding", self.rows[key[:2]], tags, set())

    def test_reintroduced_alert_fails(self):
        key = 325, 11, 6, 12
        with self.assertRaisesRegex(ValueError, "disagree"):
            replay(key, self.cases[key], "encoding", self.rows[key[:2]],
                   self.profiles[key[:2]].tags, {key})
