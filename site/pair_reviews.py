"""Expose checked pair annotations separately from the text and Lean conditions."""
import book_review as review


# Only the citation metadata for these four diagrams belongs in the initial payload.
DIAGRAMS = {
    "eh": {"50-1-1-4": ["defect_notice", "sofer", "haflaah"],
           "118-19-14-15": ["trustee", "case"],
           "164-6-1-6": ["tashbetz242", "meir", "bach156"]},
    "cm": {"410-16-1-5": ["combined", "side"]},
}


def export(books, info):
    result = {}
    for code in review.SUPPORTED:
        src = review.ROOT / "rules/commentary" / code
        sources = review.source_index(review.table(src / "sources.tsv", review.SOURCE))
        pairs = review.table(review.ROOT / "rules/review" / code / "pairs.tsv", review.PAIR)
        rows = review.bind(review.baseline(code), pairs,
                           review.table(src / "studies.tsv", review.STUDY), sources)
        if code == "eh":
            topics = list(review.table(src / "followup.tsv", review.KEY + " title analysis remaining sequence"))
            review.followup(rows, sources, topics)
            for topic in topics:
                key = tuple(int(topic[k]) for k in review.KEY.split())
                rows[key]["topic"] = topic
                rows[key]["scans"] = []
            for witness in review.table(src / "facsimiles.tsv", review.SCAN):
                rows[tuple(int(witness[k]) for k in review.KEY.split())]["scans"].append(witness)
        items = {}
        for key, row in sorted(rows.items()):
            s, k, a, b = key
            page = books[code][s-1][k-1]
            ident = "-".join(map(str, key))
            page.setdefault("reviews", []).append(ident)
            for n, side in [(a, "a"), (b, "b")]:
                clause = page["rows"][n-1]
                if clause.get("result") != row["result_"+side].replace("_", " "):
                    raise ValueError(f"Row mismatch in {code} {ident} at {n}")
            items[ident] = row
        info[code]["pairs"] = len(items)
        # Link to credited editions. Do not bundle the commentary text.
        refs = {sid: dict(ref=r["ref"], url=review.url(r["ref"]), edition=r["edition"],
                          category=r["category"]) for sid, r in sources.items()}
        diagrams = {}
        for ident, keys in DIAGRAMS[code].items():
            studies = items[ident]["studies"]
            diagrams[ident] = {k: list({refs[i]["ref"]: refs[i] for i in studies[k]["sources"].split()}.values())
                               for k in keys}
        info[code]["diagrams"] = diagrams
        result[code] = dict(rows=items, refs=refs)
    return dict(books=result, reasons=review.REASON, modes=review.VIA)
