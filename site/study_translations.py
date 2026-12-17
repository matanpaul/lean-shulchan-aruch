"""Full English companion texts for selected gaps in the frozen edition cache."""
import hashlib
import json
from pathlib import Path
from urllib.parse import quote

import corpus

PATH = Path(__file__).with_name('study-translations.json')


def digest(text):
    return hashlib.sha256(text.encode('utf8')).hexdigest()


def supplement(cache, books):
    """Keep the pinned Hebrew, upstream English files and research rows intact."""
    for address, item in json.loads(PATH.read_text(encoding='utf8')).items():
        part, siman, seif = address.split('-')
        i, j = int(siman) - 1, int(seif) - 1
        page = books[part][i][j]
        title, edition, _ = corpus.BOOKS[part]
        link = 'https://www.sefaria.org/Shulchan_Arukh%2C_' + quote(title.replace(' ', '_')) + f'.{siman}.{seif}'
        source = link + '?lang=he&vhe=' + quote(edition, safe='')
        if cache['books'][part][i][j] is not None:
            raise ValueError(f'New upstream English candidate at {address}. Compare versions before replacing.')
        segments = item['segments']
        heading = item['heading']
        if (digest(page['text']) != item['hebrewSha256'] or
                len(segments) != len(page['rows']) or not all(x.strip() for x in segments) or
                bool(heading) != (page['rows'][0]['first'] > 1)):
            raise ValueError('Review translation alignment at ' + address)
        text = ' '.join(filter(None, [heading, *segments]))
        if item.get('edition'):
            key = part + '-community'
            ed = cache['editions'][key]
            if (item['edition'] != ed['title'] or item['license'] != ed['license'] or
                    digest(text) != item['textSha256']):
                raise ValueError('Review live Sefaria supplement at ' + address)
            url = link + '?lang=bi&ven=' + quote(item['edition'], safe='')
        else:
            key = part + '-project'
            cache['editions'][key] = dict(project=True, title='Shulchan Aruch Lab · English translation',
                credit='AI-assisted draft translated from ' + edition,
                source=source.split('?')[0].rsplit('.', 2)[0] + '?tab=versions',
                url=source.split('?')[0].rsplit('.', 2)[0] + '?tab=versions')
            url = source
        cache['books'][part][i][j] = dict(text=text, edition=key, url=url,
            segments=segments, heading=heading, source=source, api=item.get('api'))
