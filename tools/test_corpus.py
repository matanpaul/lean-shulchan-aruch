import unittest

from corpus import plain, read_parts
from references import extract, number


class ReferenceTests(unittest.TestCase):
    def test_numerals(self):
        for s, expected in [("א'", 1), ('ט"ו', 15), ('ט"ז', 16), ('ש"ו', 306),
                            ('תרצ"ז', 697), ("זה", None), ("", None), ("תורה", None)]:
            with self.subTest(s=s):
                self.assertEqual(number(s), expected)

    def test_explicit_cross_part_and_local(self):
        text = "ועיין בי״ד סי׳ רכ״ח סעיף ד׳ וכדלעיל בסעיף ט״ז"
        links, skipped = extract(text, "cm", 7)
        self.assertEqual(skipped, [])
        self.assertEqual([(l.part, l.siman, l.seif) for l in links],
                         [("yd", 228, 4), ("cm", 7, 16)])
        for link in links:
            self.assertEqual(text[link.start:link.end], link.phrase)

    def test_short_seif_and_whole_siman(self):
        refs, _ = extract("וע\"ל סי' צ\"ב ס\"ז וכן לקמן סי' ק\"ס", "oc", 4)
        self.assertEqual([(r.siman, r.seif) for r in refs], [(92, 7), (160, None)])

    def test_external_and_ambiguous(self):
        for text in ["בטור אבן העזר סימן ס\"ג", "הרשב\"א סי' קפ\"ד",
                     "לעיל סי' ק\"ה סק\"ד", "לקמן סימן ק\"ה סעיף זה"]:
            with self.subTest(text=text):
                refs, skipped = extract(text, "oc", 4)
                self.assertEqual(refs, [])
                self.assertTrue(skipped)

    def test_known_missing_target_kept(self):
        links, _ = extract("לקמן סי' קס\"ט", "yd", 160)
        self.assertEqual(links[0].siman, 169)

    def test_html(self):
        self.assertEqual(plain('<b>דין</b><br>א<i data-order="1"></i>ב  <small>הגה</small>'),
                         "דין אב הגה")


class EditionTests(unittest.TestCase):
    def test_edition_boundaries(self):
        p = read_parts(False)
        self.assertEqual([len(p[k]) for k in ("oc", "yd", "eh", "cm")], [697, 403, 178, 427])
        self.assertEqual([len(p["yd"][i-1]) for i in (168, 169, 170)], [27, 0, 2])
        self.assertEqual(len(p["cm"][40]), 4)
        self.assertEqual([len(p[k][0]) for k in ("get", "halitzah")], [101, 57])
        self.assertEqual(sum(len(row) for rows in p.values() for row in rows), 13552)


if __name__ == "__main__":
    unittest.main()
