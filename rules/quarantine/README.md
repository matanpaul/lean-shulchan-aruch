# OC review ledger

[Every decision](../../results/consistency/oc/decisions.md) · [Comparison](../../results/consistency/oc/adjudicated.md) · [Inputs](oc.tsv)

This is an editorial overlay on the original OC clause breakdown. The normalized edition and original word offsets stay fixed. The ledger is keyed by siman, seif and one-based clause number. Each record carries the old rule hash, its semantic tag and a review rationale. The verifier rebuilds the original screening set from the edition and checks every address before generating Lean.

| Field | Interpretation |
|---|---|
| group | `held` belongs to the 544 original flags. A `companion` is a related repair outside that set. |
| decision | `retain` keeps a reading. `correct` substitutes a clause and semantic tag. `contextual` and `uncertain` stay outside active results. |
| layer | M indicates proposed body text, G a gloss or printed addition, ? unresolved attribution. Even a G label alone does not establish authorship. |
| guard and outcome | A dash leaves the original field unchanged. An underscore clears the guard, leaving a context-only statement. Otherwise use the [clause syntax](../README.md). |
| original_tag and corrected_tag | Reading, issue and result separated by slashes. Any changed result needs review against existing outcome annotations. |

The contextual category includes dependencies on a gloss, a body antecedent, a quoted authority or an editorial inference. It does not transfer any of these into the source. Use the quoted words and reasons to distinguish them. Printed citations refer to the local edition. This review does not independently authenticate the works cited there.

Run `python3 tools/adjudicate.py --write` to regenerate the reviewed Lean data, row decisions and scan. Run `make check-external` to verify them together with the historical reports, edition and external studies. The research view uses `ActionScan.lean` by default. `--legacy` reproduces the original, `--screened` the original blanket quarantine, and `--sukkah-priority` the historical priority experiment. These views are mutually exclusive.

`Details.lean` shows corrections by default. `--include-quarantined` adds explicitly labeled contextual and uncertain material. The machine command `dump` preserves the original row inventory for reproducibility and `dump-reviews` exports the status and edited fields for every decision. `ReviewAssumptions.lean` separately tests hypothetical exclusions for the four newly visible pairs.
