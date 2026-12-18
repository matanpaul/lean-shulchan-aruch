"""Offline editorial evidence for the opt-in reveal, separate from Lean outcomes."""
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

import check_beyond_sources
import beyond_ahs

HERE = Path(__file__).resolve().parent


def fingerprint(key, question, question_he, reason, summary, sources):
    """Bind the reviewed wording and ordered citations without copying full source texts."""
    payload = json.dumps([key, question, question_he, reason, summary, sources],
                         ensure_ascii=False, sort_keys=True, separators=(',', ':'))
    return hashlib.sha256(payload.encode('utf8')).hexdigest()


def unique_keys(pairs):
    result = {}
    for key, item in pairs:
        if key in result:
            raise ValueError(f"Duplicate commentary key {key}")
        result[key] = item
    return result


def load(name):
    return json.loads((HERE/name).read_text(encoding='utf8'), object_pairs_hook=unique_keys)


def bilingual(record, field='en'):
    return (isinstance(record.get(field), str) and re.search('[A-Za-z]', record[field])
            and isinstance(record.get('he'), str) and re.search('[א-ת]', record['he']))


def attach(notes, questions):
    reviews = load('beyond-commentary.json')
    additions = load('beyond-commentary-additions.json')
    if set(reviews) & set(additions) or len(additions) != 70:
        raise ValueError("Check the Even HaEzer and Choshen Mishpat question IDs")
    reviews.update(additions)
    if set(reviews) != set(questions) or len(questions) != 213:
        raise ValueError("Commentary must cover all 213 Beyond the Example questions")
    views = {}
    for part in ('oc', 'yd', 'eh', 'cm'):
        for key, positions in load(f'beyond-views-{part}.json').items():
            if (key not in reviews or notes[key]['part'] != part
                    or not isinstance(positions, list) or len(positions) < 2):
                raise ValueError(f"Check competing readings for {key}")
            views[key] = positions

    followups = load('beyond-followup.json')
    if set(followups) != {key for key, item in additions.items() if item['cat'] == 'R'}:
        raise ValueError("Follow up each related-only EH and CM question exactly once")

    def validate(key, item, positions, scans=None):
        note = notes[key]
        sources = item['sources']
        digest = fingerprint(key, note['en'], note['he'], note['reason'], note['paraphrase'], sources + (scans or []))
        if digest != item.pop('evidenceSha256'):
            raise ValueError(f"Question, reason or citation changed at {key}. Review the evidence.")
        if (set(item) != {'cat', 'en', 'he', 'sources'} or not bilingual(item)
                or item['cat'] not in ('D', 'G', 'R') or not isinstance(sources, list) or not sources):
            raise ValueError(f"Incomplete commentary at {key}")
        for source in sources:
            url = urlsplit(source['url'])
            if (set(source) != {'ref', 'he', 'quote', 'url'} or not bilingual(source, 'ref')
                    or url.scheme != 'https' or url.netloc not in {'www.sefaria.org', 'www.idf.il', 'baishavaad.org'}
                    or not url.path.strip('/') or not re.search('[א-ת]', source['quote'])):
                raise ValueError(f"Check commentary citation for {key}")
        item['views'] = positions
        for view in item['views']:
            if (set(view) != {'source', 'en', 'he', 'kind', 'quote'} or not bilingual(view)
                    or type(view['source']) is not int or not 0 <= view['source'] < len(sources)
                    or view['kind'] not in ('direct', 'reported') or not re.search('[א-ת]', view['quote'])):
                raise ValueError(f"Check viewpoint attribution for {key}")

    for key, item in reviews.items():
        validate(key, item, views.get(key, []))
        notes[key]['review'] = item
    check_beyond_sources.verify(additions, views)

    def extend(updates, ledger, min_scans=0):
        for key, update in updates.items():
            positions = update.pop('views', [])
            if not isinstance(positions, list) or len(positions) == 1:
                raise ValueError(f"Check competing readings in the follow-up for {key}")
            scans = update.pop('scans', [])
            print_note = update.pop('printNote', {})
            validate(key, update, positions, scans)
            if min_scans:
                if not bilingual(print_note) or len(scans) < min_scans:
                    raise ValueError(f"Missing print comparison at {key}")
                check_beyond_sources.check_scans(scans)
                update.update(scans=scans, printNote=print_note)
            elif scans or print_note:
                raise ValueError(f"Unexpected print evidence at {key}")
            prior = notes[key]['review']
            refs = [s['ref'] for s in prior['sources'] + update['sources']]
            if len(refs) != len(set(refs)):
                raise ValueError(f"Duplicate citation in follow-up for {key}")
        check_beyond_sources.verify(updates, {k: v['views'] for k, v in updates.items()},
                                    ledger_name=ledger)

        # Keep each earlier reading with its own range of source indices.
        for key, update in updates.items():
            prior = notes[key]['review']
            offset = len(prior['sources'])
            history = dict(en=prior['en'], he=prior['he'], cat=prior['cat'], sourceCount=offset,
                           previous=prior.get('previous'))
            notes[key]['review'] = dict(
                update, previous=history, sources=prior['sources'] + update['sources'],
                views=prior['views'] + [dict(v, source=v['source'] + offset) for v in update['views']])

    extend(followups, 'beyond-followup-sources.tsv')
    printed = load('beyond-print-review.json')
    if set(printed) != {key for key, item in followups.items() if item['cat'] == 'R'}:
        raise ValueError("Check print evidence for each remaining question")
    extend(printed, 'beyond-print-sources.tsv', min_scans=2)

    revisited = load('beyond-oc-yd-review.json')
    expected = {key for key, review in reviews.items()
                if key not in additions and review['cat'] == 'R'}
    if set(revisited) != expected or len(expected) != 72:
        raise ValueError("Check all 72 related-only OC and YD readings")
    extend(revisited, 'beyond-oc-yd-sources.tsv', min_scans=1)

    beyond_ahs.attach(notes, questions, load, bilingual)

    # A closer comparison can leave a narrower question open even when
    # the original variation has already received an explicit reply.
    focus = load('beyond-focus.json')
    if set(focus) != beyond_ahs.FOCUS:
        raise ValueError("Check the five focused research questions")
    for key, entry in focus.items():
        note = notes[key]
        items = entry['sources'] + entry['prints']
        digest = fingerprint(key, note['en'], note['he'], note['reason'],
                             note['paraphrase'], items + entry['views'])
        if not bilingual(entry) or digest != entry['evidenceSha256']:
            raise ValueError(f"Review the focused evidence at {key}")
        for src in items:
            if not bilingual(src, 'ref') or not re.search('[א-ת]', src['quote']):
                raise ValueError(f"Check the focused citation at {key}")
        if any(not s['url'].startswith('https://www.sefaria.org/') for s in entry['sources']):
            raise ValueError(f"Check the text link at {key}")

    check_beyond_sources.verify_focus(focus)
    for key, entry in focus.items():
        review = notes[key]['review']
        sources = review['sources']
        review['focus'] = dict(en=entry['en'], he=entry['he'], request=entry['request'],
                               start=len(sources))
        sources.extend(entry['prints'] + entry['sources'])
        if key == 'yd-190-28':
            witness = load('beyond-ahs-volumes.json')['yd2']
            source = next(s for s in entry['sources'] if s['ref'] == "Arukh HaShulchan, Yoreh De'ah 190:35")
            source['printUrl'] = witness['url'] + '#page=82'
        indices = {s['ref']: i for i, s in enumerate(sources)}
        if len(indices) != len(sources):
            raise ValueError(f"Repeated source at {key}")
        for view in entry['views']:
            index = indices[view.pop('ref')]
            if (view['kind'] not in ('direct', 'reported') or not bilingual(view)
                    or view['quote'] != sources[index]['quote']):
                raise ValueError(f"Verify the attribution at {key}")
            review['views'].append(dict(view, source=index))
