.PHONY: check generate consistency

check:
	python3 tools/source_guard.py
	python3 tools/generate.py
	python3 tools/orach.py
	python3 tools/details.py
	python3 tools/details.py --part yd
	python3 tools/details.py --additional
	python3 tools/profiles.py
	python3 tools/adjudicate.py --verify-ledger
	python3 -m unittest discover -s tools
	lake build ShulchanAruch ShulchanAruch.Research.Interpretations
	lake env lean --run Read.lean oc 1 6
	lake env lean --run Orach.lean 633 8 1 9
	lake env lean --run Orach.lean 55 16 1 yes yes 9 1
	lake env lean --run Orach.lean 437 1 2 yes yes
	lake env lean --run Details.lean 671 2 --body 'לילה=3'
	lake env lean --run Compare.lean 90 12 'כשיוצא מבית הכנסת=כן' 'לדבר מצווה=כן' 'הולך לבית המדרש ללמוד=כן'
	lake env lean --run Details.lean yd 98 2 --matches 'מין במינו=כן' 'נשפך=כן' 'אפשר לשער=לא' 'נודע שרובו היתר=כן'
	lake env lean Checks.lean
	lake env lean ShulchanAruch/Research/Distress.lean
	lake env lean ShulchanAruch/Research/TorahBlessing.lean
	python3 tools/research_sources.py --check
	python3 tools/check.py
	python3 tools/consistency.py --check
	python3 tools/review.py --check
	python3 tools/expanded_review.py
	python3 tools/commentary.py --check
	python3 tools/experiments.py
	python3 tools/competition.py --check
	python3 tools/refinements.py --check
	python3 tools/dimensions.py --check
	python3 tools/provenance.py --check
	python3 tools/print_audit.py --check
	python3 tools/screen_scan.py --check
	python3 tools/adjudicate.py --check
	lake env lean --run ReviewAssumptions.lean
	python3 tools/yoreh_commentary.py --check
	python3 tools/yoreh_refinements.py --check
	python3 tools/book_review.py --check

.PHONY: external check-external
external:
	python3 tools/external.py --write

check-external: check
	python3 tools/external.py --check
	PYTHONPATH=tools python3 -m unittest discover -s tests/external

generate:
	python3 tools/source_guard.py
	python3 tools/generate.py --write
	python3 tools/orach.py --write
	python3 tools/details.py --write
	python3 tools/details.py --part yd --write
	python3 tools/details.py --additional --write
	$(MAKE) consistency

consistency:
	python3 tools/profiles.py --write
	python3 tools/adjudicate.py --generate-lean
	python3 tools/consistency.py --write
	python3 tools/review.py --write
	python3 tools/expanded_review.py --write
	python3 tools/commentary.py --write
	python3 tools/experiments.py --write
	python3 tools/competition.py --write
	python3 tools/refinements.py --write
	python3 tools/dimensions.py --write
	python3 tools/provenance.py --write
	python3 tools/print_audit.py --write
	python3 tools/screen_scan.py --write
	python3 tools/adjudicate.py --write
	python3 tools/yoreh_commentary.py --write
	python3 tools/yoreh_refinements.py --write
	python3 tools/book_review.py --write
