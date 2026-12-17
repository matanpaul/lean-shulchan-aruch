"""Offline editorial evidence for the opt-in reveal, separate from Lean outcomes."""
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

import check_beyond_sources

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

    def validate(key, item, positions):
        note = notes[key]
        sources = item['sources']
        digest = fingerprint(key, note['en'], note['he'], note['reason'], note['paraphrase'], sources)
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

    for key, update in followups.items():
        positions = update.pop('views', [])
        if not isinstance(positions, list) or len(positions) == 1:
            raise ValueError(f"Check competing readings in the follow-up for {key}")
        validate(key, update, positions)
        refs = [s['ref'] for s in additions[key]['sources'] + update['sources']]
        if len(refs) != len(set(refs)):
            raise ValueError(f"Duplicate citation in follow-up for {key}")
    check_beyond_sources.verify(followups, {k: v['views'] for k, v in followups.items()},
                                ledger_name='beyond-followup-sources.tsv')

    # Both rounds use local, zero-based indices. Preserve the old sources and
    # shift only the new positions when assembling the combined reading.
    for key, update in followups.items():
        prior = additions[key]
        offset = len(prior['sources'])
        notes[key]['review'] = dict(
            update, previous=dict(en=prior['en'], he=prior['he'], sourceCount=offset),
            sources=prior['sources'] + update['sources'],
            views=prior['views'] + [dict(v, source=v['source'] + offset) for v in update['views']])
