"""Fetch selected English editions from Sefaria, preserving the edition per seif."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'tools'))
import corpus

CACHE = HERE / 'dist-private'
RAW = CACHE / 'editions'
# Sefaria's own license links, from Sefaria-Project/static/js/sefaria/sefaria.js.
LICENSES = {
    'CC-BY-NC': 'https://creativecommons.org/licenses/by-nc/4.0/',
    'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/',
    'CC-BY': 'https://creativecommons.org/licenses/by/3.0/',
    'CC-BY-SA': 'https://creativecommons.org/licenses/by-sa/3.0/',
    'Public Domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
}
COMMUNITY = ('community', 'Sefaria Community Translation', 'CC0', 'Sefaria community contributors')
DENBURG = ('denburg', 'Code of Hebrew Law by Chaim N. Denburg, Montreal, 1955',
           'CC-BY', 'Chaim N. Denburg, Montreal, 1955')


def wiki(slug, title):
    return slug, title, 'CC-BY-SA', 'Wikisource contributors'


# Select one independently licensed translation per address. No merged files.
EDITIONS = {
    'oc': [
        ('brahms', 'Hilkhot Yom ha-Kippurim, trans. by Jan M. Brahms. HUC, 1976',
         'CC-BY', 'Jan M. Brahms, Hebrew Union College, 1976'),
        COMMUNITY, wiki('wiki', 'Wikisource Shulchan Aruch'), wiki('wiki240', 'Wiki Translation'),
    ],
    'yd': [
        ('feinberg', 'Section on Charity, trans. Louis Feinberg. N.Y. School of Philanthropy, 1915',
         'Public Domain', 'Louis Feinberg, New York School of Philanthropy, 1915'),
        DENBURG, COMMUNITY, wiki('wiki', 'Wikisource Shulchan Aruch - English'),
        wiki('wiki374', 'Wikisource'), wiki('wiki93', 'Version Title 1'),
    ],
    'eh': [
        ('garten', 'Hilchot Kidushin, trans. by Steven H. Garten. HUC, 1975',
         'CC-BY', 'Steven H. Garten, Hebrew Union College, 1975'),
        ('roman', 'Hupah veKiddushin, trans. by Norman T. Roman. HUC, 1975',
         'CC-BY', 'Norman T. Roman, Hebrew Union College, 1975'),
        COMMUNITY, wiki('wiki', 'Wikisource English Shulchan Aruch'),
        wiki('wiki2', 'Wikisource Shulchan Aruch'),
    ],
    'cm': [DENBURG, COMMUNITY],
}


# SHA-256 pins protect the reviewed numbering exceptions and license metadata.
# Review changed versions and alignment before updating the corresponding pin.
PINS = {
    'cm-community': 'bf07e3d112c41f7bb40ff4c7bf0cb864eec502b172da8e715d370575a5ebc744',
    'cm-denburg': 'c7521bfaec261a452a66060efad328c2b7ffc922eda9c01ced27fe2c9913c083',
    'eh-community': '5dd927cffb23cb353624a5cf386fac87d4f1c078be7778f8e4d5fad6a94c835d',
    'eh-garten': '699ab5114d925727bb6ee93e2ca0120114bf4ae781e0a98bf5efcce57192c830',
    'eh-roman': 'e3815974ac982a05301c9be0b5fd662b5af5099d9b7217b248fc8f9f51eee948',
    'eh-wiki': '50df2cbaad0fb45620225e8448fd2add42b141e3704a582f3e0ea691896b8305',
    'eh-wiki2': '0d01e5a0d8874d884584fbe070dae15aa7593c24d278b8c79606aa9dc9b977e7',
    'oc-brahms': '7feea3d28ca6c5be972b076bad05c2845812d6d1307883ad8decb3c958233b29',
    'oc-community': '4a650c922c8e1e3a786ef65a2f4e9c3a85a4c2a17be6ef76d99b472837dd1479',
    'oc-wiki': '7933903a11d3275ea2596a70959b63fc4a554befd58b289a750f84ae764f8ed9',
    'oc-wiki240': '4786af71818dce441b380d8f077fd617b8b0a3c23607983f415333831666b5a0',
    'yd-community': '55a7081ff397cd0234c94dc44dd0e4df132d0e5ee1710f544f81491efe45757c',
    'yd-denburg': '1c7513b8ea9cb30ab2a1768d070901d1485d60e7859ea5f7d923797c783cfd88',
    'yd-enkin': '2b9c4949b6efbc3d953b31027eef639b07196c0cc873dd411b0f100cafc8c797',
    'yd-feinberg': '55d3a73eb9d7fb81daeb1528f8fdc29ab30cbea0b58dc750b83cdfc94a9fa470',
    'yd-wiki': '360c16d5981d6f2f7727cbbca6d01f8db4e19f7b985c39bb69fed1398b5774e9',
    'yd-wiki374': 'f5c9d61040a633e5da36d19217b26d2b831703cab049fbc89ad42ef050fb58cc',
    'yd-wiki93': '8d71f72233aea96434025c3a29f31553bc3b26b26a6eb3b19626bd7618731e51',
}


def get(path, url, fetch):
    if fetch:
        raw = subprocess.check_output(['curl', '-fsSL', '--max-time', '90', '--retry', '2', url])
    else:
        raw = path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    if digest != PINS[path.stem]:
        raise ValueError(f'Check new Sefaria export {path.stem} before updating pin to {digest}')
    data = json.loads(raw)
    if fetch:
        path.write_bytes(raw)
    return data, digest


def acquire(fetch, include_nc):
    RAW.mkdir(parents=True, exist_ok=True)
    for code, versions in EDITIONS.items():
        title = 'Shulchan Arukh, ' + corpus.BOOKS[code][0]
        if code == 'yd' and include_nc:
            versions = versions + [('enkin', 'Laws of Salting Meat -- Rabbi Ari Enkin',
                                    'CC-BY-NC', 'Rabbi Ari Enkin')]
        for slug, version, license_id, author in versions:
            key = code + '-' + slug
            filename = quote(version.replace(':', ''), safe='') + '.json'
            url = corpus.BASE + quote(title, safe='') + '/English/' + filename
            path = RAW / (key + '.json')
            d, digest = get(path, url, fetch)
            if (d['title'], d['versionTitle'], d['actualLanguage'], d['license']) != (
                    title, version, 'en', license_id):
                raise ValueError('Review changed Sefaria license or edition for ' + key)
            yield key, code, d, author, url, digest


class PlainText(HTMLParser):
    """Drop full footnotes (including nested italics), preserving inline wording."""
    VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
            'meta', 'param', 'source', 'track', 'wbr'}

    def __init__(self):
        super().__init__()
        self.depth = 0
        self.parts = []

    def handle_starttag(self, tag, attrs):
        classes = dict(attrs).get('class', '').split()
        if tag in self.VOID:
            if tag in ('br', 'hr'):
                self.handle_data(' ')
        elif self.depth or set(classes).intersection(('footnote', 'footnote-marker')):
            self.depth += 1

    def handle_endtag(self, tag):
        if self.depth and tag not in self.VOID:
            self.depth -= 1

    def handle_data(self, data):
        if not self.depth:
            self.parts.append(data)


def plain(raw):
    parser = PlainText()
    parser.feed(raw)
    parser.close()
    if parser.depth:
        raise ValueError(f'Unclosed footnote in {raw[:70]}')
    text = ' '.join(''.join(parser.parts).split())
    # Misspelled, entity-escaped <small> tags in the community edition.
    # Preserve unrelated editorial annotations such as <unclear>.
    return re.sub(r'</?(?:smal|smalll|smallrema:)>', '', text).strip()


# Reviewed against the local Lemberg addresses. Do not silently shift chapters.
SKIP = {
    ('oc-community', 'oc'): {(680, 1)},  # heading only
    ('cm-community', 'cm'): {(155, 23), (262, 1)},  # adjacent seif, heading only
    ('eh-community', 'eh'): {(15, 6), (15, 9), (126, 35), (126, 43)},  # mismatch or fragment
    ('eh-community', 'get'): {(1, 20), (1, 21)},  # cut off mid-sentence
}
PARTIAL = {
    ('cm-community', 'cm'): {(228, 1), (262, 9)},
    ('eh-community', 'eh'): {(29, 7), (51, 1), (141, 30), (169, 16), (172, 6)},
    ('eh-community', 'get'): {(1, 16), (1, 91), (1, 97)},
    ('eh-wiki', 'eh'): {(1, 3)},
    ('yd-community', 'yd'): {(69, 1), (73, 1), (111, 4), (159, 3), (178, 3), (264, 1)},
    ('yd-feinberg', 'yd'): {(248, 3), (252, 12), (257, 5)},
    ('oc-community', 'oc'): {(174, 7), (206, 6), (230, 1), (246, 5), (372, 5), (539, 1), (545, 5)},
}
COMBINE = {('oc-community', 449, 1), ('yd-community', 185, 4)}
APPENDICES = {'Seder HaGet': 'get', 'Seder Halitzah': 'halitzah'}


def sefaria(title):
    return 'https://www.sefaria.org/' + quote(title.replace(' ', '_'), safe='')


def metadata(d, author, url, digest):
    notes = d.get('versionNotes', '')
    href = re.search(r'href="(https?://[^"]+)"', notes)
    return dict(title=d['versionTitle'], source=d['versionSource'],
                url=sefaria(d['title']) + '?tab=versions', credit=author,
                license=d['license'], licenseUrl=LICENSES[d['license']],
                notes=plain(notes), notesUrl=href[1] if href else '',
                sha256=digest, exportUrl=url)


def fill(books, key, part, node, rows, data):
    title = data['title'] + (', ' + node if node else '')
    for i, chapter in enumerate(rows, 1):
        if not chapter:
            continue
        target = books[part][i-1]
        if len(chapter) > len(target) and (key, i, len(target)) not in COMBINE and (
                key, i, len(chapter)) != ('cm-community', 41, 5):
            raise ValueError(f'Review divergent numbering in {key} chapter {i}')
        for j, raw in enumerate(chapter[:len(target)], 1):
            if not raw or (i, j) in SKIP.get((key, part), ()):
                continue
            partial = (i, j) in PARTIAL.get((key, part), ())
            old = target[j-1]
            if old and (partial or not old.get('partial') or data['license'] == 'CC-BY-NC'):
                continue
            combined = (key, i, j) in COMBINE
            if combined:
                if len(chapter) != j+1:
                    raise ValueError(f'Review split in {key} chapter {i}')
                raw += ' ' + chapter[j]
            text = plain(raw)
            if len(re.findall('[A-Za-z]', text)) < 8 or re.search('[\u0400-\u04ff]', text):
                continue  # numeric or punctuation placeholders and mislabeled Russian
            suffix = f'.{j}' if node else f'.{i}.{j}'
            if combined:
                suffix += f'-{j+1}'
            link = sefaria(title) + suffix + '?lang=bi&ven=' + quote(data['versionTitle'], safe='')
            item = dict(text=text, edition=key, url=link)
            if partial:
                item['partial'] = True
            if combined:
                item['combined'] = True
            target[j-1] = item


def export(fetch=False, include_nc=False):
    books = {code: [[None]*len(row) for row in chapters]
             for code, chapters in corpus.read_parts(False).items()}
    editions = {}
    for key, code, data, author, url, digest in acquire(fetch, include_nc):
        editions[key] = metadata(data, author, url, digest)
        if key == 'eh-wiki2':
            # The export’s source points to Orach Chayim 671 rather than EH 27.
            # Keep the original metadata, but link the reader to the correct text.
            ed = editions[key]
            ed['reportedSource'] = ed['source']
            ed['source'] = sefaria(data['title']) + '.27?lang=bi&ven=' + quote(ed['title'])
        if code == 'eh':
            if set(data['text']) != {'', *APPENDICES}:
                raise ValueError(f'Unknown nodes in {key}')
            for node, rows in data['text'].items():
                fill(books, key, APPENDICES.get(node, code), node, [rows] if node else rows, data)
        else:
            fill(books, key, code, '', data['text'], data)
    counts = Counter()
    for code, chapters in books.items():
        items = [item for row in chapters for item in row if item]
        counts.update(item['edition'] for item in items)
        print(code, len(items), '/', sum(map(len, chapters)), 'including',
              sum(bool(item.get('partial')) for item in items), 'known partial translations')
    print('Total:', sum(counts.values()), 'by version:', dict(counts))
    out = {'editions': {k: v for k, v in editions.items() if counts[k]}, 'books': books}
    temp = CACHE / 'english.tmp'
    temp.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
    temp.replace(CACHE / 'english.json')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch', action='store_true', help='download selected Sefaria exports first')
    parser.add_argument('--include-nc', action='store_true',
                        help='also use Rabbi Ari Enkin’s CC-BY-NC edition for noncommercial use')
    args = parser.parse_args()
    export(args.fetch, args.include_nc)
