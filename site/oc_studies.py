"""Align editorial English summaries with the recorded OC research."""
import csv
import hashlib
import json
from collections import defaultdict
from pathlib import Path
import commentary
from compare_glosses import FACTS

HERE = Path(__file__).resolve().parent
RULES = HERE.parent / 'rules/commentary'
RESULTS = HERE.parent / 'results/consistency/oc'


def table(name):
    with (RULES / (name + '.tsv')).open(encoding='utf8') as f:
        return list(csv.DictReader(f, delimiter='\t'))


def summaries(name, source, signature):
    # The copy follows source order. Require review if the research changes.
    if hashlib.sha1((RULES / (source + '.tsv')).read_bytes()).hexdigest() != signature:
        raise ValueError(f'Review English summaries for changed {source}.tsv')
    lines = (HERE / ('oc-' + name + '.txt')).read_text().splitlines()
    items = table(source)
    if len(items) != len(lines):
        raise ValueError(source)
    return zip(items, lines)


def records(name):
    return [json.loads(line) for line in (RESULTS / (name + '.jsonl')).read_text().splitlines()]


def key(r):
    return '-'.join(map(str, [r['siman'], r['seif'], *r['rows']]))


def export():
    notes, pairs = defaultdict(list), {}
    refs = {r['ref']: r['url'] for s in ('comparison-sources', 'refinement-sources') for r in table(s)}
    for i, (r, en) in enumerate(summaries('notes','notes','6997aeaf62ab35ba0ec4b752e5ef12f1003c6230')):
        ref = r['sourceRef']
        refs.setdefault(ref, commentary.url(ref))
        notes[r['siman']+'-'+r['seif']].append(dict(id=f'n{i}', ref=ref, kind=r['kind'], he=r['note'], en=en))
    for i, (r, en) in enumerate(summaries('related','related','0d5f33a69557ca03cb0c693b34f059e183e3dde7')):
        notes[r['siman']+'-'+r['seif']].append(dict(id=f'r{i}', ref=r['source1'], second=r['source2'],
                                                    kind='related', he=r['explanation'], en=en))
    translations = {r['explanation']: en for r, en in summaries('readings','competition','df4f35a7e74cb2c84166e3374c6d78b11ce3afc5')}
    glosses = {}
    for line in (HERE/'oc-paths.txt').read_text().splitlines():
        code, en, he, note = line.split('|')
        glosses[code] = dict(en=en, he=he, note=note)
    for r in records('competition'):
        for a in r['readings']:
            a['en'] = translations[a['note']]
        cases = r['original']
        initial = cases['confirmed'] or next(iter(next(iter(cases['witnesses'].values())).values()))
        pairs[key(r)] = dict(need=r['need'], avoid=r['avoid'], other=r['other'], readings=r['readings'],
                             initial=initial, dispute=r['dispute'], paths=[])
    for r in records('refinements'):
        for path in r['paths']:
            gid = path['result']
            pairs[key(r)]['paths'].append(dict(**path, target=r['target'], gloss=glosses[gid],
                                              witness=r['original']['witnesses'][gid]))
    for pair in pairs.values():
        facts = dict(pair['initial'])
        for path in pair['paths']:
            for name in path['witness']:
                facts.setdefault(name, False)
        pair['labels'] = {name: FACT_NAMES[name] for name in facts}
        for item in pair['paths'] + pair['readings']:
            for ref in item['refs']:
                if ref not in refs:
                    raise ValueError(ref)
    return dict(pairs=pairs, notes=notes, refs=refs, authors={a['author']:a['name'] for a in table('authors')})

EXTRA = dict(line.split('|') for line in """אי אפשר להתנות|No stipulation is possible
אסר עליו את אכילת היום|Forbade eating on this day
אש המקור הודלקה בהיתר לחולה|The source flame was lit lawfully for someone ill
בעל הבית בביתו בנקב פשוט|A householder makes a plain hole at home
הזריעה מונעת שימוש רגיל בצל האילנות|Sowing prevents ordinary use of the shade
הטלית מכסה את רוב הגוף כמלבוש|The garment covers most of the body as clothing
המוחה נושא בעול המסים|The objector pays community taxes
המים נשארו בסילון הסתום מבעוד יום|Water stayed in the closed pipe from before nightfall
המנהג חל גם על נסיעה זו|The custom includes this journey
המרכיב עצמו נועד לאכילה|The ingredient itself is meant to be eaten
הנר ימשיך לדלוק להארה בלבד אחרי התפילה|After prayers the lamp remains for light alone
הנר מיועד להאיר לסעודת השמש|The lamp lights the attendant’s meal
השתתפות חלקית או מעורבת|Partial or mixed participation
התחתונה קרובה יותר לבוצע|The lower loaf is nearer the person cutting it
זרימה מתחדשת מאליה|Water flows in again on its own
חשש ביטול המצווה|Delay could prevent the mitzvah
חשש מראית עין|Concern about appearances
טוען אחר המעשה שנתכוון להיתר|Claims a permitted purpose after the fact
ידוע שהקטן מכבה להנאת עצמו|The child is known to act for personal benefit
יוצא על מנת לחזור מהר|Leaves to return quickly
יידרש איסור בשבת|A Shabbat violation would be necessary
יכול להועיל בתענית|Fasting could help
יכול להועיל בתפילה|Prayer could help
יכול להציל בגופו|Can rescue in person
יכול לסייע בממון|Can assist financially
יש חזן חלופי בלי תוספת לקופה|Another cantor is available at no extra cost
כל השוליים האחוריים על הכתף|The entire back hem is on the shoulder
ליל הסדר|Seder night
לשון הרי עלי להתענות|Said “I undertake to fast”
מכוון בפועל לדוש לצורך המועד|Intends to thresh for the festival
מנהג הקהל מאפשר מחאת יחיד|Custom allows individual objections
משתתף בפועל בצרת הציבור|Takes part in the community’s distress
נשים מוציאות אנשים במגילה|Women can fulfill men’s Megillah obligation
סימון באותיות|Marks with letters
סימון בציורים|Marks with drawings
עירוב ישיר מערב שבת|Direct mixing began before Shabbat
עניית אמן יהא שמיה רבא או קדושה או ברכו|Responding to Kaddish, Kedushah or Barekhu
פסק עם הספן שישבות|Agreed with the sailor to rest on Shabbat
קבלה רגילה מפורשת|Explicit ordinary undertaking
רוב התערובת|A majority of the mixture
תחולת המנהג נתבררה|The scope of the custom is known""".splitlines())
FACT_NAMES = {**FACTS, **EXTRA}
