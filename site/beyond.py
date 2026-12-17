"""Verify each editorial note against the pinned source and replay the paired Lean tests."""
import ast
import csv
from pathlib import Path
import subprocess

import beyond_commentary

HERE = Path(__file__).resolve().parent


def export(books):
    replay = subprocess.run(["lake", "env", "lean", "site/beyond.lean"], cwd=HERE.parent,
                            text=True, stdout=subprocess.PIPE, check=True)
    inputs = {line.split('"')[1]: line.strip().rstrip(',')
              for line in (HERE/'beyond.lean').read_text().splitlines()
              if line.strip().startswith('⟨"')}
    probes = {}
    for line in replay.stdout.splitlines():
        ref, a, before, b, after = ast.literal_eval(line)
        part, loc = ref.lower().split()
        key = part + '-' + loc.replace(':', '-')
        if not before or after or a == b or key in probes:
            raise ValueError(f"Review the paired tests for {ref}")
        probes[key] = dict(values=[a, b], results=[before, after], source=inputs[ref])
    if len(probes) != 10:
        raise ValueError("Missing Beyond the Example tests")

    summaries = {}
    for line in (HERE/'beyond-reasons.txt').read_text().splitlines():
        ref, summary = line.split('|')
        if ref in summaries or not summary.strip():
            raise ValueError(ref)
        summaries[ref] = summary
    notes = {}
    questions = []
    with (HERE/'beyond.tsv').open(encoding='utf8') as f:
        for x in csv.DictReader(f, delimiter='\t'):
            part, s, k, i = x['part'], int(x['siman']), int(x['seif']), int(x['row'])-1
            key = f"{part}-{s}-{k}"
            page = books[part][s-1][k-1]
            row = page['rows'][i]
            reason = ' '.join(page['text'].split()[row['first']-1:row['last']])
            if (key in notes or min(s, k) < 1 or i < 0 or row['role'] != 'reason'
                    or row['layer'] != x['layer'] or reason != x['reason']
                    or x['category'] not in ('N', 'A', 'E', 'P', 'R')
                    or not x['he'].strip() or not x['en'].strip()):
                raise ValueError(f"Check the review for {key}")
            note = dict(id=key, part=part, s=s, k=k, i=i, reason=reason, cat=x['category'],
                        en=x['en'], he=x['he'], stage=int(x['stage']))
            if note['cat'] in ('N', 'A'):
                note['paraphrase'] = summaries.pop(f"{part}{s}.{k}:{i+1}")
                questions.append(key)
            if x['category'] == 'P':
                note['links'] = []
                for ref in x['parallels'].split():
                    other = ref[:2]
                    siman, seif = map(int, ref[2:].split('.'))
                    if min(siman, seif) < 1 or not books[other][siman-1][seif-1]['text']:
                        raise ValueError(ref)
                    note['links'].append(dict(part=other, s=siman, k=seif))
                if not note['links']:
                    raise ValueError(f"Missing parallel for {key}")
            if key in probes:
                note['test'] = probes[key]
            notes[key] = note
    if summaries or len(notes) != 1341 or sum(x['stage'] == 2 for x in notes.values()) != 1227:
        raise ValueError("Incomplete or stale review")
    if not set(probes).issubset(questions):
        raise ValueError("Missing question for a Lean test")
    beyond_commentary.attach(notes, questions)
    print(len(notes), "reviewed passages,", len(questions), "questions,", len(probes), "Lean pairs")
    return list(notes.values()), questions
