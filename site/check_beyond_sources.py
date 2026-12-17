"""Audit the new Beyond the Example citations and optionally retrieve each Hebrew text."""
import argparse
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import sys
import time
from urllib.error import URLError

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
from book_review import clean, fetch, require, sha, table

FIELDS = "id position ref category lookup edition license sha256"


def normalize(text):
    return " ".join(re.sub("[\u0591-\u05c7]", "", clean(text)).split())


def verify(reviews, voices, online=False):
    ledger = {}
    for row in table(HERE / "beyond-sources.tsv", FIELDS):
        key = row["id"], int(row["position"])
        require(key not in ledger and re.fullmatch("[0-9a-f]{64}", row["sha256"]),
                f"Duplicate or invalid evidence at {key}")
        ledger[key] = row
    assigned = defaultdict(list)
    for key, item in reviews.items():
        types = set()
        for i, source in enumerate(item["sources"]):
            row = ledger.pop((key, i))
            require(row["ref"] == source["ref"], f"Reference changed at {key} source {i}")
            quotes = [source["quote"]] + [v["quote"] for v in voices.get(key, []) if v["source"] == i]
            types.add(row["category"])
            source.update(category=row["category"], edition=row["edition"], license=row["license"])
            assigned[row["lookup"]].append((row, quotes))
        require("Responsa" in types and types.intersection({"Commentary", "Quoting Commentary"}),
                f"Missing commentary or responsum at {key}")
    require(not ledger, f"Unassigned sources {list(ledger)}")

    def check_one(lookup):
        for attempt in range(3):
            try:
                texts = fetch(lookup)
                break
            except (URLError, TimeoutError) as error:
                if attempt == 2:
                    raise RuntimeError(f"Unable to retrieve {lookup}") from error
                time.sleep(2 ** attempt)
        for row, quotes in assigned[lookup]:
            require(any(t.get("ref") == row["ref"] and t.get("category") == row["category"]
                        and (t.get("heVersionTitle") or "").strip() == row["edition"]
                        and (t.get("heLicense") or "-") == row["license"] and t.get("he")
                        and sha(clean(t["he"])) == row["sha256"]
                        and all(normalize(q) in normalize(t["he"]) for q in quotes)
                        for t in texts), f"Verify {row['id']} {row['ref']} at {lookup}")

    if online:
        with ThreadPoolExecutor(4) as pool:
            list(pool.map(check_one, assigned))
    return len(assigned)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--online", action="store_true")
    args = parser.parse_args()

    def load(name):
        return json.loads((HERE / f"beyond-{name}.json").read_text(encoding="utf8"))

    entries = load("commentary-additions")
    count = verify(entries, {**load("views-eh"), **load("views-cm")}, args.online)
    print(len(entries), "questions,", sum(len(r["sources"]) for r in entries.values()),
          "citations,", count, "lookups,", "texts checked" if args.online else "ledger checked")
