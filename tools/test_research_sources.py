"""Regression tests for the research ledgers. A changed attribution must fail offline."""
import unittest

from research_sources import MODULES, check, parse, records

LEAN = MODULES["torah-blessing"]


class LedgerTests(unittest.TestCase):
    def edited(self, old, new):
        code = LEAN.read_text(encoding="utf-8")
        self.assertEqual(code.count(old), 1, old)
        return parse(code.replace(old, new), LEAN.name)

    def test_ledgers_match(self):
        self.assertEqual([check(key) for key in MODULES], [26, 13])

    def test_attribution_alone(self):
        # Every edit keeps the quoted words. Work, place and claim are changed in turn.
        rashi = '⟨"Rashi on Berakhot", "11b:11",'
        for old, new in ((rashi, '⟨"Mishneh Torah, Blessings", "1:1",'),
                         (rashi, '⟨"Rambam", "11b:11",'),
                         (rashi, '⟨"Rashi on Berakhot", "11b:12",'),
                         ("מדרשי מקראות\", .direct⟩", "מדרשי מקראות\", .inference⟩"),
                         ("מדרשי מקראות\", .direct⟩", "מדרשי מקראות\", .reported \"Rambam\"⟩"),
                         ("אינם צריכים ברכה\", .inference⟩", "אינם צריכים ברכה\", .direct⟩")):
            found = self.edited(old, new)
            self.assertEqual({k: v["words"] for k, v in found.items()},
                             {k: v["words"] for k, v in records("torah-blessing").items()})
            with self.assertRaisesRegex(ValueError, "attribution"):
                check("torah-blessing", found=found)

    def test_reported_views(self):
        # The person credited is pinned apart from the passage that reports the view.
        found = records("torah-blessing")
        self.assertEqual({k: (v["claim"], v["ref"]) for k, v in found.items() if v["claim"].startswith("reported")},
                         dict(levush=("reported Levush", "Arukh HaShulchan, Orach Chaim 47:8"),
                              mbGra=("reported Beur HaGra", "Mishnah Berurah 47:7")))
        with self.assertRaisesRegex(ValueError, "attribution"):
            check("torah-blessing", found=self.edited('.reported "Levush"⟩', '.reported "Tur"⟩'))
        for new in ('.direct⟩', '.reported "Arukh HaShulchan, Orach Chaim"⟩'):
            with self.assertRaisesRegex(ValueError, "levush|attribution"):
                check("torah-blessing", found=self.edited('.reported "Levush"⟩', new))

    def test_study_attribution_alone(self):
        found = records("oc-47-2")
        for name, field, value in (("trace2", "cited", "Rambam on Berakhot 11b · Midrash"),
                                   ("trace9", "claim", "rishon"),
                                   ("origin5", "claim", "torah foundation")):
            edited = dict(found, **{name: dict(found[name], **{field: value})})
            with self.assertRaisesRegex(ValueError, "attribution"):
                check("oc-47-2", found=edited)

    def test_quotation(self):
        found = records("torah-blessing")
        edited = dict(found, rashi=dict(found["rashi"], words=found["rashi"]["words"][:-1]))
        with self.assertRaisesRegex(ValueError, "quotation"):
            check("torah-blessing", found=edited)


if __name__ == "__main__":
    unittest.main()
