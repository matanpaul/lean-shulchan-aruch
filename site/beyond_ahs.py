"""Independent Arukh HaShulchan readings and links to their printed witnesses."""
from collections import defaultdict
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import re
import time
from urllib.error import URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from check_beyond_sources import check_scans, clean, require, sha

BOOK = {'oc': 'Orach Chaim', 'yd': "Yoreh De'ah", 'eh': 'Even HaEzer', 'cm': 'Choshen Mishpat'}
FOCUS = {'oc-339-2', 'yd-190-28', 'yd-201-71', 'yd-286-6', 'yd-331-89'}
STRENGTH = 'RGD'


def address(ref):
    part, chapter, paragraph = ref.split('-')
    title = 'Arukh_HaShulchan,_' + BOOK[part].replace(' ', '_')
    return quote(title + '.' + chapter), int(paragraph)


def check(entries, volumes, online=False, scans=False):
    """Check transcription and scan independently, allowing for different editions."""
    by_chapter = defaultdict(list)
    files = {}
    for key, entry in entries.items():
        require(entry['sources'] and entry['cat'] in tuple(STRENGTH), f"Missing AHS review {key}")
        for src in entry['sources']:
            volume = src['volume']
            book = volumes[volume]
            require(re.fullmatch(r'(oc|yd|eh|cm)-[1-9]\d*-[1-9]\d*', src['ref'])
                    and src['ref'][:2] == volume[:2] and src['column'] in ('l', 'r', 'both')
                    and type(src['page']) is int and 1 <= src['page'] <= book['pages']
                    and re.search('[א-ת]', src['quote']) and src['license'] and src['edition']
                    and re.fullmatch('[0-9a-f]{64}', src['sha256']), f"Bad AHS citation {key}")
            chapter, paragraph = address(src['ref'])
            by_chapter[chapter].append((paragraph, src))
            files[volume] = dict(en=BOOK[volume[:2]], he='ערוך השולחן',
                                 quote=src['quote'], sha256=book['sha256'],
                                 url=book['url']+'#page='+str(src['page']))
    require(set(files) == set(volumes), 'Unexpected AHS volume list')
    check_scans(files.values(), scans)

    def fetch_chapter(chapter):
        for attempt in range(3):
            try:
                url = 'https://www.sefaria.org/api/v3/texts/' + chapter + '?version=hebrew'
                with urlopen(url, timeout=45) as stream:
                    version = json.load(stream)['versions'][0]
                break
            except (URLError, TimeoutError):
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)
        for paragraph, src in by_chapter[chapter]:
            passage = clean(version['text'][paragraph-1])
            require(version['versionTitle'] == src['edition'] and version['license'] == src['license']
                    and sha(passage) == src['sha256'] and src['quote'] in passage,
                    f"Recheck the edition and excerpt at {src['ref']}")

    if online:
        with ThreadPoolExecutor(5) as pool:
            list(pool.map(fetch_chapter, by_chapter))
    return len(by_chapter)


def check_ladder(record, scans=False):
    """The printed discussion belongs to later writers, independent of the referral."""
    require(record['id'] == 'yd-331-89' and record['cat'] == 'D', 'Check ladder discussion')
    docs = {}
    for src in record['sources']:
        match = re.fullmatch(r'https://drive.google.com/file/d/([A-Za-z0-9_-]+)/view', src['url'])
        require(match and src['page'] > 0 and re.search('[א-ת]', src['quote']), 'Bad ladder citation')
        docs['https://drive.google.com/uc?id='+match[1]+'&export=download'] = src['sha256']
    volume = record['heatid']
    excerpt = Path(__file__).parent / 'src' / 'heatid-zeraim-iii.pdf'
    require(hashlib.sha256(excerpt.read_bytes()).hexdigest() == volume['sha256']
            and [leaf['page'] for leaf in volume['leaves']] == [2, 3, 3, 4]
            and all(re.search('[א-ת]', leaf['quote']) for leaf in volume['leaves']),
            'Recheck the HeAtid facsimile and its page references')
    sheet = record['secondary']
    require(sheet['url'] == 'https://www.yelonmoreh.co.il/lessonsFiles/2332_pdf.pdf#page=1',
            'Check the secondhand HeAtid reference')
    docs[sheet['url'].split('#')[0]] = sheet['sha256']
    require(len(docs) == 4 and all(re.fullmatch('[a-f0-9]{64}', v) for v in docs.values()),
            'Missing ladder witnesses')
    if scans:
        for url, digest in docs.items():
            with urlopen(Request(url, headers={'User-Agent': 'LeanShulchanAruchResearch/1.0'}),
                         timeout=60) as stream:
                require(hashlib.sha256(stream.read()).hexdigest() == digest,
                        'Recheck the ladder discussion in '+url)


def attach(notes, questions, load, bilingual):
    entries = load('beyond-ahs.json')
    volumes = load('beyond-ahs-volumes.json')
    require(set(entries) == set(questions), 'AHS needs one review per question')
    check(entries, volumes)
    for key, entry in entries.items():
        note = notes[key]
        review = note['review']
        payload = json.dumps([key, note['en'], note['he'], note['reason'], entry['sources']],
                             ensure_ascii=False, sort_keys=True, separators=(',', ':'))
        require(bilingual(entry) and hashlib.sha256(payload.encode()).hexdigest()
                == entry.pop('evidenceSha256'), f"Revisit the AHS evidence for {key}")
        for src in entry['sources']:
            chapter, paragraph = address(src['ref'])
            book = volumes[src['volume']]
            src.update(url=f'https://www.sefaria.org/{chapter}.{paragraph}',
                       scan=book['url']+'#page='+str(src['page']), bookId=book['id'])
        entry['focus'] = key in FOCUS
        entry['parallel'] = entry['sources'][0]['ref'].rsplit('-', 1)[0] != key.rsplit('-', 1)[0]
        # Keep the two assessments distinct. An adjacent discussion cannot
        # erase an explicit answer found in an earlier source.
        review['ahs'] = entry
        review['beforeAhs'] = review['cat']
        review['cat'] = max(review['cat'], entry['cat'], key=STRENGTH.index)

    ladder = load('beyond-ladder.json')
    check_ladder(ladder)
    require(all(bilingual(v) for v in [ladder, ladder['secondary'], *ladder['sources'],
                                       ladder['heatid'], *ladder['heatid']['leaves']]),
            'Missing bilingual ladder evidence')
    review = notes[ladder['id']]['review']
    review['ladder'] = ladder
    review['cat'] = ladder['cat']
