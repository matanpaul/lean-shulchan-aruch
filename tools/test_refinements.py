import unittest

from competition import matches
from refinements import PAIRS, build, classify, grade_counts, lean


class RefinementTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data, cls.rows, _ = build()

    def test_review_and_lean_inventory(self):
        pairs = {key[:2] for key in self.data if key[-1] == "pair"}
        self.assertEqual(len(pairs) + len(PAIRS), 10)
        gaps = {(s, author) for (s, _, _, _, author) in self.data if author != "pair"}
        self.assertEqual(gaps, {(301, "mb"), (326, "ma"), (326, "mb"), (500, "kaf"),
                                (537, "mb"), (570, "mb")})
        self.assertEqual(lean(self.data).count("partition_of_relax"), 2 * len(self.data))
        self.assertEqual({s for (s, *rest), item in self.data.items()
                          if item["original"]["decisive"]}, {90, 500})

    def test_all_sukkah_overlaps(self):
        self.assertEqual(grade_counts(self.rows), [11, 2, 1])
        self.assertEqual(len({tuple(r["facts"].values()) for r in self.rows}), 14)
        for pair, expected in zip(PAIRS, [[5, 1, 0], [8, 1, 1], [2, 2, 0]]):
            self.assertEqual(grade_counts([r for r in self.rows if list(pair) in r["pairs"]]), expected)
        self.assertEqual(grade_counts([r for r in self.rows if len(r["rows"]) == 3]), [2, 1, 0])
        for r in self.rows:
            for kept in r["survivors"].values():
                self.assertEqual({"exempt" if x == 1 else "sit" for x in kept}, {r["action"]})
            if r["freeSide"] and r["grade"] == "doubt":
                self.assertEqual(r["survivors"], {"kaf": [2, 3], "sah": [2]})
            if r["facts"]["קטנים"]:
                self.assertEqual(r["action"], "exempt")

    def test_contextual_evidence_is_required(self):
        for case in self.data.values():
            for mode in ("original", "retained"):
                for outcome, fs in case[mode]["witnesses"].items():
                    self.assertEqual(classify(case["paths"], fs)["result"], outcome)
        for s, author, condition in [(301, "mb", "כל השוליים האחוריים על הכתף+מקפל על כתפו"),
                                      (500, "kaf", "בעל הבית בביתו בנקב פשוט"),
                                      (326, "ma", "עירוב ישיר מערב שבת")]:
            case, = [item for key, item in self.data.items() if key[0] == s and key[-1] == author]
            examples = case["original"]["witnesses"]
            self.assertTrue(any(matches(condition, fs) for fs in examples.values()))
            self.assertFalse(case["original"]["decisive"])
            self.assertEqual(case["retained"]["inputs"], 0)

    def test_not_a_permission_or_a_filled_gap(self):
        penalty = self.data[537, 10, 1, 2, "mb"]
        self.assertEqual(classify(penalty["paths"], {"טוען אחר המעשה שנתכוון להיתר": True})["kind"],
                         "referral")
        vow = self.data[570, 1, 6, 9, "mb"]
        self.assertEqual(set(vow["retained"]["kinds"]), {"disputed", "pending", "referral"})
        self.assertFalse(vow["retained"]["decisive"])
        self.assertEqual({k[0] for k, r in self.data.items() if
                          k[-1] != "pair" and r["retained"]["inputs"]}, {326, 570})

    def test_no_default_branch_for_missing_facts_or_multiple_matches(self):
        case = self.data[248, 1, 1, 12, "pair"]
        with self.assertRaises(ValueError):
            classify(case["paths"], {})
        with self.assertRaises(ValueError):
            classify([dict(terms=[""]), dict(terms=[""])], {})
