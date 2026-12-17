"""Regression tests for the two additional books, also on single-book branches."""
import unittest
from collections import Counter

from book_review import (KEY, PAIR, ROOT, SOURCE, STUDY, SUPPORTED, baseline, bind,
                         SCAN, books, clean, followup, print_audit, sha, source_index, table, text_passages,
                         verify_sources, witnesses)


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

    def test_v3_segment_replay(self):
        data = dict(ref="Collection 2:7", sections=["2", "7"], toSections=["2", "7"],
                    sectionNames=["Volume", "Responsum", "Paragraph"], categories=["Responsa"],
                    versions=[dict(language="he", versionTitle="Edition", license="Public Domain",
                                   text=["one", "two"])])
        whole, first, second = text_passages(data)
        self.assertEqual((whole["ref"], first["ref"], second["ref"]),
                         ("Collection 2:7", "Collection 2:7:1", "Collection 2:7:2"))
        self.assertEqual(second["he"], "two")
        with self.assertRaises(ValueError):
            list(text_passages(dict(data, toSections=["2", "8"])))

    @unittest.skipUnless("eh" in books(), "Even HaEzer is absent on this branch")
    def test_even_haezer_followup(self):
        args = self.data["eh"]
        rows, sources = bind(*args), args[3]
        topics = list(table(ROOT / "rules/commentary/eh/followup.tsv",
                            KEY + " title analysis remaining sequence"))
        expected = {(50, 1, 1, 4): {"burden", "amount", "objection"},
                    (118, 19, 14, 15): {"case", "reading", "scope"},
                    (164, 6, 1, 6): {"maggid", "rivash", "meir", "report"}}
        self.assertEqual({key for key, row in rows.items() if row["reason"] == "open"},
                         expected.keys())
        for topic in topics:
            key = tuple(int(topic[k]) for k in KEY.split())
            names = topic["sequence"].split()
            self.assertLessEqual(expected[key], set(names))
            refs = [sources[sid] for name in names
                    for sid in rows[key]["studies"][name]["sources"].split()]
            for category in ("Responsa", "Commentary"):
                self.assertGreaterEqual(len({v["ref"] for v in refs if v["category"] == category}), 2)
        followup(rows, sources, topics)
        scans = list(table(ROOT / "rules/commentary/eh/facsimiles.tsv", SCAN))
        report = print_audit(rows, topics, scans)
        for phrase in ("לא חיישינן לעגמת נפש", "חיישינן לעגמת נפש דאב", "בודאי לא מהני",
                       "בנשואה קידושין נמי הדרי"):
            self.assertIn(phrase, report)
        for invalid in (scans + scans[:1], [s for s in scans if s["siman"] != "50"],
                        [dict(scans[0], a="99"), *scans[1:]]):
            with self.assertRaises(ValueError):
                print_audit(rows, topics, invalid)
        with self.assertRaises(ValueError):
            followup(rows, sources, topics[1:])
        with self.assertRaises(ValueError):
            followup(rows, sources, [dict(topics[0], sequence="unlinked"), *topics[1:]])
