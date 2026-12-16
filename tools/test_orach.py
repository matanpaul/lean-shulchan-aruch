import csv
import json
import re
import unittest
from collections import Counter
from corpus import ROOT, read_parts
from orach import lean_test, selected


class OrachTests(unittest.TestCase):
    def test_quantities_and_facts(self):
        for sign, op in (("<", "lt"), ("≤", "le"), ("=", "eq"), ("≥", "ge")):
            self.assertEqual(lean_test(f"גובה{sign}10"), f'.number "גובה" .{op} 10')
        self.assertEqual(lean_test("חול המועד"), '.fact "חול המועד"')

    def test_missing_seif_never_falls_back_to_text(self):
        # The second source could be parsed by the former heuristic.
        parts = [["ראשון", "אם שכח עננו אין מחזירים אותו"]]
        with self.assertRaisesRegex(ValueError, r"Missing rule at OC 1\.2"):
            selected(parts, "1.1 תנאי>תוצאה")

    def test_reject_bad_rules(self):
        for rule in ["תנאי>", ">תוצאה", "א++ב>מותר", "שאלה>לא",
                     "נושא הבדיקה — דבר>מותר", "גובה<3+גובה=4>פסול",
                     "גובה<רב>כשר", "א+א>מותר", "א>ב\n1.1 א>ב"]:
            with self.subTest(rule=rule), self.assertRaises(ValueError):
                selected([["טקסט"]], "1.1 " + rule)

    def test_distinct_alternatives(self):
        rules = selected(read_parts(False)["oc"])
        self.assertEqual(len(rules), 4171)
        self.assertEqual(sum(map(len, rules.values())), 4330)
        self.assertEqual(sum(len(rs) > 1 for rs in rules.values()), 140)
        self.assertEqual([entry[1][-1] for entry in rules[31, 2]], ["שיטת המחבר", "מנהג הרמ״א"])
        self.assertEqual(len(rules[515, 3]), 5)
        self.assertEqual(len(rules[697, 1]), 4)
        # The permission in 325:11 cannot be detached from the indirect method.
        effect = rules[325, 11][0][-1]
        self.assertIn("שעומד בפניה", effect)
        self.assertIn("דאלו להעמידה עליהן אסור", effect)

    def test_coverage(self):
        with (ROOT / "results/orach.csv").open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        kinds = Counter(r["kind"] for r in rows)
        self.assertEqual(kinds, {"selected": 4330})
        addresses = {(r["siman"], r["seif"]) for r in rows}
        self.assertEqual(len(addresses), 4171)
        self.assertTrue(all(r["inputs"] and r["effect"] for r in rows))
        self.assertEqual(len({r["siman"] for r in rows if r["kind"] == "selected"}), 697)
        explicit = (ROOT / "rules/oc.txt").read_text(encoding="utf-8").splitlines()
        self.assertEqual([f'{r["siman"]}.{r["seif"]} {r["inputs"]}>{r["effect"]}'
                          for r in rows], explicit)

    def test_linked_sources_and_rules(self):
        cache = {}
        pages = ROOT / "results/orach"

        def linked_line(path, number):
            if path not in cache:
                cache[path] = (pages / path).read_text(encoding="utf-8").splitlines()
            return cache[path][int(number)-1].strip().rstrip(",")

        links = []
        for page in sorted(pages.glob("From*.md")):
            for line in page.read_text(encoding="utf-8").splitlines():
                if line.startswith("| ["):
                    links.append(re.findall(r"\]\(([^)]+\.lean)#L(\d+)\)", line))
        with (ROOT / "results/orach.csv").open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        self.assertEqual(len(links), len(rows))
        for row, (source, rule) in zip(rows, links):
            self.assertEqual(json.loads(linked_line(*source)), row["text"])
            self.assertTrue(linked_line(*rule).startswith(
                f'⟨{row["siman"]}, {row["seif"]}, .{row["kind"]}, '))
            self.assertTrue(linked_line(*rule).endswith(
                json.dumps(row["effect"], ensure_ascii=False) + "⟩"))


if __name__ == "__main__":
    unittest.main()
