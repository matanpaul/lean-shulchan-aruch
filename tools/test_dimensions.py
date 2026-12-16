import json
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from dimensions import (REPORT, SOURCE, INFERENCE, annotations, check_section, commentary,
                        findings, load, projection, summary, with_priority)


class DimensionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        _, cls.rows, cls.ps = load()["oc"]
        cls.notes = annotations(cls.rows, cls.ps)
        cls.items = list(map(json.loads, (REPORT / "dimensions.jsonl").read_text().splitlines()))
        cls.mapping = {(i["siman"], i["seif"]): i for i in cls.items}

    def test_complete_inventory(self):
        self.assertEqual(list(self.mapping), list(self.rows))
        self.assertEqual(len(self.items), 4171)
        stats = summary(self.items)
        self.assertEqual(stats["tagged"], 17452)
        self.assertEqual(stats["tagged"], stats["operational"])
        self.assertEqual(stats["pairs"], 54383)
        self.assertEqual((stats["groups"], stats["no_answer"]), (9655, 17))
        self.assertEqual((stats["questions"], stats["gap"], stats["unreachable"]), (17, 3, 0))
        self.assertTrue(all(r["origin"] == "editorial" for r in self.items))

    def test_preserve_ground_and_direction(self):
        def row(s, k, j):
            return next(r[1:] for r in self.mapping[s, k]["outcomes"] if r[0] == j)
        self.assertEqual(row(9, 1, 2), ["required", ["rabbinic"], [], "duty"])
        self.assertEqual(row(9, 1, 3), ["required", ["torah"], [], "duty"])
        self.assertEqual(row(640, 1, 2), ["required", ["doubt"], [], "duty"])
        self.assertEqual(row(15, 5, 4), ["uncertain", ["doubt"], [], "open"])
        self.assertEqual(row(347, 1, 11)[2:], [["forbidden"], "exemption"])
        self.assertEqual(row(319, 1, 2)[2:], [["liability_exempt"], "prohibition"])
        self.assertEqual(row(345, 11, 3)[-1], "determination")
        self.assertEqual(row(661, 1, 5)[-1], "preference")
        self.assertEqual(row(663, 1, 8)[-1], "determination")

    def test_only_two_same_reading_changes(self):
        before = findings(map(json.loads, (REPORT / "scan.jsonl").read_text().splitlines()))
        now = findings(self.items)
        def conflicts(mapping):
            return {k for k, f in mapping.items() if f["kind"] == "conflict"}
        self.assertEqual(conflicts(before) - conflicts(now), {
            (640, 1, 2, 3), (15, 5, 2, 4)})
        self.assertEqual(now[15, 5, 2, 4]["kind"], "open_conflict")
        self.assertEqual(len(conflicts(now)), 41)
        self.assertIn((17, 2, 1, 10), conflicts(now))
        sources, gaps = commentary(now, self.items, self.ps)
        self.assertEqual(Counter(sources.values()), dict(experiment=15, conditional=13,
                                                        refined=2, disputed=4, pending=5, priority=2))
        self.assertEqual(len(gaps), 6)
        self.assertFalse(any(v["original"]["decisive"] for v in gaps.values()))

    def test_gap_and_open_question_are_distinct(self):
        gaps = {k for k, i in self.mapping.items() if any(f["kind"] == "gap" for f in i["findings"])}
        self.assertEqual(gaps, {(55, 22), (345, 10), (345, 11)})
        self.assertEqual(len(self.mapping[159, 15]["no_answer"]), 1)
        self.assertFalse(self.mapping[640, 1]["no_answer"])
        k = 15, 5
        with self.assertRaisesRegex(ValueError, "Relative coverage"):
            check_section(dict(self.mapping[k], no_answer=[]), self.rows[k], self.ps[k], self.notes[k])

    def test_overrides_must_match_source(self):
        lines = SOURCE.read_text().splitlines()
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "bad.tsv"
            for bad in (lines + lines[1:2], [x for x in lines if not x.startswith("640\t1\t2\t")],
                        [x if i != 1 else x.replace(x.split("\t")[3], "stale")
                         for i, x in enumerate(lines)]):
                path.write_text("\n".join(bad) + "\n")
                with self.assertRaises(ValueError):
                    annotations(self.rows, self.ps, path)

    def test_projection_does_not_mutate_the_base(self):
        k = 640, 1
        base = self.ps[k]
        cs, p, _ = projection(self.rows[k], base, self.notes[k], True)
        self.assertEqual(base.tags[2][2], "uncertain")
        self.assertEqual(p.tags[2][2], "required")
        self.assertFalse(base.questions)
        self.assertNotEqual(cs[0].guards, self.rows[k][0].guards)

    def test_priority_is_a_single_separate_experiment(self):
        report = json.loads((REPORT / "priority.json").read_text())
        self.assertEqual(report["origin"], INFERENCE)
        alt = report["section"]
        key = 640, 1
        self.assertEqual((alt["siman"], alt["seif"]), key)
        self.assertEqual(alt["findings"], [])
        self.assertEqual(sorted(f["rows"] for f in self.mapping[key]["findings"]), [[1, 2], [1, 3]])
        with self.assertRaisesRegex(ValueError, "Unexpected interpretation"):
            check_section(alt, self.rows[key], self.ps[key], self.notes[key])
        check_section(alt, self.rows[key], self.ps[key], self.notes[key], priority=True)
        stats = summary(with_priority(self.items, alt))
        self.assertEqual(dict(stats), report["totals"])
        self.assertEqual((stats["conflict"], stats["questions"], stats["gap"]), (39, 18, 3))
