"""Cross-check the Lean reports by enumerating tagged issues independently."""
import itertools
import json
import math
import tempfile
import unittest
from pathlib import Path

from consistency import matches, totals, verify
from details import NOTES, QUANTITY
from profiles import ROOT, COLUMNS, Profile, anchor, bind_tags, guards, load, profiles, registry


def valuations(expressions):
    # Include predecessors as well as cuts so boundary mistakes are observable.
    domains = {}
    for expr in expressions:
        for group in expr.split("+") if expr else []:
            for atom in group.lstrip("!").split("~"):
                m = QUANTITY.fullmatch(atom)
                if m:
                    n = int(m[3])
                    domains.setdefault(m[1], set()).update({0, max(n-1, 0), n, n+1})
                else:
                    domains[atom] = (False, True)
    for values in itertools.product(*domains.values()):
        yield dict(zip(domains, values))


class ConsistencyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        _, cls.rows, cls.ps = load()["oc"]
        with (ROOT / "results/consistency/oc/scan.jsonl").open(encoding="utf-8") as f:
            cls.report = {(r["siman"], r["seif"]): r for r in map(json.loads, f)}

    def test_three_valued_negation(self):
        self.assertIsNone(matches("!A~B", {"A": False}))
        self.assertIs(matches("!A~B", {"B": True}), False)
        self.assertIs(matches("!A~B", {"A": False, "B": False}), True)
        self.assertIs(matches("A+B", {"B": False}), False)
        with self.assertRaises(ValueError):
            matches("n<5", {"n": True})

    def test_volume(self):
        self.assertEqual(list(self.report), list(self.rows))
        for key, item in self.report.items():
            verify(item, self.rows[key], self.ps.get(key, Profile()))
        stats = totals(list(self.report.values()))
        paired = (sum(bool(c.guards) or j in self.ps.get(key, Profile()).tags
                      for j, c in enumerate(rs, 1) if c.role not in NOTES)
                  for key, rs in self.rows.items())
        self.assertEqual(stats["pairs"], sum(math.comb(n, 2) for n in paired))
        self.assertEqual(stats["unreachable"], 0)
        self.assertEqual(stats["mapped_sections"], 4166)
        self.assertEqual(stats["tagged"], 17452)
        self.assertEqual(stats["tagged"], stats["operational"])
        self.assertGreater(stats["comparable"], 300)

    def test_every_tagged_pair(self):
        for key, p in self.ps.items():
            actual = {(tuple(v["rows"]), v["kind"]) for v in self.report[key]["findings"]
                      if v["kind"].removeprefix("context_") in {"conflict", "divergence", "excluded"}}
            expected = set()
            avoid = [e for e, _ in p.avoid]
            for a, b in itertools.combinations(sorted(p.tags), 2):
                r, issue, outcome = p.tags[a]
                s, issue2, outcome2 = p.tags[b]
                if issue != issue2 or outcome == outcome2:
                    continue
                needed = [self.rows[key][j-1].guards for j in (a, b)]
                hit = None
                for fs in valuations(needed + avoid):
                    if all(matches(g, fs) for g in needed):
                        if any(matches(g, fs) for g in avoid):
                            hit = "excluded"
                        else:
                            hit = "conflict" if r == s else "divergence"
                            if not all(needed):
                                hit = "context_" + hit
                            break
                if hit:
                    expected.add(((a, b), hit))
            self.assertEqual(actual, expected, key)

    def test_every_coverage_question(self):
        for key, p in self.ps.items():
            avoid = [e for e, _ in p.avoid]
            for r, i, domain in p.questions:
                arms = [self.rows[key][j-1].guards for j, tag in p.tags.items()
                        if tag[:2] == (r, i) and self.rows[key][j-1].guards]
                self.assertTrue(arms)
                seen = gap = False
                for fs in valuations([domain, *arms, *avoid]):
                    if matches(domain, fs) and not any(matches(g, fs) for g in avoid):
                        seen = True
                        if all(matches(g, fs) is False for g in arms):
                            gap = True
                            break
                self.assertTrue(seen)
                actual = any(x["kind"] == "gap" and (x["reading"], x["issue"]) == (r, i)
                             for x in self.report[key]["findings"])
                self.assertEqual(gap, actual, (key, r, i))

    def test_distinguish_issues(self):
        def kinds(s, k):
            return {x["kind"] for x in self.report[s, k]["findings"]}
        self.assertEqual(kinds(489, 8), {"excluded"})
        self.assertEqual(kinds(301, 8), {"divergence"})
        self.assertNotIn("conflict", kinds(325, 11))
        self.assertIn("gap", kinds(55, 22))
        self.assertNotIn("gap", kinds(437, 1))

    def test_dates_are_alternatives(self):
        item = self.report[580, 2]
        self.assertEqual((item["comparable"], item["overlaps"]), (210, 0))
        for month, event in [(10, "unknown"), (12, "schools")]:
            facts = {"חודש מניסן": month, "יום בחודש": 9}
            self.assertEqual([self.ps[580, 2].tags[j][2]
                              for j, c in enumerate(self.rows[580, 2], 1)
                              if matches(c.guards, facts)], [event])

    def test_guard_and_domain_validation(self):
        for expr in ["", "דילוג ודאי=1", "דילוג ודאי~", "טעות", "!"]:
            with self.subTest(expr=expr), self.assertRaises(ValueError):
                guards(expr, self.rows[489, 8])
        with self.assertRaises(ValueError):
            profiles(self.rows, {}, dict(exclude=[], cover=[[1, 1, "main", "unknown", "x"]]))

    def test_stale_duplicate_and_nonoperational_tags(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "tags.tsv"
            def tag(s, k, j):
                c = self.rows[s, k][j-1]
                return f"{s}\t{k}\t{j}\tmain\tquestion\tanswer\t{anchor(c)}\n"
            line = tag(489, 8, 1)
            for invalid in [line + line, line.replace("\t1\t", "\t2\t"), tag(135, 13, 1),
                            line.replace("main", "bad name")]:
                path.write_text("\t".join(COLUMNS) + "\n" + invalid, encoding="utf-8")
                with self.assertRaises(ValueError):
                    bind_tags(self.rows, path)
            path.write_text("\t".join(COLUMNS) + "\n" + tag(489, 1, 3), encoding="utf-8")
            self.assertIn(3, bind_tags(self.rows, path)[489, 1])
            with self.assertRaisesRegex(ValueError, "missing mapping"):
                bind_tags(self.rows, path, complete=True)

    def test_independent_books_can_share_numbers(self):
        rows = {(1, 1): self.rows[489, 8]}
        a = Profile(tags={1: ("main", "one", "yes")})
        b = Profile(tags={2: ("main", "two", "no")})
        source = registry({name: ({"module": "Demo", "volume": "Demo." + name}, rows,
                                  {(1, 1): profile}) for name, profile in [("oc", a), ("cm", b)]})
        self.assertIn('⟨"oc", Demo.oc, ocProfile⟩', source)
        self.assertIn('⟨"cm", Demo.cm, cmProfile⟩', source)
        self.assertEqual(source.count("import Demo"), 1)
