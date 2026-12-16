"""Regression boundaries for OC review evidence and optional commentary."""
import csv
import json
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from commentary import DATA, index, notes
from consistency import matches
from expanded_review import REPORT, REVIEW, decisions, reports, snapshot
from profiles import load
from review import baseline


class ExpandedReviewTests(unittest.TestCase):
    def test_material_scope_preserves_partial_inputs(self):
        _, rows, profiles = load()["oc"]
        wet = {"תבן": True, "לח": True}
        guard = rows[257, 3][2].guards
        self.assertIs(matches(guard, wet), True)
        self.assertIsNone(matches(guard, {"תבן": True}))
        constraint, = profiles[257, 3].avoid
        self.assertIsNone(matches(constraint[0], wet))
        self.assertIs(matches(constraint[0], {**wet, "כסות": True}), True)

    def test_pair_registry(self):
        evidence = snapshot()
        self.assertEqual((len(evidence), sum(len(cases) for _, cases in evidence.values())), (731, 1348))
        current = reports()
        rows = list(csv.DictReader(current["pairs.tsv"].splitlines(), delimiter="\t"))
        self.assertEqual(Counter(r["status"] for r in rows),
                         dict(guards=1232, issue=73, reading=8, answer=4, open=31))
        expected = {(*key, *p) for key, (_, _, ps) in decisions(evidence).items() for p in ps}
        with (REPORT / "scan.jsonl").open(encoding="utf-8") as f:
            live = {(x["siman"], x["seif"], *v["rows"]) for x in map(json.loads, f)
                    for v in x["findings"] if v["kind"] == "conflict"}
        self.assertEqual(len(expected), 31)
        context = decisions(snapshot(context=True), REVIEW / "context.tsv")
        promoted = {(*key, *p) for key, (_, _, ps) in context.items() for p in ps}
        self.assertEqual(live - baseline().keys(), expected | promoted)
        self.assertEqual(len(live), 43)

    def test_reject_unaccounted_evidence(self):
        lines = (REVIEW / "expanded.tsv").read_text(encoding="utf-8").splitlines()
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "notes.tsv"
            for content in (lines[:-1], lines + lines[1:2], lines[:1] + [lines[1][:-1] + "999-1000"] + lines[2:]):
                path.write_text("\n".join(content), encoding="utf-8")
                with self.assertRaises(ValueError):
                    decisions(snapshot(), path)

    def test_attribution_and_cross_reference(self):
        links = index()
        refs = notes(links)
        self.assertEqual(len(links), 4171)
        self.assertEqual((len(refs), sum(map(len, refs.values()))), (40, 97))
        self.assertEqual(refs[345, 11]["Mishnah Berurah 345:42"][0], "direct")
        self.assertEqual(refs[298, 8]["Magen Avraham 624:7"][0], "cross")
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "notes.tsv"
            text = (DATA / "notes.tsv").read_text(encoding="utf-8")
            path.write_text(text.replace("Magen Avraham 624:7\tcross", "Magen Avraham 624:7\tdirect"),
                            encoding="utf-8")
            with self.assertRaises(ValueError):
                notes(links, path)
