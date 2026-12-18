"""Audit the new Beyond the Example citations and optionally retrieve each Hebrew text."""
import argparse
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import sys
import time
from urllib.error import URLError
from urllib.request import Request, urlopen

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
from book_review import clean, fetch, require, sha, table

FIELDS = "id position ref category lookup edition license sha256"


def normalize(text):
    return " ".join(re.sub("[\u0591-\u05c7]", "", clean(text)).split())


SCAN = "https://baishavaad.org/wp-content/uploads/2021/10/MM-Loans-Bankruptcy-final-PART3.pdf"


def check_scans(scans, online=False):
    """A file digest checks identity only. Read the indicated page to check the quote."""
    files = {}
    for scan in scans:
        url = scan['url']
        require(set(scan) == {'en', 'he', 'quote', 'url', 'sha256'}
                and re.search('[A-Za-z]', scan['en']) and re.search('[א-ת]', scan['he'])
                and re.search('[א-ת]', scan['quote']) and re.fullmatch('[0-9a-f]{64}', scan['sha256'])
                and (re.fullmatch(r'https://iiif\.nli\.org\.il/IIIFv21/FL[0-9]+/full/max/0/default\.jpg', url)
                     or re.fullmatch(r'https://upload\.wikimedia\.org/wikipedia/commons/[a-f0-9]/[a-f0-9]{2}/[A-Za-z0-9_%-]+\.pdf#page=[1-9][0-9]*', url)),
                f"Invalid printed witness {url}")
        path = url.split('#')[0]
        require(files.setdefault(path, scan['sha256']) == scan['sha256'], f"Digest mismatch at {url}")
    if online:
        for path, expected in files.items():
            digest = hashlib.sha256()
            request = Request(path, headers={
                'User-Agent': 'LeanShulchanAruchResearch/1.0 (https://github.com/matanpaul/lean-shulchan-aruch)'})
            with urlopen(request, timeout=90) as response:
                for block in iter(lambda: response.read(1024 * 1024), b''):
                    digest.update(block)
            require(digest.hexdigest() == expected, f"Recheck the printed reference at {path}")


def matches_paragraph(row, hebrew):
    text = clean(hebrew)
    if sha(text) == row["sha256"]:
        return True
    # The linked and direct Sefaria texts now spell the name in the
    # Yerushalmi citation אליא. Keep the reviewed fingerprint and require
    # an exact match to the rest of the paragraph, including our excerpt.
    return (row["id"] == "yd-300-4"
            and row["ref"] == "Turei Zahav on Shulchan Arukh, Yoreh De'ah 300:10"
            and sha(text.replace("מודה רבי אליא דילבש", "מודה רבי חליא דילבש", 1)) == row["sha256"])


def verify(reviews, voices, online=False, ledger_name="beyond-sources.tsv", print_types=None):
    ledger = {}
    for row in table(HERE / ledger_name, FIELDS):
        key = row["id"], int(row["position"])
        require(key not in ledger and re.fullmatch("[0-9a-f]{64}", row["sha256"]),
                f"Duplicate or invalid evidence at {key}")
        ledger[key] = row
    assigned = defaultdict(list)
    for key, item in reviews.items():
        types = set((print_types or {}).get(key, []))
        for i, source in enumerate(item["sources"]):
            row = ledger.pop((key, i))
            require(row["ref"] == source["ref"], f"Reference changed at {key} source {i}")
            quotes = [source["quote"]] + [v["quote"] for v in voices.get(key, []) if v["source"] == i]
            if row["lookup"] == "scan/mishpetei-hatorah":
                require(source["url"] == SCAN + "#page=11", "Check the printed Mishpetei HaTorah citation")
            types.add(row["category"])
            source.update(category=row["category"], edition=row["edition"], license=row["license"])
            assigned[row["lookup"]].append((row, quotes))
        # The v3 category for Rashash and Shita Mekubetzet is Talmud.
        commentary = {"Commentary", "Quoting Commentary"}
        if print_types is not None:
            commentary.add("Talmud")
        require("Responsa" in types and types.intersection(commentary),
                f"Missing commentary or responsum at {key}")
    require(not ledger, f"Unassigned sources {list(ledger)}")

    def check_one(lookup):
        for attempt in range(3):
            try:
                if lookup == "scan/mishpetei-hatorah":
                    # Image-only pages. The quote was transcribed manually from pp. 178–179.
                    with urlopen(SCAN, timeout=60) as response:
                        digest = hashlib.sha256(response.read()).hexdigest()
                    require(all(row["sha256"] == digest for row, _ in assigned[lookup]),
                            "Mishpetei HaTorah scan changed, recheck the printed pages")
                    return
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
                        and matches_paragraph(row, t["he"])
                        and all(normalize(q) in normalize(t["he"]) for q in quotes)
                        for t in texts), f"Verify {row['id']} {row['ref']} at {lookup}")

    if online:
        with ThreadPoolExecutor(4) as pool:
            list(pool.map(check_one, assigned))
    return len(assigned)


def verify_focus(entries, online=False, scans=False, pool_pdf=None):
    """The short print extracts supplement, but never replace, the digital ledger."""
    types = {}
    for key, entry in entries.items():
        types[key] = set()
        for witness in entry["prints"]:
            url = witness["url"]
            require(re.fullmatch(r"https://(?:drive\.google\.com|beinenu\.com|din\.org\.il|firebasestorage\.googleapis\.com)/.+", url)
                    and re.fullmatch("[0-9a-f]{64}", witness["sha256"])
                    and witness["category"] in ("Commentary", "Responsa")
                    and re.search("[א-ת]", witness["quote"]), f"Check print source at {key}")
            types[key].add(witness["category"])
            if scans:
                drive = re.fullmatch(r"https://drive\.google\.com/file/d/([A-Za-z0-9_-]+)/view", url)
                if drive:
                    url = "https://drive.google.com/uc?id=" + drive[1] + "&export=download"
                if url.startswith("https://beinenu.com/") and pool_pdf:
                    contents = pool_pdf.read_bytes()
                else:
                    request = Request(url.split("#")[0], headers={
                        "User-Agent": "LeanShulchanAruchResearch/1.0 (https://github.com/matanpaul/lean-shulchan-aruch)"})
                    with urlopen(request, timeout=60) as stream:
                        contents = stream.read()
                require(hashlib.sha256(contents).hexdigest() == witness["sha256"],
                        f"Check printed source at {url}")
    return verify(entries, {}, online, "beyond-focus-sources.tsv", types)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--online", action="store_true")
    parser.add_argument("--scans", action="store_true",
                        help="download and hash the additional print files (over 1.9 GB)")
    parser.add_argument("--pool-pdf", type=Path, help="Downloaded Beinenu 68396 for --scans")
    parser.add_argument("--heatid-pdf", type=Path, help="Complete 160-page HebrewBooks 38169 scan")
    args = parser.parse_args()

    def load(name):
        return json.loads((HERE / f"beyond-{name}.json").read_text(encoding="utf8"))

    followup = load("followup")
    printed = load("print-review")
    revisited = load("oc-yd-review")
    scans = [s for group in (printed, revisited) for entry in group.values() for s in entry["scans"]]
    check_scans(scans, args.scans)
    print(len(scans), "print references,", "files checked" if args.scans else "metadata checked")
    for entries, voices, ledger in (
        (load("commentary-additions"), {**load("views-eh"), **load("views-cm")}, "beyond-sources.tsv"),
        (followup, {k: v.get("views", []) for k, v in followup.items()}, "beyond-followup-sources.tsv"),
        (printed, {k: v.get("views", []) for k, v in printed.items()}, "beyond-print-sources.tsv"),
        (revisited, {k: v.get("views", []) for k, v in revisited.items()}, "beyond-oc-yd-sources.tsv"),
    ):
        count = verify(entries, voices, args.online, ledger)
        print(len(entries), "questions,", sum(len(r["sources"]) for r in entries.values()),
              "citations,", count, "lookups,", "sources checked" if args.online else "ledger checked")

    import beyond_ahs
    ahs = load("ahs")
    chapters = beyond_ahs.check(ahs, load("ahs-volumes"), args.online, args.scans)
    print(len(ahs), "Arukh HaShulchan reviews,", chapters, "chapters")
    ladder = load("ladder")
    beyond_ahs.check_ladder(ladder, args.scans)
    if args.heatid_pdf:
        require(hashlib.sha256(args.heatid_pdf.read_bytes()).hexdigest() == ladder["heatid"]["volumeSha256"],
                "Recheck the full Zeraim III scan")
        print("HeAtid Zeraim III, complete scan verified")
    focused = load("focus")
    count = verify_focus(focused, args.online, args.scans, args.pool_pdf)
    print(len(focused), "focused readings,", count, "lookups")
