# Reading a pair study

Open **Alerts** or **Context** from the book table in the [project guide](../../README.md). Look up the siman, seif and both one-based row numbers. Each study gives both source excerpts, the model's original labels, a proposed distinction in Hebrew and a short quotation with a link to its source. The questions concern the consistency of an AI-assisted research model. They do not establish practical rulings.

The two reports correspond exactly to `conflict` and `context_conflict` within one reading. A context comparison has at least one row with no encoded conditions. An empty list of conditions passes a Lean guard test vacuously. A clipped sentence may therefore match while its relevant premise sits in a preceding row. Always read the complete seif. Cross-reading differences, exclusions and questions of coverage belong to the original scan.

## Evidence and uncertainty

| Label | How to read it |
| --- | --- |
| פירוש מפורש · direct | The cited passage expressly gives the distinction or explanation. Its use as a condition in the model is editorial. |
| מובא בשם מקור אחר · reported | The text we checked reports another authority. The link and quotation belong to the intermediary. |
| יישום מוצע · inference | We are extending or comparing a source's argument. An analogous responsum may address different facts. |
| גבול הראיה · limit | The evidence leaves the proposed application uncertain. |
| פתוח · open | The central question remains open. This can also occur when a source expressly reports a doubt. |
| שיטות · opinion | Keep the interpretations separate. No vote or preference is implied. |

A response quoted through a commentary is identified in the note. A source categorized as `Responsa` in the evidence table is a passage from a responsum checked directly. This does not mean it rules on the exact combination represented by the scan. Some studies have commentary alone. Read the note for the boundary of each comparison.

## Reproduce the checks

Run from the repository root. The command processes the books present on the current branch. Use `--book eh` or `--book cm` for a single volume where available.

```sh
python3 tools/book_review.py --check
PYTHONPATH=tools python3 -m unittest test_book_review
lake build ShulchanAruch.Research.Interpretations
make check-external
```

The editable tables for each book code live in `rules/review/<code>/pairs.tsv` and `rules/commentary/<code>/{sources,studies}.tsv`. The second table of studies records additional readings and tests against responsa. Each source ID binds reference, category, edition, reported license, quotation and full passage digest. Each pair must match the two clause anchors, result labels, reading and issue in the registry. The audit rejects missing, duplicate or unrelated pairs, changed evidence and unused entries. Run `python3 tools/book_review.py --write` to regenerate the reports, `review.jsonl` and Lean witnesses after a reviewed edit.

The optional `python3 tools/book_review.py --check --online` retrieves the cited passages again from [Sefaria](https://www.sefaria.org/). The lookup column identifies the original API request. Source numbering in the citation can differ from the seif used for discovery. We strip HTML, decode entities, collapse whitespace within each text segment and join segments with a space before SHA-256 hashing the UTF-8 text. Quotations use that same normalized text. A changed default edition or removed link needs inspection. The offline checks verify evidence identities and associations without contacting Sefaria. Quoted texts retain the terms shown for their editions, including [CC BY](https://creativecommons.org/licenses/by/4.0/) and [CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/) where indicated. An unknown license is recorded as unknown.

`PairWitnesses.lean` replays the original input against both clauses for each reviewed pair. `ReviewCases.lean` tests additional hypotheses only for the explicit alerts, including negative cases and missing information. The Lean checks establish consequences of the specified conditions. They cannot certify historical attribution or decide between commentators. These modules are imported only through the research layer. The edition, original profiles and original scan remain unchanged.
