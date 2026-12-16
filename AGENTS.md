# Source attribution is mandatory

**A resolution supplied by a commentator should never silently become a ruling of the Shulchan Aruch itself.** Doing so would erase a meaningful distinction in the source material.

- Keep `import ShulchanAruch` and `Read.lean` limited to edition text, addresses, navigation and structural checks. The printed edition includes glosses and additions. Presence on the page does not establish authorship.
- Keep every parsed condition, outcome, inferred exception, priority, attribution and cross-reference downstream in research. Even a word-for-word match does not make a logical rule part of the source.
- Record the commentator, location, supporting text and whether a claim is direct, reported or our inference. Keep competing readings separate. External resolutions must be opt-in and must never overwrite the baseline. Preserve uncertainty when attribution cannot be established.
- Keep withheld rules traceable. Removing a rule or a coverage question does not resolve a conflict or fill a gap.
- Run `make check-external` before publishing changes. Never refresh the edition pins to make tests pass. A deliberate edition change requires separate review of the source, normalized text, full import closure, manifest and its digest in `tools/source_guard.py`.
