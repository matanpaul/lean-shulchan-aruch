"""Compare every compiled UTF-8 string and one-based address against its original JSON."""
import csv
import hashlib
import re
import subprocess
import sys
from html.parser import HTMLParser
from itertools import zip_longest

from corpus import ROOT, read_parts


class Reader(HTMLParser):
    """Independent text extraction, without using the generator's tag regex."""
    def __init__(self):
        super().__init__()
        self.chunks = []

    def handle_starttag(self, tag, attrs):
        if tag == "br":
            self.chunks.append(" ")

    def handle_data(self, data):
        self.chunks.append(data)


def check_orach(texts):
    run = subprocess.run(["lake", "env", "lean", "--run", "Orach.lean", "dump"],
                         cwd=ROOT, stdout=subprocess.PIPE, check=True)
    actual = run.stdout.decode("utf-8").splitlines()
    with (ROOT / "results/orach.csv").open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    expected = {addr for addr in texts if addr[0] == "oc"}
    seen = {}
    for row, line in zip_longest(rows, actual):
        if row is None or line is None:
            sys.exit("Orach Chayim rule count mismatch")
        addr = ("oc", int(row["siman"]), int(row["seif"]))
        if row["kind"] != "selected":
            sys.exit(f"Non-executable reading in OC at {addr}")
        seen[addr] = seen.get(addr, 0) + 1
        if int(row["variant"]) != seen[addr] or texts[addr] != row["text"]:
            sys.exit(f"Mismatched source or variant at {addr}")
        if hashlib.sha256(texts[addr].encode()).hexdigest() != row["source_sha256"]:
            sys.exit(f"Wrong source digest at {addr}")
        # The position in the compiled book and the declared siman must agree.
        if line.split("\t") != [row[key] for key in
                ("siman", "siman", "seif", "kind", "inputs", "effect")]:
            sys.exit(f"Compiled rule mismatch at {addr} variant {seen[addr]}")
    if set(seen) != expected:
        sys.exit(f"Rule coverage mismatch: {set(seen) ^ expected}")
    print(f"All {len(rows):,} Lean readings agree with the index and all {len(seen):,} OC source addresses.")


def check():
    parts = read_parts(False)
    result = subprocess.run(["lake", "env", "lean", "--run", "Read.lean", "dump"],
                            cwd=ROOT, stdout=subprocess.PIPE, check=True)
    actual = result.stdout.decode("utf-8").splitlines()
    expected = ((code, i, j, x) for code, rows in parts.items()
                for i, row in enumerate(rows, 1) for j, x in enumerate(row, 1))
    texts = {}
    for src, line in zip_longest(expected, actual):
        if src is None or line is None:
            sys.exit("Address count mismatch")
        code, i, j, raw = src
        parser = Reader()
        parser.feed(raw)
        parser.close()
        text = " ".join("".join(parser.chunks).split())
        if line != f"{code}\t{i}\t{j}\t{text}":
            sys.exit(f"Round trip failed at {code} {i}.{j}")
        texts[code, i, j] = text
    print(f"All {len(texts):,} strings and addresses agree with the pinned JSON.")
    with (ROOT / "results/references.csv").open(encoding="utf-8") as f:
        refs = list(csv.DictReader(f))
    for r in refs:
        text = texts[r["part"], int(r["siman"] or "1"), int(r["seif"])]
        if not text.startswith(r["phrase"], int(r["offset"])):
            sys.exit(f"Wrong evidence offset: {r}")
        hit = (r["target_part"], int(r["target_siman"]), int(r["target_seif"] or "1")) in texts
        if r["status"] != ("resolved" if hit else "review"):
            sys.exit(f"Wrong resolution: {r}")
    print(f"All {len(refs):,} citation spans and target statuses checked.")
    check_orach(texts)
    for path in (ROOT / "ShulchanAruch").rglob("*.lean"):
        if re.search(r"\b(?:sorry|admit|axiom|native_decide)\b", path.read_text(encoding="utf-8")):
            sys.exit(f"Review proof bypass in {path}")


if __name__ == "__main__":
    check()
