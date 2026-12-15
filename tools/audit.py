"""Decisions for the original fifteen misses. None of these edits the source."""
import hashlib
import json
import re
import subprocess
from urllib.parse import quote
from corpus import ROOT, BASE, BOOKS, plain

# Keys bind both ends, independently of list order. Secondary witnesses are
# evidence for the *reading*, never authority for rewriting the primary text.
# disposition, candidate targets, Torat Emet fragment (unpointed), Wikisource, rationale
CASES = {
 "oc.515.3>413.6": ("variant", "oc.513.6", 'תקי"ג ס"ו', 'תקטו ג',
  "שני הנוסחים המשווים קוראים תקי״ג. שם נדונה נאמנותו של מסיח לפי תומו על מועד הטלת ביצה ביום טוב. בתיג יש רק סעיף אחד."),
 "oc.565.2>234.4": ("variant", "oc.294.4 oc.294.5", 'רצ"ד סעיף ד\' וה\'', 'תקסה ב',
  "שני העדים מפנים לרצ״ד. סעיפים ד–ה עוסקים בחזרה בתפילה בעקבות השמטה. גם המגן אברהם על אתר מציין רצ״ד. המחלץ המקורי החמיץ את היעד השני."),
 "yd.160.20>169": ("layout", "yd.168.17", 'סימן קס"ט', 'קס כ',
  "המספר קס״ט מופיע גם בשני העדים. בייצוא יש כותרת משותפת קס״ח–קס״ט. סעיף יז שם מזכיר הלוואה באמצעות אפוטרופוס של יתומים. יז הוא מראה מקום מסייע, לא מספר שנדפס בהפניה."),
 "eh.37.2>164.11": ("variant", "eh.169.11", 'קס"ט סעיף י"א', 'לז ב',
  "בשני העדים קס״ט. סעיף יא שם דן בעדות נשים על גיל. ההפניה הנוספת לקנ״ה טו חוזרת לקס״ט."),
 "eh.66.11>100.30": ("open", "", "סימן ק' סעיף ל'", 'סו יא',
  "גם שני העדים קוראים ל׳, אך יש רק 16 סעיפים. ק׳ ו׳ דן במנהג ובכתובה שאינה מקוימת ומפנה חזרה לסימן ס״ו. זו השערה טובה, בלי עד לנוסח ו׳."),
 "eh.125.16>154.48": ("variant", "eh.126.48", 'קכ"ו סעיף מ"ח', 'קכה טז',
  "שני העדים קוראים קכ״ו. קכ״ו מח עוסק באותיות שנדבקו ומפנה במפורש בחזרה לקכ״ה טז. חלקת מחוקק ס״ק כו מציע קנ״ד מח. גם בסדר הגט מח יש עניין קרוב. השארנו את המחלוקת גלויה."),
 "eh.145.5>124.131": ("variant", "get.100", "קנ\"ד סעיף ק' לא משמע כך", 'קמה ה',
  "שני העדים קוראים קנ״ד ק׳ ואחר כך ״לא משמע כך״. סדר הגט ק׳ משתמש בלשון ״אמות״ ומפנה חזרה לקמ״ה ה׳. ההבדל כולל גם שלילה, ולכן אין להסתפק בתיקון המספר."),
 "eh.169.12>169.64": ("layout", "perush.64", 'סעיף ס"ד בפרוש סדר חליצה', 'קסט יב',
  "המחלץ התעלם מהמילים ״בפי׳ סדר החליצה״. בפירוש מרן הבית יוסף, אות סד, נדונה חליצה בישיבה כשאין אפשרות לעמוד. האות מפרשת את סעיף מו בסדר חליצה. אין כאן הפניה לסעיף סד בגוף הסימן."),
 "cm.58.4>83.5": ("open", "", "פ\"ג (סעיף ו')", 'נח',
  "בוויקיטקסט ה׳ ובתורת אמת ו׳. בפ״ג יש ארבעה סעיפים. פ״ג ב׳ מתאים במיוחד לשאלת קבלת הכסף בשתיקה ומזכיר את נ״ח, אך לא נמצא עד לנוסח ב׳."),
 "cm.73.8>57.15": ("variant", "cm.97.15 cm.97.30", 'צ"ז סעיף ט"ו וסעיף ל\'', 'עג ח',
  "ויקיטקסט משמר נ״ז. בתורת אמת צ״ז ויש שם גם טו וגם ל. סעיף ל מפנה חזרה לטו ולע״ג בעניין השבועה לשלם. המחלץ המקורי בדק רק את טו."),
 "cm.121.11>168.9": ("variant", "cm.185.9", 'קפ"ה ס"ט', 'קכא יא',
  "בוויקיטקסט נשאר קס״ח, אבל הסמ״ע על אתר מצביע על קפ״ה ט׳, כמו תורת אמת. היעד עוסק בסרסור שאינו יודע אצל מי משכן."),
 "cm.243.7>29.4": ("variant", "cm.39.4", 'ל"ט סעיף ד\'', 'רמג ז',
  "שני העדים קוראים ל״ט. בסעיף ד׳ מופיעים מחאה על כתיבת השטר ומראה מקום נגדי לרמ״ג ז׳."),
 "cm.268.3>222.18": ("variant", "cm.232.18", 'רל"ב סעיף י"ח', 'רסח ג',
  "שני העדים קוראים רל״ב. בסעיף יח מופיעה זכייה בדבר שלא היה ידוע לסרסור והפניה חזרה לרס״ח."),
 "cm.290.12>57.8": ("variant", "cm.37.8", 'ל"ז סעיף ח\'', 'רצ יב',
  "שני העדים קוראים ל״ז. סעיף ח׳ מונה אפוטרופוסים ככשרים לעדות ומפנה בחזרה לסימן ר״צ."),
 "cm.368.1>381.3": ("open", "", 'שפ"א ס"ג', 'שסח א',
  "שני העדים משמרים שפ״א ג׳. שפ״א כולל סעיף יחיד בעניין ספסל שנשבר. שס״א ג׳ דן בייאוש בגזלה וקפ״א ג׳ בהצלה. אף אחד מהם אינו מאומת כתיקון.")
}

WITNESSES = {
 "oc": (363, "91c3c1623eaa0250d91bfed6394a591333c909cf1851c52c322b98f6de50a61b"),
 "yd": (357, "8458f95622b447407753a2961cb18186d531b8ef59313804ad0f4e72a3d76995"),
 "eh": (357, "8369203db92b62dcc1c7a3f164191c567be3a10830b2a1b9729bcbd4ae470cb9"),
 "cm": (363, "5ca351f11a5d3a8a6948ddef696e96ba9d0f471d4a26a50add468c0a5a1c1474"),
}
COMMENTARY = "https://www.gov.il/BlobFolder/legalinfo/halitza/he/קונטרס%20סדר%20חליצה.pdf#page=78"


def torat_url(code):
    return BASE + quote("Shulchan Arukh, " + BOOKS[code][0]) + "/Hebrew/Torat%20Emet%20" + str(WITNESSES[code][0]) + ".json"


def verify_witnesses():
    for code, (version, sha) in WITNESSES.items():
        path = ROOT / ".sources" / ("torat-" + quote(BOOKS[code][0]) + ".json")
        raw = path.read_bytes() if path.exists() else subprocess.check_output(
            ["curl", "-fsSL", "--max-time", "45", torat_url(code)])
        if hashlib.sha256(raw).hexdigest() != sha:
            raise ValueError("Recheck the changed Torat Emet export: " + code)
        rows = json.loads(raw)["text"]
        if isinstance(rows, dict):
            rows = rows[""]
        for key, (_, _, fragment, _, _) in CASES.items():
            p, s, k = key.split(">")[0].split(".")
            if p == code:
                text = re.sub("[\u0591-\u05c7]", "", plain(rows[int(s)-1][int(k)-1]))
                if fragment not in text:
                    raise ValueError((key, fragment))
        print(f"{code} Torat Emet {version} checked")


if __name__ == "__main__":
    verify_witnesses()
