"""Compile independent, opt-in Lean comparisons for ten existing questions."""
import json
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
TRACES = HERE / "traces"
ORDER = ("oc-55-16", "oc-197-2", "oc-671-2", "oc-630-9", "yd-110-3",
         "yd-286-6", "eh-31-3", "cm-232-1", "cm-227-12", "cm-363-7")
KINDS = ("gemara", "rishon", "bridge", "code", "later")


def letters(text):
    return re.sub("[^א-ת0-9]", "", unicodedata.normalize("NFD", text))


def check_text(pair, key):
    if not (isinstance(pair, list) and len(pair) == 2 and
            all(isinstance(t, str) and t.strip() for t in pair)):
        raise ValueError(f"{key} needs English and Hebrew")


def compile_case(key, passage):
    case = json.loads((TRACES / (key + ".json")).read_text(encoding="utf8"))
    if case["id"] != key or len(case["models"]) != 2 or len(case["scenarios"]) < 3:
        raise ValueError(f"Check models and scenarios for {key}")
    for name in ("title", "question", "predicate", "discovery", "limit"):
        check_text(case[name], f"{key}.{name}")
    for pair in case["models"] + case["scenarios"]:
        check_text(pair, key)
    kinds = [s["kind"] for s in case["sources"]]
    if (not set(kinds) <= set(KINDS) or not {"gemara", "rishon", "code"} <= set(kinds)
            or not kinds.index("gemara") < kinds.index("rishon") < kinds.index("code")):
        raise ValueError(f"Incomplete source chain for {key}")
    for source in case["sources"]:
        for field in ("ref", "note"):
            check_text(source[field], key)
        link = urlsplit(source["url"])
        excerpt = letters(source["quote"])
        if link.scheme != "https" or not link.hostname or not excerpt:
            raise ValueError(f"Missing primary text or link in {key}")
        if source["kind"] == "code" and excerpt not in letters(passage):
            raise ValueError(f"Check edition wording in {key}: {source['quote']}")
    path = TRACES / (key + ".lean")
    code = path.read_text(encoding="utf8")
    if (not re.search(r"(?m)^theorem ", code) or re.search(r"\b(sorry|admit|axiom)\b", code)
            or not code.strip().endswith("#eval results")):
        raise ValueError(f"Check proof in {key}")
    run = subprocess.run(["lean", str(path)], cwd=HERE.parent, check=True,
                         text=True, stdout=subprocess.PIPE)
    # Parse only Lean's printed List (Bool × Bool), never evaluate arbitrary text.
    output = re.sub(r"\s+", "", run.stdout)
    pair = r"\((true|false),(true|false)\)"
    if not re.fullmatch(r"\[" + pair + r"(," + pair + r")*\]", output):
        raise ValueError(f"Unexpected Lean output for {key}: {run.stdout}")
    results = [[a == "true", b == "true"] for a, b in re.findall(pair, output)]
    if len(results) != len(case["scenarios"]) or not any(a != b for a, b in results):
        raise ValueError(f"Missing comparison or separating case for {key}")
    return dict(case, results=results, lean=code)


def combined(studies):
    # Reuse the two checked predicates verbatim. The generated file can
    # also be run by itself after downloading it from the gallery.
    modules = []
    for name, key in (("Court", "oc-55-16"), ("Table", "oc-197-2")):
        code = next(s["lean"] for s in studies if s["id"] == key)
        modules.append(f"namespace {name}\n{code.split('#eval results')[0]}end {name}\n")
    modules.append((TRACES / "thresholds.lean").read_text(encoding="utf8"))
    code = "\n".join(modules)
    run = subprocess.run(["lean", "--stdin"], cwd=HERE.parent, input=code,
                         text=True, stdout=subprocess.PIPE, check=True)
    choices = json.loads(run.stdout)
    if choices != [[6, 7, 8, 9], [6], [7]]:
        raise ValueError("Recheck the joint threshold comparison")
    return dict(lean=code, choices=choices)


def export(books, questions):
    if set(ORDER) - set(questions):
        raise ValueError("Every trace must have an existing Beyond the Example question")
    studies = []
    for key in ORDER:
        part, s, k = key.split("-")
        page = books[part][int(s)-1][int(k)-1]
        studies.append(compile_case(key, page["text"]))
    print(f"{len(studies)} source traces, {sum(len(c['results']) for c in studies)} Lean comparisons")
    return dict(studies=studies, comparison=combined(studies))
