"""Regression tests for the two additional books, also on single-book branches."""
import unittest
from collections import Counter

from book_review import (PAIR, ROOT, SOURCE, STUDY, SUPPORTED, baseline, bind,
                         books, clean, sha, source_index, table, verify_sources, witnesses)


class PairReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = {}
        for b in SUPPORTED.keys() & books().keys():
            root = ROOT / "rules/commentary" / b
            pairs = list(table(ROOT / "rules/review" / b / "pairs.tsv", PAIR))
            studies = list(table(root / "studies.tsv", STUDY))
            index = source_index(table(root / "sources.tsv", SOURCE))
            cls.data[b] = baseline(b), pairs, studies, index

    def test_inventory(self):
        self.assertTrue(self.data)
        for b, args in self.data.items():
            rows = bind(*args)
            count = Counter(row["kind"] for row in rows.values())
            context, alerts = {"eh": (160, 3), "cm": (363, 1)}[b]
            self.assertEqual(count, dict(context_conflict=context, conflict=alerts))
            self.assertEqual(witnesses(b, rows).count("example : both "), len(rows))
            for key, row in rows.items():
                if row["kind"] == "conflict":
                    ids = [sid for v in [row, *row["studies"].values()] for sid in v["sources"].split()]
                    self.assertIn("Responsa", {args[-1][sid]["category"] for sid in ids})
                    self.assertGreaterEqual(len({args[-1][sid]["ref"] for sid in ids}), 3)

    def test_missing_repeated_stale_or_reversed(self):
        for baseline_rows, pairs, cases, sources in self.data.values():
            for edited in (pairs[:-1], pairs + [pairs[0]],
                           [dict(pairs[0], anchor_a="stale"), *pairs[1:]],
                           [dict(pairs[0], result_a=pairs[0]["result_b"]), *pairs[1:]],
                           [dict(pairs[0], sources="missing"), *pairs[1:]]):
                with self.assertRaises(ValueError):
                    bind(baseline_rows, edited, cases, sources)
            with self.assertRaises(ValueError):
                bind(baseline_rows, pairs, [], sources)

    def test_source_identity(self):
        for _, _, _, sources in self.data.values():
            row = next(iter(sources.values()))
            for field in ("ref", "edition", "license", "quote", "sha256"):
                with self.assertRaises(ValueError):
                    source_index([{**row, field: "unrelated"}])

    def test_passage_and_edition(self):
        text = "<b>תחילת</b>  משפט וסוף דבר"
        data = dict(ref="test", heVersionTitle="edition", heLicense="Public Domain", he=text)
        row = dict(lookup="example", ref="test", edition="edition", license="Public Domain",
                   sha256=sha(clean(text)), quote="תחילת משפט וסוף")
        verify_sources({"sample": row}, lambda _: [data])
        for change in (dict(heVersionTitle="other"), dict(he=text + " דבר")):
            with self.assertRaises(ValueError):
                verify_sources({"sample": row}, lambda _: [{**data, **change}])
        with self.assertRaises(ValueError):
            verify_sources({"sample": dict(row, quote="משפט אחר")}, lambda _: [data])
