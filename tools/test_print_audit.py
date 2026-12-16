import unittest
from collections import Counter

from details import NOTES, parse_seif
from print_audit import inspect_seif, inventory, kind, normalize


class PrintAuditTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = {(r["siman"], r["seif"], r["row"]): r for r in inventory()}
        cls.active = {key: r for key, r in cls.rows.items() if r["role"] not in NOTES}

    def test_full_edition(self):
        self.assertEqual(len(self.rows), 22468)
        self.assertEqual(len(self.active), 17452)
        self.assertEqual(len({k[:2] for k in self.rows}), 4171)
        self.assertEqual(Counter((r["layer"], r["print"]) for r in self.active.values()), {
            ("M", "regular"): 12782, ("M", "mixed"): 211,
            ("G", "small"): 4443, ("G", "mixed"): 15, ("G", "regular"): 1})

    def test_body_effect_in_small_print(self):
        self.assertEqual({k for k, r in self.active.items() if "small_outcome_here" in r["flags"]},
                         {(500, 1, 8), (526, 1, 1), (559, 2, 1), (600, 2, 1), (614, 4, 4)})
        self.assertIn("inline_gloss", self.rows[38, 1, 1]["flags"])
        self.assertEqual(self.rows[3, 7, 2]["print"], "mixed")
        self.assertEqual(self.rows[90, 8, 1]["small_only_terms"], "רוכב")
        self.assertIn("small_guard_only", self.rows[167, 1, 14]["flags"])

    def test_regular_print_can_be_gloss(self):
        r = self.rows[355, 4, 2]
        self.assertEqual((r["layer"], r["print"], r["review"]), ("G", "regular", 1))

    def test_markup_inside_word_and_br(self):
        text, flags = normalize("  א<small>ב</small><br> ג&nbsp;ד ")
        self.assertEqual(text, "אב ג ד")
        self.assertEqual(kind(text, flags), "mixed")
        self.assertEqual(kind("ד:", [False, True]), "regular")
        for bad in ("<small>א", "א</small>"):
            with self.assertRaises(ValueError):
                normalize(bad)

    def test_multiple_readings_and_offset_integrity(self):
        raw = "א <small>ב</small>"
        clauses = parse_seif(raw, ["M.rule א>ב|א ב", "M.opinion ב>א|"])
        x, y = list(inspect_seif(raw, (1, 1), clauses))
        self.assertIn("small_outcome_only", x["flags"])
        self.assertIn("small_guard_only", y["flags"])
        self.assertNotEqual(x["anchor"], y["anchor"])
        with self.assertRaises(ValueError):
            list(inspect_seif("א ג", (1, 1), clauses))
