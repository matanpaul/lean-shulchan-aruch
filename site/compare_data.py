"""Serialize paired OC readings and complete Boolean examples from the repository scan."""

import json
from collections import defaultdict
from pathlib import Path

import commentary
import details
import experiments
import profiles
from consistency import matches, valuations
from compare_glosses import FACTS, RESULTS, GLOSSES

HERE = Path(__file__).resolve().parent


def copy_index():
    copy = {}
    for line in (HERE / 'compare_titles.txt').read_text(encoding='utf8').splitlines():
        if not line or line.startswith('#'):
            continue
        key, en, he, q_en, q_he, note = line.split('|')
        if key in copy or not all((en, he, q_en, q_he, note)):
            raise ValueError(f'Invalid comparison copy {key}')
        copy[key] = dict(title=dict(en=en, he=he), question=dict(en=q_en, he=q_he), english=note)
    return copy


def ref_link(s, k, ref):
    if (s, k, ref) in experiments.EXTRA:
        return dict(label='Kitzur, on “both together”', he=ref, url=experiments.EXTRA[s, k, ref])
    work, number = ref.rsplit(' ', 1)
    name = {
        'Mishnah Berurah': 'משנה ברורה',
        'Biur Halacha': 'ביאור הלכה',
        'Magen Avraham': 'מגן אברהם',
        'Turei Zahav on Shulchan Arukh, Orach Chayim': 'טורי זהב, אורח חיים',
        "Be'er HaGolah on Shulchan Arukh, Orach Chayim": 'באר הגולה, אורח חיים',
    }[work]
    return dict(label=ref, he=f'{name} {number}', url=commentary.url(ref))


def clauses(oc):
    # The main exporter already compared these rows with the checked Lean source.
    return {(s, k): [details.Clause(r['first'], r['last'], r['layer'], r['role'], r['when'],
                                    r['outcome'], ' '.join(page['text'].split()[r['first']-1:r['last']]))
                     for r in page['rows']]
            for s, chapter in enumerate(oc, 1) for k, page in enumerate(chapter, 1)}


def examples(address, rows, avoid, remaining):
    before = [r['when'] for r in rows]
    after = ['+'.join(filter(None, [r['when'], r['added']])) for r in rows]
    # Use the same input domain as tools/experiments.py. Include every fact in
    # each example, including facts introduced by restrictions on the other row.
    representatives = {}
    for fs in valuations(after + avoid):
        if any(matches(expr, fs) for expr in avoid):
            continue
        original = [matches(g, fs) for g in before]
        if not all(original):
            continue
        variant = [matches(g, fs) for g in after]
        if any(type(v) is not bool for v in (*fs.values(), *variant)):
            raise ValueError('Comparison UI expects fully specified Boolean inputs')
        # Select examples that fit the stated question. These editorial choices
        # do not change the model, domain check, or user-selectable inputs.
        if address == (111, 1) and fs['חול']:
            continue  # The question assumes a festival on Shabbat.
        if address == (204, 12) and not fs['וכל דבר שמערבין אותו לדבק']:
            continue  # The example asks about binding and flavor.
        representatives.setdefault(tuple(variant), dict(facts=fs, before=original, after=variant))
    if not representatives or ((True, True) in representatives) != remaining:
        raise ValueError(f'Pair differs from the published comparison: {before}')
    # Start with one surviving reading where possible and include a witness
    # where both survive whenever the repository finds one.
    order = [(True, False), (False, True), (True, True), (False, False)]
    if address in {(204, 12), (500, 3)}:
        order.insert(0, order.pop(2))
    return [representatives[out] for out in order if out in representatives]


def export(books):
    scan = [json.loads(line) for line in (experiments.REPORT / 'scan.jsonl').read_text().splitlines()]
    cases = experiments.read_experiments(scan, commentary.notes(commentary.index()))
    rows = clauses(books['oc'])
    tags = profiles.bind_tags(rows, profiles.RULES / 'oc.tsv', complete=True)
    ps = profiles.profiles(rows, tags, json.loads((profiles.RULES / 'oc.json').read_text()))
    if (experiments.TARGET.read_text() != experiments.lean(cases)
            or (experiments.REPORT / 'experiments.md').read_text() != experiments.render(cases, rows, ps)):
        raise ValueError('Stale OC comparisons. Refresh the consistency scan and reports first.')
    copy = copy_index()
    result = []
    for (s, k), case in cases.items():
        added = defaultdict(list)
        for ids, guard in case.additions:
            for n in ids:
                added[n].append(guard)
        avoid = [expr for expr, _ in ps[s, k].avoid]
        refs = [ref_link(s, k, ref) for ref in case.refs]
        for a, b in case.pairs:
            key = f'{s}-{k}-{a}-{b}'
            names = copy.pop(key)
            note = dict(en=names.pop('english'), he=case.explanation)
            pair_rows = []
            for n in (a, b):
                row = rows[s, k][n-1]
                translated = 'Liable' if s == 316 and row.outcome == 'חייב' else RESULTS[row.outcome]
                pair_rows.append(dict(n=n, excerpt=row.excerpt, gloss=GLOSSES[f'{s}-{k}-{n}'],
                                      outcome=dict(he=row.outcome, en=translated),
                                      when=row.guards, added='+'.join(added[n])))
            remaining = (a, b) in case.remaining
            states = examples((s, k), pair_rows, avoid, remaining)
            labels = {label: FACTS[label] for label in states[0]['facts']}
            result.append(dict(id=key, s=s, k=k, part='oc', pair=[a, b], basis=case.basis,
                               refs=refs, remaining=remaining, note=note, labels=labels,
                               rows=pair_rows, states=states, avoid=avoid, **names))
    if copy:
        raise ValueError(f'Unmapped comparison entries: {list(copy)}')
    print(len(result), 'paired reading experiments in', len(cases), 'OC passages')
    return result
