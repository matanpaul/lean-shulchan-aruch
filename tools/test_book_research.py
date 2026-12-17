"""Run the same independent pair and coverage checks for each additional book."""
import unittest

from consistency import matches
from details import EDITIONS, NOTES
from profiles import books
from test_consistency import VolumeChecks


COUNTS = {"eh": (178, 1830), "get": (1, 101), "halitzah": (1, 57), "cm": (427, 3692)}


# These seifim direct readers to another passage without a local ruling.
NOTES_ONLY = {
    "get": {(1, 34)},
    "halitzah": set(),
    "eh": {
        (1, 12), (1, 14), (7, 23), (72, 1),
    },
    "cm": {
        (11, 5), (12, 16), (14, 6), (14, 7), (14, 8), (39, 16), (54, 4), (78, 6), (83, 1), (90, 8),
        (98, 11), (151, 2), (155, 40), (176, 27), (180, 1), (188, 4), (192, 15), (204, 3),
        (227, 31), (235, 25), (235, 27), (243, 3), (243, 5), (246, 13), (246, 14), (246, 15),
        (246, 16), (266, 3), (271, 4), (271, 5), (289, 2), (289, 3), (289, 4), (290, 22), (301, 7),
        (305, 5), (339, 11), (346, 5), (357, 2), (357, 3), (364, 1), (374, 5), (374, 6),
        (396, 10), (420, 40), (420, 44), (422, 2), (424, 4),
    },
}


class AddressChecks(unittest.TestCase):
    def test_registration(self):
        registered = set(books())
        for code in COUNTS:
            edition = EDITIONS[code]
            self.assertEqual(code in registered, edition.src.is_dir(), code)
            self.assertEqual(code in registered, (edition.out / "Cases.lean").is_file(), code)
        self.assertEqual("eh" in registered, "get" in registered)
        self.assertEqual("eh" in registered, "halitzah" in registered)


class AdditionalChecks(VolumeChecks):
    def test_source_notes(self):
        expected = NOTES_ONLY[self.code]
        self.assertEqual({k for k, cs in self.rows.items()
                          if all(c.role in NOTES for c in cs)}, expected)
        self.assertTrue(all(self.report[k]["operational"] == 0 for k in expected))

    def test_examples(self):
        if self.code == "get":
            self.assertEqual(self.ps[1, 1].tags[5], ("main", "validity", "invalid"))
        if self.code == "halitzah":
            self.assertEqual(self.ps[1, 1].tags[3], ("main", "judges", "three"))
        if self.code == "eh":
            self.assertEqual(self.ps[38, 12].tags[1], ("main", "betrothal", "valid"))
            self.assertEqual(self.ps[38, 12].tags[2], ("main", "betrothal", "uncertain"))
            self.assertEqual(self.ps[27, 10].tags[1][1], "betrothal_silver")
            self.assertFalse(self.report[38, 12]["findings"])
        if self.code == "cm":
            # CM 94.2 distinguishes the defendant's two pleas from the plaintiff's.
            self.assertEqual(self.ps[94, 2].tags, {
                1: ("main", "rollover", "yes"),
                2: ("main", "rollover", "no"),
                3: ("main", "partner_exception", "required"),
            })
            self.assertIn("כשהנתבע טוען ודאי", self.rows[94, 2][0].excerpt)
            self.assertIn("טענת ספק ונתחייב שבועה אין מגלגלין", self.rows[94, 2][1].excerpt)
            for seif, outcomes in [(2, ("liable", "exempt")), (3, ("exempt", "liable"))]:
                p = self.ps[379, seif]
                self.assertEqual(tuple(p.tags[j][2] for j in (2, 3)), outcomes)
                self.assertTrue(any(matches(expr, {"עמד לנוח": True, "עמד לתקן משאו": True})
                                    for expr, _ in p.avoid))
            self.assertEqual(self.ps[273, 4].tags[1], ("main", "acquisition", "yes"))
            self.assertTrue(any(f["kind"] == "divergence" and f["rows"] == [2, 4]
                                for f in self.report[413, 1]["findings"]))

    def test_addresses(self):
        chapters, seifim = COUNTS[self.code]
        self.assertEqual(len(self.rows), seifim)
        self.assertEqual({s for s, _ in self.rows}, set(range(1, chapters + 1)))
        self.assertTrue(all(self.rows.values()))
        self.assertTrue(self.ps)
        self.assertEqual(books()[self.code]["mapping"], "complete")
        for key, rows in self.rows.items():
            expected = {j for j, c in enumerate(rows, 1) if c.role not in NOTES}
            actual = set(self.ps[key].tags) if key in self.ps else set()
            self.assertEqual(actual, expected, key)
            self.assertEqual(self.report[key]["tagged"], len(expected), key)
            self.assertEqual(self.report[key]["operational"], len(expected), key)


def load_tests(loader, tests, pattern):
    for code in sorted(COUNTS.keys() & books().keys()):
        volume = type(EDITIONS[code].module + "Tests",
                      (AdditionalChecks, unittest.TestCase), {"code": code})
        tests.addTests(loader.loadTestsFromTestCase(volume))
    return tests
