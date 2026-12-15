"""Compare every compiled UTF-8 string and one-based address against its original JSON."""
import csv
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
    for path in (ROOT / "ShulchanAruch").rglob("*.lean"):
        if re.search(r"\b(?:sorry|admit|axiom|native_decide)\b", path.read_text(encoding="utf-8")):
            sys.exit(f"Review proof bypass in {path}")


if __name__ == "__main__":
    check()
