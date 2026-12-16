import json
import re
import unittest

from external import (MODES, OUT, REPORT, ROOT, TARGET, asserted, build, check, counts,
                      holds, lean, render)


class ExternalReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cases, cls.authors, cls.sources, cls.baseline = build()

    def test_source_is_not_replaced(self):
        with (REPORT / "dimensions.jsonl").open() as f:
            inventory = {(r["siman"], r["seif"], q["reading"], q["issue"])
                         for r in map(json.loads, f) for q in r["no_answer"]}
        self.assertEqual(inventory, {(*addr, c["reading"], c["issue"])
                                     for addr, c in self.cases.items()})
        self.assertEqual(len(inventory), 17)
        self.assertEqual((self.baseline["conflict"], self.baseline["gap"]), (39, 3))
        root = ROOT / "ShulchanAruch"
        for path in [ROOT / "ShulchanAruch.lean", ROOT / "ActionScan.lean",
                     *(root / "Consistency").glob("*.lean")]:
            self.assertNotIn("import ShulchanAruch.External", path.read_text())
        self.assertTrue(all(c["parallels"] for c in self.cases.values()))
        self.assertEqual(sum(len(c["parallels"]) for c in self.cases.values()), 40)
        for c in self.cases.values():
            self.assertGreaterEqual(len({a["authority"] for a in c["views"]}), 2)

    def test_authors_do_not_vote(self):
        self.assertEqual(counts(self.cases, "direct"), dict(full=2, partial=9, none=6))
        self.assertEqual(counts(self.cases, "reported"), dict(full=4, partial=11, none=2))
        self.assertEqual(counts(self.cases, "all"), dict(full=4, partial=11, none=2))
        self.assertEqual({k: c["all"]["single_author"] for k, c in self.cases.items()
                          if c["all"]["single_author"]},
                         {(4, 13): ["yad_aharon"], (159, 15): ["gra"],
                          (562, 8): ["er"], (632, 4): ["rabbeinu_yerucham"]})
        self.assertEqual({k for k, c in self.cases.items() if c["all"]["coverage"] == "none"},
                         {(83, 3), (404, 1)})

    def test_only_eligible_answers_count(self):
        c = self.cases[632, 4]
        self.assertEqual(c["direct"]["coverage"], "none")
        self.assertTrue(any(v["status"] == "advice" for v in c["views"]))
        for c in self.cases.values():
            for mode in MODES:
                data = c[mode]
                selected = [c["views"][i-1] for i in data["view_order"]]
                for v, fs in zip(selected, data["reachable"]):
                    self.assertTrue(holds(c["triggers"], fs))
                    self.assertFalse(holds(c["exclude"], fs))
                    self.assertTrue(holds(v["terms"], fs))
                if data["uncovered"] is not None:
                    fs = data["uncovered"]
                    self.assertTrue(holds(c["triggers"], fs))
                    self.assertFalse(holds(c["exclude"], fs))
                    self.assertFalse(any(asserted(v) and holds(v["terms"], fs) for v in selected))

    def test_opposition_requires_matching_target_and_facts(self):
        for mode, expected in [("direct", set()), ("reported", {185, 303}), ("all", {9, 185, 303})]:
            self.assertEqual({s for (s, k), c in self.cases.items()
                              for x in c[mode]["oppositions"] if x["target"] == "question"}, expected)
        shared, = self.cases[263, 8]["all"]["oppositions"]
        self.assertEqual(shared["target"], "shared_lamp")
        for c in self.cases.values():
            for x in c["all"]["oppositions"]:
                a, b = [c["views"][i-1] for i in x["rows"]]
                self.assertTrue(holds(a["terms"], x["facts"]) and holds(b["terms"], x["facts"]))
                self.assertNotEqual(a["authority"], b["authority"])
                self.assertNotEqual(a["conclusion"], b["conclusion"])
                self.assertEqual(a["target"], b["target"])

    def test_reject_author_collision(self):
        c = self.cases[632, 4]
        v = next(x for x in c["views"] if asserted(x))
        with self.assertRaisesRegex(ValueError, "Within-author"):
            check(dict(c, views=[v, dict(v, conclusion="no")]))

    def test_all_local_links_and_proofs(self):
        doc = render(self.cases, self.authors, self.sources, self.baseline)
        for link in re.findall(r"\]\(([^)]+)\)", doc):
            if link.startswith("#"):
                self.assertIn("## " + link[1:].replace("oc-", "OC-"), doc)
            elif not link.startswith("https://"):
                self.assertTrue((OUT / link.split("#")[0]).is_file(), link)
        code = lean(self.cases)
        self.assertEqual(code.count("theorem study"), 3 * len(self.cases))
        self.assertEqual(TARGET.read_text(), code)
        self.assertEqual((OUT / "README.md").read_text(), doc)
