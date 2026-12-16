"""Run the same independent pair and coverage checks for each additional book."""
import unittest

from details import EDITIONS, NOTES
from profiles import books
from test_consistency import VolumeChecks


COUNTS = {"eh": (178, 1830), "get": (1, 101), "halitzah": (1, 57), "cm": (427, 3692)}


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
    def test_addresses(self):
        chapters, seifim = COUNTS[self.code]
        self.assertEqual(len(self.rows), seifim)
        self.assertEqual({s for s, _ in self.rows}, set(range(1, chapters + 1)))
        self.assertTrue(all(self.rows.values()))
        self.assertTrue(self.ps)
        # A pass over an addressed seif must account for each operational row.
        # A seif with no profile is outside the semantic comparison.
        for key, profile in self.ps.items():
            expected = {j for j, c in enumerate(self.rows[key], 1) if c.role not in NOTES}
            self.assertEqual(set(profile.tags), expected, key)


def load_tests(loader, tests, pattern):
    for code in sorted(COUNTS.keys() & books().keys()):
        volume = type(EDITIONS[code].module + "Tests",
                      (AdditionalChecks, unittest.TestCase), {"code": code})
        tests.addTests(loader.loadTestsFromTestCase(volume))
    return tests
