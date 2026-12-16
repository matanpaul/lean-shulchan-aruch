import unittest
from dataclasses import replace

from details import Clause
from provenance import compare, inventory, other_layer, screen, totals


class ProvenanceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sections = list(inventory())
        cls.stats = totals(cls.sections)
        cls.by_key = {(s["siman"], s["seif"]): s["rules"] for s in cls.sections}

    def test_every_reading_stays_editorial(self):
        self.assertEqual(len(self.by_key), 4171)
        self.assertEqual({k: v["rows"] for k, v in self.stats.items()},
                         {"selected": 4330, "operational": 17452, "note": 5016})
        for section in self.sections:
            for r in section["rules"]:
                self.assertEqual(r["origin"], "editorial")
                self.assertEqual(r["span"] is None, r["kind"] == "selected")
                self.assertEqual(r.get("tag") is not None, r["kind"] == "operational")

    def test_literal_flags_are_independent(self):
        flags = screen("!א~ב+גובה≥3", "מותר", "א ב ג", "א")
        self.assertIn("negative", flags)
        self.assertIn("numeric", flags)
        self.assertIn("atom_outside_seif", flags)
        self.assertIn("outcome_outside_span", flags)
        self.assertNotIn("atom_outside_seif", screen("א+ב", "ג", "א ב ג", "א"))
        self.assertIn("atom_outside_span", screen("א+ב", "ג", "א ב ג", "א"))
        self.assertEqual(screen("", "דין", "דין", "דין"), [])

    def test_gloss_is_not_a_body_quote(self):
        a = Clause(1, 1, "M", "rule", "לא הפסיק", "יברך", "יברך")
        b = Clause(2, 3, "G", "rule", "", "לא הפסיק", "לא הפסיק")
        self.assertEqual(other_layer(a, [a, b]), {"לא הפסיק": [2]})
        self.assertEqual(other_layer(a, [a, b, replace(b, layer="M")]), {})
        target, = [r for r in self.by_key[25, 5] if r["kind"] == "operational" and r["row"] == 8]
        self.assertEqual(target["other_layer_matches"], {"לא הפסיק": [9]})

    def test_snapshots_are_checked_against_exact_span(self):
        clause = Clause(1, 1, "M", "rule", "", "דין", "דין")
        with self.assertRaisesRegex(ValueError, "source span"):
            compare(dict(first=1, last=1, excerpt="אחר"), clause, None)
        row, = [r for r in self.by_key[4, 12] if r["kind"] == "operational" and r["row"] == 2]
        self.assertEqual(row["reviews"]["expanded"]["new_groups"],
                         ["!שכשך ידיו בשלש מימות מחולפים"])
        self.assertEqual(self.stats["operational"]["reviewed"], 2610)
