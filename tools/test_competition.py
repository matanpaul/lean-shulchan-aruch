import unittest

from competition import Reading, analyze, counts, formula, inventory, matches, run


def reading(left, right):
    return Reading("demo", [], "scope", formula(left), formula(right), "")


class CompetitionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.results, cls.code, *_ = run()

    def test_live_inventory_and_proofs(self):
        self.assertEqual(set(inventory()), self.results.keys())
        self.assertEqual(len(self.results), 27)
        self.assertEqual(len({k[:2] for k in self.results}), 23)
        self.assertEqual(counts(self.results, "original")["readings"], 59)
        self.assertEqual(counts(self.results, "original")["direct"], 6)
        self.assertEqual(counts(self.results, "retained")["direct"], 7)
        for (s, k, a, b), case in self.results.items():
            self.assertGreaterEqual(len({t["author"] for t in case["readings"]}), 2)
            for layer in ("original", "retained"):
                self.assertIn(f"p{s:03}_{k}_{a}_{b}_{layer}.map", self.code)
                self.assertGreater(case[layer]["inputs"], 0)

    def test_comparison_requires_opposite_unique_results_on_one_input(self):
        split = reading("p", "!p")
        panel = {"a": split, "same": split, "reverse": reading("!p", "p"),
                 "open": reading("*", "*"), "empty": reading("-", "-")}
        d = analyze([], [], [], panel)
        self.assertEqual([m["authors"] for m in d["opposed"]],
                         [["a", "reverse"], ["same", "reverse"]])
        self.assertEqual(d["clean"], ["a", "same", "reverse"])
        self.assertIn("both", d["witnesses"]["open"])
        self.assertIn("gap", d["witnesses"]["empty"])
        self.assertFalse(analyze([], [], [""], panel)["opposed"])

    def test_no_vacuous_proof_or_empty_alternative(self):
        with self.assertRaisesRegex(ValueError, "Empty"):
            analyze(["p"], ["p"], [], {"a": reading("*", "-")})
        for bad in ("", "x;", "x++y", "*;x", "x~x"):
            with self.assertRaises(ValueError):
                formula(bad)

    def test_third_answer_can_fill_or_overlap(self):
        d = analyze([], [], ["!p"], {"a": reading("p", "-"), "b": reading("*", "-")})
        self.assertIn("neither", d["witnesses"]["a"])
        self.assertNotIn("gap", d["witnesses"]["a"])
        self.assertIn("withOther", d["witnesses"]["b"])
        self.assertEqual(d["clean"], ["a"])
        triple = self.results[640, 1, 1, 2]["joint"]["witnesses"]
        self.assertEqual(set(triple["sah"]), {"leftOnly", "rightOnly"})
        self.assertIn("withOther", triple["kaf"])

    def test_documented_disputes_are_not_counted_twice(self):
        for domain, expected in [("original", {161, 276}), ("retained", {276})]:
            rows = [r for r in self.results.values() if r[domain]["confirmed"]]
            self.assertEqual({r["siman"] for r in rows}, expected)
            self.assertEqual(len(rows), len(expected) * 2)
            for r in rows:
                self.assertTrue(matches(r["dispute"]["facts"], r[domain]["confirmed"]))
        example = self.results[298, 11, 2, 5]
        self.assertTrue(example["original"]["opposed"])
        self.assertIsNone(example["dispute"])

    def test_actual_gaps_and_retained_sensitivity(self):
        for layer, expected in [("original", {301, 326, 500, 537, 570}), ("retained", {326, 570})]:
            self.assertEqual({k[0] for k, d in self.results.items()
                              if any("gap" in w for w in d[layer]["witnesses"].values())}, expected)
            self.assertEqual(counts(self.results, layer)["clean"], 17)
            for d in self.results.values():
                for w in d[layer]["witnesses"].values():
                    for fs in w.values():
                        self.assertTrue(all(matches(g, fs) for g in d["need"]))
                        self.assertFalse(any(matches(g, fs) for g in d["avoid"]))
                        if layer == "retained":
                            self.assertTrue(all(matches(g, fs) for g in d["prior"]))
