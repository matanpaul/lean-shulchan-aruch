"""Recheck second-round YD scope, attributions, and witnesses."""
import shutil
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from competition import holds, matches
from yoreh_refinements import DATA, category, prior, remaining, render, run, sources


class YorehRefinementTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.before = prior.run()[0]
        cls.results, cls.code, cls.authors, cls.refs = run()

    def test_addresses_and_citations(self):
        self.assertEqual(self.results.keys(), remaining(self.before).keys())
        self.assertEqual(len(self.results), 17)
        self.assertEqual(len(self.refs), 70)
        self.assertEqual(len({ref for d in self.results.values() for ref in d["responsa"]}), 15)
        self.assertTrue(all(d["responsa"] for d in self.results.values()))
        self.assertEqual(sum(len(d["readings"]) for d in self.results.values()), 60)
        self.assertEqual(sum(k[:2] == (246, 14) for k in self.results), 9)
        self.assertEqual(Counter(category(r) for k, r in self.results.items() if len(k) == 4),
                         dict(whole=2, probe=9, scope=2, open=2))
        doc = render(self.results, self.authors, self.refs)
        for v in self.refs.values():
            self.assertIn(v["url"], doc)
        for key, r in self.results.items():
            self.assertEqual(doc.count("## " + prior.heading(key) + "\n"), 1)
            self.assertGreaterEqual(len(r["readings"]), 2)
            base = "yd_" + "_".join(map(str, key))
            self.assertIn(base + "_original", self.code)
            for v in r["readings"]:
                self.assertEqual(self.code.count("audit d deep_" + base + "_" + v["author"] + ")"), 2)

    def test_models_and_remaining_inputs(self):
        for key, row in self.results.items():
            for layer in ("original", "scoped"):
                panel = row[layer]
                self.assertGreater(panel["inputs"], 0)
                for reading in row["readings"]:
                    for flag, facts in panel["witnesses"][reading["author"]].items():
                        self.assertTrue(all(matches(g, facts) is True for g in row["need"]))
                        self.assertTrue(all(matches(g, facts) is False for g in row["avoid"]))
                        if layer == "scoped":
                            self.assertIs(matches(row["condition"], facts), True)
                        if len(key) == 2:
                            for earlier in self.before[key]["readings"]:
                                for g in earlier["left"] + earlier["right"]:
                                    self.assertIs(matches(g, facts), False)
                        left, right = (holds(reading[x], facts) for x in ("left", "right"))
                        other = holds(row["other"], facts)
                        self.assertTrue(dict(both=left and right, neither=not left and not right,
                                             gap=not (left or right or other),
                                             leftOnly=left and not (right or other),
                                             rightOnly=right and not (left or other),
                                             withOther=other and (left or right))[flag])

    def test_limitations(self):
        for k in [(37, 3), (98, 2)]:
            self.assertFalse(self.results[k]["original"]["clean"])
            row = self.results[k]
            fs = row["unanswered"]
            self.assertTrue(self.before[k]["witness"].items() <= fs.items())
            self.assertTrue(all(matches(g, fs) is False for g in row["avoid"]))
            for reading in row["readings"]:
                self.assertFalse(holds(reading["left"] + reading["right"], fs))
        self.assertTrue(self.results[37, 3]["scoped"]["opposed"])
        self.assertFalse(self.results[98, 2]["scoped"]["opposed"])
        self.assertEqual(category(self.results[246, 22, 1, 5]), "scope")
        self.assertIn("both", self.results[201, 72, 1, 4]["scoped"]["witnesses"]["noda_biyehuda"])
        self.assertIn("rightOnly", self.results[267, 80, 10, 11]["scoped"]["witnesses"]["rosh"])
        self.assertTrue(self.results[367, 4, 3, 8]["scoped"]["opposed"])
        self.assertIn("gap", self.results[246, 14, 1, 3]["scoped"]["witnesses"]["chashukei_chemed"])

    def test_reject_missing_sources_and_extra_targets(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp) / "cases"
            shutil.copytree(DATA, folder)
            targets = remaining(self.before)
            with self.assertRaises(ValueError):
                sources(self.before, folder)
            for name in ("comparison-sources", "topics", "gaps", "responsa"):
                path = folder / (name + ".tsv")
                old = path.read_text(encoding="utf8")
                path.write_text("\n".join(old.splitlines()[:-1]) + "\n", encoding="utf8")
                with self.assertRaises(ValueError):
                    sources(targets, folder)
                path.write_text(old, encoding="utf8")
