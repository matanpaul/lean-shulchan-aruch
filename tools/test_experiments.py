"""Ensure the OC experiments cover source pairs by identity, not just by count."""
import csv
import json
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from commentary import DATA, index, notes
from expanded_review import REPORT, REVIEW, decisions, reports, snapshot
from experiments import read_experiments


class ExperimentsTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with (REPORT / "scan.jsonl").open(encoding="utf-8") as f:
            cls.scan = list(map(json.loads, f))
        cls.notes = notes(index())
        cls.cases = read_experiments(cls.scan, cls.notes)

    def test_context_inventory(self):
        old = snapshot(context=True)
        self.assertEqual((len(old), sum(len(pairs) for _, pairs in old.values())), (146, 190))
        self.assertTrue(all(not arms[a]["guards"] or not arms[b]["guards"]
                            for arms, pairs in old.values() for a, b in pairs))
        data = reports(context=True)["context-pairs.tsv"]
        results = list(csv.DictReader(data.splitlines(), delimiter="\t"))
        self.assertEqual(Counter(r["status"] for r in results),
                         dict(guards=168, issue=13, reading=2, open=7))
        self.assertFalse(any(f["kind"] == "context_conflict"
                             for x in self.scan for f in x["findings"]))

    def test_two_cohorts(self):
        context = decisions(snapshot(context=True), REVIEW / "context.tsv")
        new = {(*key, *pair) for key, (_, _, pairs) in context.items() for pair in pairs}
        all_pairs = {(*key, *pair) for key, case in self.cases.items() for pair in case.pairs}
        remaining = {(*key, *pair) for key, case in self.cases.items() for pair in case.remaining}
        self.assertEqual((len(self.cases), len(new), len(all_pairs - new)), (36, 7, 36))
        self.assertEqual((len(remaining & new), len(remaining - new)), (4, 23))
        self.assertEqual(self.cases[161, 2].remaining, [(3, 6), (1, 6)])
        self.assertEqual(self.cases[301, 13].remaining, [])
        self.assertEqual(self.cases[90, 12].remaining, [(1, 3)])

    def test_incomplete_or_unsupported_experiments(self):
        lines = (DATA / "experiments.tsv").read_text(encoding="utf-8").splitlines()
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "experiment.tsv"
            for bad in [lines[:-1], lines + lines[1:2],
                        [x.replace("Magen Avraham 15:11", "Magen Avraham 999:1") for x in lines],
                        [x.replace("2-4\t-\treading", "1-4\t-\treading") for x in lines],
                        [x.replace("4:!נקרע", "999:!נקרע") for x in lines]]:
                path.write_text("\n".join(bad), encoding="utf-8")
                with self.assertRaises(ValueError):
                    read_experiments(self.scan, self.notes, path)
