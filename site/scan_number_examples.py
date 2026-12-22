"""Read-only OC candidate search suggested by Ohav Ben Yanai in issue #1.

Look for a numeral in a se'if and a possible extension or restriction in an
excerpt already linked to it. The comment may address a different clause,
report another view, or negate the marker. Inspect each candidate in context.
"""
import csv
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

SITE = Path(__file__).resolve().parent
sys.path.insert(0, str(SITE.parent / "tools"))
import corpus

# A deliberately bounded vocabulary. Single-letter numerals, prefixes and
# abbreviations are ambiguous. Skip the chapter heading and its se'if count.
HEADING = re.compile(r"^[^:]*?סעי(?:ף אחד|פים|פי')\s*:")
NUMBER = re.compile(
    r"""(?<![א-ת"'\d])[ובכלמשה]{0,2}(?:אחד|אחת|שנ(?:י|ים|יים)|שת(?:י|ים|יים)|"""
    r"""שלו?ש[הת]?|ארבע[הת]?|חמ[י]?ש[הת]?|שש[הת]?|שבע[הת]?|שמונ[הת]|תשע[הת]?|"""
    r"""עשר[הת]?|עשרים|שלשים|שלושים|ארבעים|חמשים|חמישים|מאה|מאתים|מאתיים|"""
    r"""אלף|אלפים|[א-י]'|\d+)(?![א-ת"'\d])"""
)
MARKER = re.compile(r'(?<![א-ת])[ודכשב]{0,2}(?:ה"ה|הוא הדין|דוו?קא)(?![א-ת])')


def tokens(pattern, text):
    plain = re.sub(r"[\u0591-\u05bd\u05c1\u05c2]", "", text)
    plain = plain.translate(str.maketrans({"״": '"', "׳": "'", "’": "'"}))
    return " ".join(dict.fromkeys(pattern.findall(plain)))


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def excerpts():
    """Use source excerpts and attributed views, skipping scans of the code."""
    volumes = read(SITE / "beyond-ahs-volumes.json")
    reviews = read(SITE / "beyond-commentary.json")
    for path in sorted(SITE.glob("beyond-*.json")):
        for key, entry in read(path).items():
            if not re.fullmatch(r"oc-\d+-\d+", key):
                continue
            # Positions in beyond-views-oc refer to beyond-commentary by index.
            if isinstance(entry, list):
                entry = {"sources": reviews[key]["sources"], "views": entry}
            sources = entry["sources"] + entry.get("prints", [])
            for src in sources:
                if "volume" in src:
                    ref = "Arukh HaShulchan " + src["ref"]
                    url = volumes[src["volume"]]["url"] + "#page=" + str(src["page"])
                else:
                    ref, url = src["ref"], src["url"]
                yield key, ref, src["quote"], url
            for view in entry.get("views", []):
                src = (sources[view["source"]] if "source" in view else
                       next(s for s in sources if s["ref"] == view["ref"]))
                yield key, src["ref"], view["quote"], src["url"]
    for path in sorted((SITE / "traces").glob("oc-*.json")):
        for src in read(path)["sources"]:
            if src["kind"] in {"rishon", "bridge", "later"}:
                yield path.stem, src["ref"][0], src["quote"], src["url"]


def main():
    linked = defaultdict(set)
    for key, ref, quote, url in excerpts():
        linked[key].add((ref, quote, url))
    out = csv.writer(sys.stdout, delimiter="\t", lineterminator="\n")
    out.writerow(("seif", "number_candidates", "source", "markers", "quote", "url"))
    total = numbers = paired = hits = passages = 0
    for chapter, rows in enumerate(corpus.book("oc", fetch=False), 1):
        for n, row in enumerate(rows, 1):
            total += 1
            key = f"oc-{chapter}-{n}"
            text = corpus.plain(row)
            if n == 1:
                text = HEADING.sub("", text)
            terms = tokens(NUMBER, text)
            if not terms:
                continue
            numbers += 1
            if key not in linked:
                continue
            paired += 1
            found = False
            for ref, quote, url in sorted(linked[key]):
                markers = tokens(MARKER, quote)
                if markers:
                    out.writerow((key, terms, ref, markers, quote, url))
                    hits += 1
                    found = True
            passages += found
    print(f"OC passages: {total} | with linked excerpts: {len(linked)} | "
          f"with possible numerals: {numbers} | with both: {paired}\n"
          f"Review candidates: {hits} excerpts across {passages} passages. "
          f"Unknown: {numbers - paired} possible numerical passages lack excerpts, "
          f"{paired - passages} have no marker in the selected excerpts.\n"
          "Lexical matches only. No match does not rule out a discussion.",
          file=sys.stderr)


if __name__ == "__main__":
    main()
