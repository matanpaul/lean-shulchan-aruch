"""Regression checks for the Yoreh De'ah comparisons and their source ledger."""
import shutil
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from consistency import matches
from yoreh_commentary import CONTEXT, DATA, inventory, read_cases, render, run


class CommentaryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.results, cls.code, cls.authors, cls.refs = run()

    def test_every_finding(self):
        self.assertEqual(inventory().keys(), self.results.keys())
        self.assertEqual(Counter(r["kind"] for r in self.results.values()),
                         dict(conflict=26, context_conflict=1, gap=2))
        self.assertEqual(sum(len(d["readings"]) for d in self.results.values()), 72)
        self.assertEqual(len(self.refs), 67)
        report = render(self.results, self.authors, self.refs)
        for key, d in self.results.items():
            self.assertIn("## YD-" + "-".join(map(str, key)) + "\n", report)
            self.assertGreaterEqual(len(d["readings"]), 2)
            for item in d["readings"]:
                name = "yd_" + "_".join(map(str, key)) + "_" + item["author"]
                self.assertIn("audit d " + name + ")", self.code)
                for ref in item["refs"]:
                    self.assertIn(self.refs[ref]["url"], report)
            for layer in ["original"] + (["scoped"] if "scoped" in d else []):
                trial = d[layer]
                self.assertGreater(trial["inputs"], 0)
                need = d["need"] + ([d["scope"]] if layer == "scoped" else [])
                for cases in trial["witnesses"].values():
                    for facts in cases.values():
                        self.assertTrue(all(matches(g, facts) is True for g in need))
                        self.assertTrue(all(matches(g, facts) is False for g in d["avoid"]))

    def test_partial_gap_coverage(self):
        air, mixture = self.results[37, 3], self.results[98, 2]
        for d in (air, mixture):
            self.assertFalse(d["original"]["clean"])
            self.assertEqual(len(d["scoped"]["clean"]), 2)
            self.assertLess(d["scoped"]["inputs"], d["original"]["inputs"])
        self.assertTrue(air["scoped"]["opposed"])
        self.assertIn("leftOnly", air["scoped"]["witnesses"]["shakh"])
        self.assertIn("rightOnly", air["scoped"]["witnesses"]["pri_chadash_via_kaf"])
        self.assertFalse(mixture["scoped"]["opposed"])
        self.assertTrue(all(r["basis"] == "inference" for r in mixture["readings"]))
        self.assertTrue(all(set(w) == {"rightOnly"} for w in mixture["scoped"]["witnesses"].values()))

    def test_scope_and_intersections(self):
        ctx = self.results[CONTEXT]
        self.assertEqual(ctx["need"][1], "")
        self.assertEqual(ctx["need"][2], "היו עולים בעליה~או יורדים בירידה")
        self.assertIn("both", ctx["original"]["witnesses"]["gra"])
        self.assertEqual(sum(k[:2] == (246, 14) for k in self.results), 9)
        self.assertIn("withOther", self.results[246, 14, 1, 5]["original"]["witnesses"]["shakh"])
        self.assertTrue(self.results[218, 1, 3, 5]["original"]["opposed"])
        self.assertFalse(self.results[227, 1, 5, 6]["original"]["clean"])
        self.assertIn("ahs", self.results[354, 1, 5, 6]["scoped"]["clean"])

    def test_missing_case_or_source_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder) / "yd"
            shutil.copytree(DATA, root)
            for name in ("competition", "gaps", "comparison-sources"):
                path = root / (name + ".tsv")
                original = path.read_text(encoding="utf8")
                path.write_text("\n".join(original.splitlines()[:-1]) + "\n", encoding="utf8")
                with self.assertRaises(ValueError):
                    read_cases(inventory(), root)
                path.write_text(original, encoding="utf8")
