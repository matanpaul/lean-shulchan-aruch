"""Failures in attribution, alignment and inference must not silently degrade to text."""
import csv
import re
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import details
from corpus import book
from details import NOTES, parse_seif, read


class AnnotationTests(unittest.TestCase):
    def test_consume_each_word_or_reuse_entire_passage(self):
        rows = parse_seif("<b>כותרת</b><br>דין ראשון הגה ויש חולקים", [
            "H|כותרת", "M.rule מצב>מותר|דין ראשון",
            "G.opinion מצב>אסור|הגה ויש חולקים", "G.opinion !מצב>מותר|"])
        self.assertEqual([(c.first, c.last) for c in rows], [(2, 3), (4, 6), (4, 6)])
        self.assertEqual(rows[1].excerpt, rows[2].excerpt)
        self.assertIn(".noneOf", rows[2].lean())

    def test_missing_repeated_or_reordered_words(self):
        for lines in [[], ["M.rule >דין|א"], ["M.rule >דין|ב א"],
                      ["M.rule >דין|א", "M.opinion >דין|א ב"],
                      ["M.rule >דין|", "M.rule >דין|א ב"],
                      ["M.rule >דין|א ב", "M.rule >דין|"]]:
            with self.subTest(lines=lines), self.assertRaises(ValueError):
                parse_seif("א ב", lines)
        with self.assertRaises(ValueError):
            parse_seif("<b>כותרת</b><br>א", ["M.rule >דין|כותרת א"])

    def test_bad_layer_role_alternative_guard_or_type(self):
        for rule in ["F.rule א>ב", "M.unknown א>ב", "G.rule א>",
                     "M.rule א+!א>ב", "M.rule א~>ב", "M.rule א~א>ב",
                     "M.rule !>ב", "M.rule א++ב>ג", "M.rule א=א>ב",
                     "M.rule א≤≤2>ב", "M.rule א=01>ב", "M.rule א+א=1>ב"]:
            with self.subTest(rule=rule), self.assertRaises(ValueError):
                parse_seif("מקור", [rule + "|מקור"])
        with self.assertRaises(ValueError):
            parse_seif("מקור", ["M.rule א>ב|מקור", "G.opinion א=1>ב|"])

    def test_addresses(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(details, "SRC", Path(folder)):
            for sequence in [[1], [2, 1], [1, 1], [1, 2, 3]]:
                lines = [f"@1.{k}\nM.rule א>ב|מקור\n" for k in sequence]
                (Path(folder) / "From001.txt").write_text("".join(lines), encoding="utf-8")
                with self.subTest(sequence=sequence), self.assertRaises(ValueError):
                    read([["מקור", "מקור"]])

    def test_whole_book_and_explanatory_sections(self):
        rows = read(book("oc", False))
        self.assertEqual(len(rows), 4171)
        self.assertEqual([addr for addr, rs in rows.items() if all(c.role in NOTES for c in rs)],
                         [(32, 11), (135, 13), (240, 3), (345, 1), (579, 2)])
        # Independent fingerprint for the per-seif inventory, including multiple readings.
        all_rows = [c for rs in rows.values() for c in rs]
        active = [c for c in all_rows if c.role not in NOTES]
        self.assertEqual((len(all_rows), len(active), sum(bool(c.guards) for c in active)),
                         (22468, 17452, 12089))
        self.assertEqual(sum(c.role == "opinion" for c in rows[328, 17]), 7)
        self.assertEqual(sum(c.role == "decision" for c in rows[328, 17]), 2)
        self.assertEqual(len({c.first for c in rows[301, 8] if c.role == "opinion"}), 1)

    def test_links_to_compiled_implications(self):
        n = 0
        for page in details.PAGES.glob("From*.md"):
            path = details.CODE / page.with_suffix(".lean").name
            lines = path.read_text(encoding="utf-8").splitlines()
            addresses = iter(i for i, line in enumerate(lines, 1) if line.startswith("  ⟨"))
            for line in page.read_text(encoding="utf-8").splitlines():
                if not line.startswith("| ["):
                    continue
                target, number = re.search(r"\]\(([^)]+\.lean)#L(\d+)\)", line).groups()
                self.assertEqual((page.parent / target).resolve(), path)
                self.assertEqual(int(number), next(addresses))
                n += 1
            self.assertIsNone(next(addresses, None))
        self.assertEqual(n, 22468)

    def test_inventory(self):
        with (details.PAGES / "inventory.csv").open(encoding="utf-8", newline="") as f:
            inventory = list(csv.DictReader(f))
        corpus = book("oc", False)
        self.assertEqual(len(inventory), 4171)
        for row in inventory:
            s, k = int(row["siman"]), int(row["seif"])
            text = details.plain(corpus[s-1][k-1])
            self.assertEqual(int(row["words"]), len(text.split()))
            self.assertEqual(sum(int(row[role]) for role in details.ROLES),
                             sum(int(row[col]) for col in ("guarded", "local", "notes")))
