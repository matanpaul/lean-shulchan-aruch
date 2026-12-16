"""Bind editorial annotations to checked source rows before invoking Lean."""
import argparse
import csv
import hashlib
import json
import re
from collections import defaultdict
from dataclasses import dataclass, field

from corpus import ROOT, read_parts
from details import NOTES, QUANTITY, group_lean, read
from orach import q

RULES = ROOT / "rules/consistency"
REGISTRY = ROOT / "ShulchanAruch/Consistency/Registry.lean"
COLUMNS = "siman seif row reading issue result anchor".split()
ID = re.compile("[a-z][a-z0-9_]*")


def anchor(c):
    return hashlib.sha256(c.lean().encode()).hexdigest()[:16]


def bind_tags(rows, path, *, complete=False):
    tags = defaultdict(dict)
    with path.open(encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f, delimiter="\t")
        if reader.fieldnames != COLUMNS:
            raise ValueError(f"Incorrect header in {path}")
        for t in reader:
            s, k, j = (int(t[name]) for name in COLUMNS[:3])
            key = s, k
            loc = f"{path.name} {s}.{k}.{j}"
            if not 1 <= j <= len(rows.get(key, [])) or j in tags[key]:
                raise ValueError(f"{loc} missing or duplicate address")
            c = rows[key][j-1]
            if c.role in NOTES:
                raise ValueError(f"{loc} requires an operational row")
            if t["anchor"] != anchor(c):
                raise ValueError(f"{loc} changed. Re-read before updating the anchor")
            if None in t or not all(ID.fullmatch(t[col] or "") for col in COLUMNS[3:6]):
                raise ValueError(f"{loc} malformed identifiers")
            tags[key][j] = (t["reading"], t["issue"], t["result"])
    if complete:
        for (s, k), clauses in rows.items():
            for j, c in enumerate(clauses, 1):
                if c.role not in NOTES and j not in tags.get((s, k), {}):
                    raise ValueError(f"{path.name} missing mapping for {s}.{k}.{j}")
    return tags


def as_list(items):
    return "[" + ", ".join(items) + "]"


def atoms(expr):
    for g in expr.split("+"):
        group_lean(g)
        for term in g.lstrip("!").split("~"):
            m = QUANTITY.fullmatch(term)
            yield (m[1], True) if m else (term, False)


def guards(expr, rows):
    names = {a for c in rows if c.role not in NOTES and c.guards for a in atoms(c.guards)}
    for atom in atoms(expr):
        if atom not in names:
            raise ValueError(f"Unknown or mistyped label {atom[0]!r} in {expr}")
    return as_list(group_lean(g) for g in expr.split("+"))


@dataclass
class Profile:
    tags: dict = field(default_factory=dict)
    avoid: list = field(default_factory=list)
    questions: list = field(default_factory=list)

    def lean(self, rows):
        tags = as_list(f"⟨{j}, {q(r)}, {q(i)}, {q(v)}⟩"
                       for j, (r, i, v) in sorted(self.tags.items()))
        avoid = as_list(guards(expr, rows) for expr, _ in self.avoid)
        domains = as_list(f"⟨{q(i)}, {q(r)}, {guards(expr, rows)}⟩"
                          for r, i, expr in self.questions)
        return f"⟨{tags}, {avoid}, {domains}⟩"


def profiles(rows, tags, config):
    if set(config) != {"exclude", "cover"}:
        raise ValueError("Expected exclude and cover lists")
    out = defaultdict(Profile)
    for key, mapping in tags.items():
        out[key].tags = mapping
    for s, k, expr, reason in config["exclude"]:
        if (s, k) not in rows or not reason.strip():
            raise ValueError(f"Invalid exclusion at {s}.{k}")
        p = out[s, k]
        if any(e == expr for e, _ in p.avoid):
            raise ValueError(f"Repeated exclusion at {s}.{k}")
        p.avoid.append((expr, reason))
    for s, k, r, i, expr in config["cover"]:
        p = out[s, k]
        if not any((r, i) == v[:2] and rows[s, k][j-1].guards for j, v in p.tags.items()):
            raise ValueError(f"No guarded tags for {s}.{k} {r}/{i}")
        if any((r, i) == v[:2] for v in p.questions):
            raise ValueError(f"Duplicate domain at {s}.{k} {r}/{i}")
        p.questions.append((r, i, expr))
    return dict(out)


def books():
    books = json.loads((RULES / "books.json").read_text(encoding="utf-8"))
    if not books:
        raise ValueError("Empty registry")
    return books


def sources(only=None):
    parts = read_parts(False)
    catalog = {}
    for code, spec in books().items():
        if only is not None and code != only:
            continue
        if code not in parts or not ID.fullmatch(code):
            raise ValueError(f"Unknown book {code}")
        if not all(re.fullmatch(r"[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)*", spec[n])
                   for n in ("volume", "module")):
            raise ValueError(f"Invalid Lean identifier for {code}")
        rows = read(parts[code], ROOT / spec["source"], code)
        catalog[code] = spec, rows
    return catalog


def load(only=None):
    catalog = {}
    for code, (spec, rows) in sources(only).items():
        mode = spec.get("mapping", "partial")
        if mode not in {"partial", "complete"}:
            raise ValueError(f"Unknown mapping mode for {code}")
        tags = bind_tags(rows, RULES / f"{code}.tsv", complete=mode == "complete")
        config = json.loads((RULES / f"{code}.json").read_text(encoding="utf-8"))
        catalog[code] = spec, rows, profiles(rows, tags, config)
    return catalog


def profile_table(code, rows, ps):
    lines = []
    # A sparse, chapter-indexed table. Each seif looks up only its own profile.
    chapters = defaultdict(dict)
    for key, p in sorted(ps.items()):
        s, k = key
        chapters[s][k] = p.lean(rows[key])
    for s, sections in chapters.items():
        lines.append(f"private def {code}Chapter{s} : Array Profile := #[")
        lines.append(",\n".join("  " + sections.get(k, "{}")
                                for k in range(max(sections)+1)))
        lines += ["]", ""]
    lines.append(f"private def {code}Table : Array (Array Profile) := #[")
    lines.append(",\n".join(f"  {code}Chapter{s}" if s in chapters else "  #[]"
                            for s in range(max(chapters, default=0)+1)))
    lines += ["]", "", f"def {code}Profile (s k : Nat) : Profile :=",
              f"  (({code}Table[s]?).bind (·[k]?)).getD {{}}", ""]
    return "\n".join(lines)


def dispatch(specs):
    entries = [f"⟨{q(code)}, {spec['volume']}, {code}Profile⟩" for code, spec in specs.items()]
    return "def registry : List Volume := " + as_list(entries)


def registry(catalog):
    lines = ["-- Generated by tools/profiles.py. Edit rules/consistency instead.",
             "import ShulchanAruch.Consistency.Scan"]
    lines += sorted({f"import {spec['module']}" for spec, _, _ in catalog.values()})
    lines += ["", "namespace ShulchanAruch.Consistency", "", "set_option maxRecDepth 8192",
              "set_option maxHeartbeats 4000000", ""]
    for code, (_, rows, ps) in catalog.items():
        lines.append(profile_table(code, rows, ps))
    lines += [dispatch({code: spec for code, (spec, _, _) in catalog.items()}),
              "", "end ShulchanAruch.Consistency", ""]
    return "\n".join(lines)


def check_book_registry(code, data):
    """Check the complete selected table and dispatch even during edits to another book."""
    spec, rows, ps = data
    source = REGISTRY.read_text(encoding="utf-8") if REGISTRY.is_file() else ""
    lines = source.splitlines()
    if (f"import {spec['module']}" not in lines or dispatch(books()) not in lines
            or profile_table(code, rows, ps) not in source):
        raise SystemExit(f"Stale Lean profiles for {code}. Run make generate.")


def check_registry(catalog, write=False):
    source = registry(catalog).encode()
    if write:
        REGISTRY.write_bytes(source)
    elif not REGISTRY.is_file() or REGISTRY.read_bytes() != source:
        raise SystemExit("Stale Lean profiles. Run make generate.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--show", nargs=3, metavar=("BOOK", "SIMAN", "SEIF"))
    args = parser.parse_args()
    if args.show:
        code, s, k = args.show
        try:
            section = sources(code)[code][1][int(s), int(k)]
        except (KeyError, ValueError):
            parser.error("Invalid address")
        for j, c in enumerate(section, 1):
            digest = anchor(c) if c.role not in NOTES else "-"
            print(j, digest, c.layer + "." + c.role, c.guards + ">" + c.outcome, c.excerpt, sep="\t")
    else:
        check_registry(load(), args.write)
