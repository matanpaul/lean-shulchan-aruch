"""Conservative, reproducible candidates from the normalized Hebrew text."""
import re
from typing import NamedTuple, Optional

PARTS = {
    "oc": ('או"ח', 'א"ח', 'אורח חיים'),
    "yd": ('יו"ד', 'י"ד', 'יורה דעה'),
    "eh": ('אה"ע', 'א"ה', 'אבן העזר'),
    "cm": ('חו"מ', 'ח"מ', 'ח"ה', 'חושן משפט', 'חושן המשפט'),
}
NAMES = {name: part for part, names in PARTS.items() for name in names}
SPECIAL = "|".join(map(re.escape, sorted(NAMES, key=len, reverse=True)))
CUE = r"""(?:[וכדש]*ל(?:עיל|קמן)|ו?ע"ל|ו?עיין|ו?עי'|ו?ע'|[וכדש]*(?:נ|י)תבאר[ו]?)"""
SIMAN = r"""(?:סימן|סי')"""
SEIF = r"""(?:סעיף|סעי')"""
TOKEN = r"""[א-ת'"]+"""
# Include only signposts and named parts. A bare סי' may cite a responsum.
LINK = re.compile(
    rf"(?<![א-ת])(?:(?:{CUE}\s+)?(?:ו?[בל]?)(?P<part>{SPECIAL})\s+|{CUE}\s+)"
    rf"(?:ב?(?:ריש|סוף|תחילת)\s+)?ב?{SIMAN}\s+(?P<num>{TOKEN})")
SUB = re.compile(rf"\s+(?:ב?{SEIF}\s+(?P<full>{TOKEN})|ב?ס(?P<abbr>{TOKEN}))")
LOCAL = re.compile(rf"(?<![א-ת]){CUE}\s+ב?{SEIF}\s+(?P<num>{TOKEN})")
MARK = re.compile(rf"(?<![א-ת])[ובכל]*{SIMAN}\s+{TOKEN}")
EXTERNAL = re.compile(r'(?<![א-ת])ו?[בה]?(?:טור|ב"י|בית יוסף|דרכי משה|ד"מ|ריב"ש)\s+$')
NORMAL = str.maketrans({"״": '"', "׳": "'", "’": "'", "“": '"', "”": '"'})


def letters(n):
    result = ""
    for value, letter in zip([400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20],
                             "תשרקצפעסנמלכ"):
        result += letter * (n // value)
        n %= value
    if n in (15, 16):
        return result + ("טו" if n == 15 else "טז")
    return result + "י" * (n // 10) + " אבגדהוזחט"[n % 10].strip()


NUMBERS = {letters(n): n for n in range(1, 1000)}
NUMBERS["ער"] = 270  # conventional alternative for ר"ע


def number(s):
    # Single letters, or punctuated numerals. Exclude words such as זה.
    s = s.replace("''", '"').rstrip("'")
    if len(s) > 1 and '"' not in s:
        return None
    if not re.fullmatch(r'[א-ת]*"?[א-ת]', s):
        return None
    return NUMBERS.get(s.replace('"', ""))


class Link(NamedTuple):
    start: int
    end: int
    part: str
    siman: int
    seif: Optional[int]
    phrase: str


def extract(text, part, siman):
    """Offsets count Unicode code points, starting at zero. Do not guess bare targets."""
    normalized = text.translate(NORMAL)
    links = []
    for match in LINK.finditer(normalized):
        if match["part"] and EXTERNAL.search(normalized[:match.start()]):
            continue
        target = number(match["num"])
        if target is None:
            continue
        end = match.end()
        sub = SUB.match(normalized, end)
        seif = None
        if sub:
            if sub["full"]:
                seif = number(sub["full"])
                if seif is None:
                    continue  # never silently weaken an explicit seif into a siman reference
            elif '"' in sub["abbr"]:
                token = sub["abbr"]
                # סק"ד can cite a commentary. סס"ג can mean סוף סעיף ג.
                if token.startswith(('ק"', 'ס"', '"ק', '"ס')):
                    continue
                seif = number(token)
            if seif is not None:
                end = sub.end()
        to_part = NAMES[match["part"]] if match["part"] else part
        if to_part not in PARTS:
            continue
        links.append(Link(match.start(), end, to_part, target, seif, text[match.start():end]))
    if part in PARTS:
        for match in LOCAL.finditer(normalized):
            seif = number(match["num"])
            if seif is not None:
                links.append(Link(match.start(), match.end(), part, siman, seif, text[match.start():match.end()]))
    unparsed = [m.span() for m in MARK.finditer(normalized)
                if not any(x.start <= m.start() and m.end() <= x.end for x in links)]
    return sorted(links), unparsed
