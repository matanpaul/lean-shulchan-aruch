import ShulchanAruch.ChoshenMishpat.Details
import ShulchanAruch.Library

namespace ShulchanAruch.ChoshenMishpat.Detail.Cases
open Orach Orach.Detail

set_option maxRecDepth 16000
set_option maxHeartbeats 8000000

/-- Each canonical address has a nonempty list, including source notes. -/
theorem indexed : volume.map List.length = Counts.cm := by decide +kernel
theorem nonempty : volume.all (fun ch => ch.all (fun cs => !cs.isEmpty)) = true := by
  decide +kernel

/-- Check a single row without suppressing competing readings. -/
private def check (cs : List Clause) (row : Nat) (fs : Facts) : Option Status :=
  cs[row-1]?.map (·.assess fs)

-- 3.2 · main / judgment / invalid
example : check cm003_2 1 [] = some .pending := by decide
example : check cm003_2 1 [("מספר הדיינים", .amount 2), ("קבלום בעלי הדין", .no), ("מומחה לרבים", .no)] = some .supported := by decide
example : check cm003_2 1 [("מספר הדיינים", .amount 3), ("קבלום בעלי הדין", .no), ("מומחה לרבים", .no)] = some .excluded := by decide

-- 3.2 · main / judgment / valid
example : check cm003_2 2 [] = some .pending := by decide
example : check cm003_2 2 [("מספר הדיינים", .amount 2), ("קבלום בעלי הדין", .yes)] = some .supported := by decide
example : check cm003_2 2 [("מספר הדיינים", .amount 3), ("קבלום בעלי הדין", .yes)] = some .excluded := by decide

-- 6.1 · main / adjudication / complete
example : check cm006_1 2 [] = some .pending := by decide
example : check cm006_1 2 [("פחות משוה פרוטה", .yes), ("הוזקקו תחילה לשוה פרוטה", .yes)] = some .supported := by decide
example : check cm006_1 2 [("פחות משוה פרוטה", .no), ("הוזקקו תחילה לשוה פרוטה", .yes)] = some .excluded := by decide

-- 7.3 · reported / eligibility / invalid
example : check cm007_3 2 [] = some .pending := by decide
example : check cm007_3 2 [("גיל בשנים", .amount 17), ("הביא שתי שערות", .yes)] = some .supported := by decide
example : check cm007_3 2 [("גיל בשנים", .amount 18), ("הביא שתי שערות", .yes)] = some .excluded := by decide

-- 7.3 · thirteen / eligibility / valid
example : check cm007_3 4 [] = some .pending := by decide
example : check cm007_3 4 [("גיל בשנים", .amount 13), ("הביא שתי שערות", .no)] = some .supported := by decide
example : check cm007_3 4 [("גיל בשנים", .amount 12), ("הביא שתי שערות", .no)] = some .excluded := by decide

-- 18.1 · main / verdict / add_two
example : check cm018_1 7 [] = some .pending := by decide
example : check cm018_1 7 [("דיינים", .amount 3), ("איני יודע", .amount 1), ("מזכים", .amount 2), ("מחייבים", .amount 0)] = some .supported := by decide
example : check cm018_1 7 [("דיינים", .amount 4), ("איני יודע", .amount 1), ("מזכים", .amount 2), ("מחייבים", .amount 0)] = some .excluded := by decide

-- 18.1 · main / verdict / acquit
example : check cm018_1 13 [] = some .pending := by decide
example : check cm018_1 13 [("דיינים", .amount 5), ("מזכים", .amount 3), ("מחייבים", .amount 1), ("איני יודע", .amount 1)] = some .supported := by decide
example : check cm018_1 13 [("דיינים", .amount 6), ("מזכים", .amount 3), ("מחייבים", .amount 1), ("איני יודע", .amount 1)] = some .excluded := by decide

-- 18.2 · main / possession / status_quo
example : check cm018_2 3 [] = some .pending := by decide
example : check cm018_2 3 [("דיינים", .amount 71), ("מזכים", .amount 35), ("מחייבים", .amount 35), ("איני יודע", .amount 1), ("לא חזר איש לאחר הדיון", .yes)] = some .supported := by decide
example : check cm018_2 3 [("דיינים", .amount 72), ("מזכים", .amount 35), ("מחייבים", .amount 35), ("איני יודע", .amount 1), ("לא חזר איש לאחר הדיון", .yes)] = some .excluded := by decide

-- 88.1 · main / oath / required
example : check cm088_1 1 [] = some .pending := by decide
example : check cm088_1 1 [("מודה במקצת", .yes), ("הודאה בחצאי פרוטה", .amount 2), ("כפירה בחצאי פרוטה", .amount 128)] = some .supported := by decide
example : check cm088_1 1 [("מודה במקצת", .no), ("הודאה בחצאי פרוטה", .amount 2), ("כפירה בחצאי פרוטה", .amount 128)] = some .excluded := by decide

-- 88.1 · main / oath / exempt
example : check cm088_1 3 [] = some .pending := by decide
example : check cm088_1 3 [("מודה במקצת", .yes), ("כפירה בחצאי פרוטה", .amount 126)] = some .supported := by decide
example : check cm088_1 3 [("מודה במקצת", .no), ("כפירה בחצאי פרוטה", .amount 126)] = some .excluded := by decide

-- 143.1 · main / presumption / no
example : check cm143_1 1 [] = some .pending := by decide
example : check cm143_1 1 [("שנות חזקה בקרקע", .amount 2)] = some .supported := by decide
example : check cm143_1 1 [("שנות חזקה בקרקע", .amount 3)] = some .excluded := by decide

-- 143.1 · main / presumption / yes
example : check cm143_1 2 [] = some .pending := by decide
example : check cm143_1 2 [("שנות חזקה בקרקע", .amount 3), ("שיירות מצויות", .yes), ("מלחמה ושיבוש דרכים", .no)] = some .supported := by decide
example : check cm143_1 2 [("שנות חזקה בקרקע", .amount 2), ("שיירות מצויות", .yes), ("מלחמה ושיבוש דרכים", .no)] = some .excluded := by decide

-- 155.1 · main / upper_oven / no
example : check cm155_1 3 [] = some .pending := by decide
example : check cm155_1 3 [("תנור בעלייה", .yes), ("עובי המעזיבה בטפחים", .amount 2), ("מרחק מן התקרה באמות", .amount 4)] = some .supported := by decide
example : check cm155_1 3 [("תנור בעלייה", .no), ("עובי המעזיבה בטפחים", .amount 2), ("מרחק מן התקרה באמות", .amount 4)] = some .excluded := by decide

-- 171.3 · main / babylon_orchard / no
example : check cm171_3 13 [] = some .pending := by decide
example : check cm171_3 13 [("פרדס בבבל או כיוצא בה", .yes), ("אילנות לחלק הקטן ביותר", .amount 35)] = some .supported := by decide
example : check cm171_3 13 [("פרדס בבבל או כיוצא בה", .no), ("אילנות לחלק הקטן ביותר", .amount 35)] = some .excluded := by decide

-- 190.2 · main / acquisition / valid
example : check cm190_2 1 [] = some .pending := by decide
example : check cm190_2 1 [("מכירת בית", .no), ("מכירת שדה", .yes), ("כסף בפרוטות", .amount 1)] = some .supported := by decide
example : check cm190_2 1 [("מכירת בית", .no), ("מכירת שדה", .no), ("כסף בפרוטות", .amount 1)] = some .excluded := by decide

-- 227.2 · main / threshold / sixth
example : check cm227_2 2 [] = some .pending := by decide
example : check cm227_2 2 [("שווי", .amount 6), ("מחיר", .amount 7)] = some .supported := by decide
example : check cm227_2 2 [("שווי", .amount 7), ("מחיר", .amount 7)] = some .excluded := by decide

-- 227.2 · main / threshold / sixth
example : check cm227_2 3 [] = some .pending := by decide
example : check cm227_2 3 [("שווי", .amount 7), ("מחיר", .amount 6)] = some .supported := by decide
example : check cm227_2 3 [("שווי", .amount 8), ("מחיר", .amount 6)] = some .excluded := by decide

-- 227.5 · main / restitution / no
example : check cm227_5 1 [] = some .pending := by decide
example : check cm227_5 1 [("אונאה בפרוטות", .amount 1)] = some .supported := by decide
example : check cm227_5 1 [("אונאה בפרוטות", .amount 2)] = some .excluded := by decide

-- 227.5 · reported / restitution / yes
example : check cm227_5 2 [] = some .pending := by decide
example : check cm227_5 2 [("אונאה בפרוטות", .amount 1)] = some .supported := by decide
example : check cm227_5 2 [("אונאה בפרוטות", .amount 2)] = some .excluded := by decide

-- 227.10 · main / rescission / buyer
example : check cm227_10 1 [] = some .pending := by decide
example : check cm227_10 1 [("שווי", .amount 4), ("מחיר", .amount 5), ("שווי לאחר עלייה", .amount 7), ("טרם הספיק להראות לתגר או לקרובו", .yes)] = some .supported := by decide
example : check cm227_10 1 [("שווי", .amount 5), ("מחיר", .amount 5), ("שווי לאחר עלייה", .amount 7), ("טרם הספיק להראות לתגר או לקרובו", .yes)] = some .excluded := by decide

-- 227.11 · main / rescission / seller
example : check cm227_11 1 [] = some .pending := by decide
example : check cm227_11 1 [("שווי", .amount 5), ("מחיר", .amount 4), ("שווי לאחר ירידה", .amount 3)] = some .supported := by decide
example : check cm227_11 1 [("שווי", .amount 6), ("מחיר", .amount 4), ("שווי לאחר ירידה", .amount 3)] = some .excluded := by decide

-- 227.16 · main / exchange / refund
example : check cm227_16 2 [] = some .pending := by decide
example : check cm227_16 2 [("דינר זהב שווה בדינרי כסף", .amount 24), ("מחיר בדינרי כסף", .amount 20)] = some .supported := by decide
example : check cm227_16 2 [("דינר זהב שווה בדינרי כסף", .amount 25), ("מחיר בדינרי כסף", .amount 20)] = some .excluded := by decide

-- 227.16 · main / exchange / void
example : check cm227_16 3 [] = some .pending := by decide
example : check cm227_16 3 [("דינר זהב שווה בדינרי כסף", .amount 24), ("מחיר בדינרי כסף", .amount 29)] = some .supported := by decide
example : check cm227_16 3 [("דינר זהב שווה בדינרי כסף", .amount 25), ("מחיר בדינרי כסף", .amount 29)] = some .excluded := by decide

-- 232.1 · main / purchase / valid
example : check cm232_1 3 [] = some .pending := by decide
example : check cm232_1 3 [("אגוזים מוסכמים", .amount 100), ("אגוזים שנמסרו", .amount 101), ("דינרים", .amount 1)] = some .supported := by decide
example : check cm232_1 3 [("אגוזים מוסכמים", .amount 101), ("אגוזים שנמסרו", .amount 101), ("דינרים", .amount 1)] = some .excluded := by decide

-- 235.1 · main / transfer / yes
example : check cm235_1 5 [] = some .pending := by decide
example : check cm235_1 5 [("קטן", .yes), ("גיל הקטן בשנים", .amount 6), ("יודע בטיב משא ומתן", .yes), ("מטלטלים", .yes)] = some .supported := by decide
example : check cm235_1 5 [("קטן", .no), ("גיל הקטן בשנים", .amount 6), ("יודע בטיב משא ומתן", .yes), ("מטלטלים", .yes)] = some .excluded := by decide

-- 259.2 · main / return / required
example : check cm259_2 1 [] = some .pending := by decide
example : check cm259_2 1 [("מקום שחייב להשיב משם", .yes), ("מקום הראוי לספק אבידה", .yes), ("מוכח שהיא אבידה", .yes), ("אבידה מדעת", .no), ("שוה פרוטה", .yes), ("סימן במקומה", .yes), ("היה מטפל בשלו", .yes), ("בעלים שחייב להשיב להם", .yes)] = some .supported := by decide
example : check cm259_2 1 [("מקום שחייב להשיב משם", .no), ("מקום הראוי לספק אבידה", .yes), ("מוכח שהיא אבידה", .yes), ("אבידה מדעת", .no), ("שוה פרוטה", .yes), ("סימן במקומה", .yes), ("היה מטפל בשלו", .yes), ("בעלים שחייב להשיב להם", .yes)] = some .excluded := by decide

-- 267.20 · main / opening / forbidden
example : check cm267_20 6 [] = some .pending := by decide
example : check cm267_20 6 [("מצא ספרים", .yes), ("דפים פתוחים", .amount 4)] = some .supported := by decide
example : check cm267_20 6 [("מצא ספרים", .no), ("דפים פתוחים", .amount 4)] = some .excluded := by decide

-- 267.20 · main / shared_reading / permitted
example : check cm267_20 8 [] = some .pending := by decide
example : check cm267_20 8 [("מצא ספרים", .yes), ("קוראים", .amount 2), ("ענין אחד", .yes)] = some .supported := by decide
example : check cm267_20 8 [("מצא ספרים", .no), ("קוראים", .amount 2), ("ענין אחד", .yes)] = some .excluded := by decide

-- 272.18 · main / replacement / exempt
example : check cm272_18 2 [] = some .pending := by decide
example : check cm272_18 2 [("התנו הספנים", .yes), ("אבדה ספינתו", .yes), ("פשע", .no), ("פירש למקום שאין הולכים בו באותו זמן", .yes)] = some .supported := by decide
example : check cm272_18 2 [("התנו הספנים", .no), ("אבדה ספינתו", .yes), ("פשע", .no), ("פירש למקום שאין הולכים בו באותו זמן", .yes)] = some .excluded := by decide

-- 309.2 · main / liability / exempt
example : check cm309_2 3 [] = some .pending := by decide
example : check cm309_2 3 [("שכר לבקעה והוליך בהר", .yes), ("הוחמה", .yes), ("מחמת המעלה", .no)] = some .supported := by decide
example : check cm309_2 3 [("שכר לבקעה והוליך בהר", .no), ("הוחמה", .yes), ("מחמת המעלה", .no)] = some .excluded := by decide

-- 309.2 · main / liability / liable
example : check cm309_2 5 [] = some .pending := by decide
example : check cm309_2 5 [("שכר לבקעה והוליך בהר", .yes), ("הוחמה", .yes), ("מחמת המעלה", .yes)] = some .supported := by decide
example : check cm309_2 5 [("שכר לבקעה והוליך בהר", .no), ("הוחמה", .yes), ("מחמת המעלה", .yes)] = some .excluded := by decide

-- 312.5 · main / eviction / denied
example : check cm312_5 1 [] = some .pending := by decide
example : check cm312_5 1 [("שכירות סתם בעיירות", .yes), ("ימות החמה", .yes), ("ימי הודעה", .amount 29)] = some .supported := by decide
example : check cm312_5 1 [("שכירות סתם בעיירות", .no), ("ימות החמה", .yes), ("ימי הודעה", .amount 29)] = some .excluded := by decide

-- 312.5 · main / eviction / allowed
example : check cm312_5 3 [] = some .pending := by decide
example : check cm312_5 3 [("שכירות סתם בעיירות", .yes), ("ימות החמה", .yes), ("ימי הודעה", .amount 30)] = some .supported := by decide
example : check cm312_5 3 [("שכירות סתם בעיירות", .no), ("ימות החמה", .yes), ("ימי הודעה", .amount 30)] = some .excluded := by decide

-- 362.1 · main / restitution / in_kind
example : check cm362_1 1 [] = some .pending := by decide
example : check cm362_1 1 [("נשתנית ביד הגזלן", .no)] = some .supported := by decide
example : check cm362_1 1 [("נשתנית ביד הגזלן", .yes)] = some .excluded := by decide

-- 362.1 · main / restitution / value
example : check cm362_1 2 [] = some .pending := by decide
example : check cm362_1 2 [("נשתנית ביד הגזלן", .yes)] = some .supported := by decide
example : check cm362_1 2 [("נשתנית ביד הגזלן", .no)] = some .excluded := by decide

-- 375.1 · main / valuation / lower
example : check cm375_1 2 [] = some .pending := by decide
example : check cm375_1 2 [("נטע בשדה חברו ללא רשות", .yes), ("עשויה ליטע", .no)] = some .supported := by decide
example : check cm375_1 2 [("נטע בשדה חברו ללא רשות", .no), ("עשויה ליטע", .no)] = some .excluded := by decide

-- 410.10 · main / death / exempt
example : check cm410_10 2 [] = some .pending := by decide
example : check cm410_10 2 [("עומק בטפחים", .amount 9), ("בעל חיים נפל ומת", .yes)] = some .supported := by decide
example : check cm410_10 2 [("עומק בטפחים", .amount 10), ("בעל חיים נפל ומת", .yes)] = some .excluded := by decide

-- 410.18 · main / death / liable
example : check cm410_18 1 [] = some .pending := by decide
example : check cm410_18 1 [("תל ברשות הרבים", .yes), ("בהמה נחבטה ומתה", .yes), ("גובה בטפחים", .amount 10)] = some .supported := by decide
example : check cm410_18 1 [("תל ברשות הרבים", .no), ("בהמה נחבטה ומתה", .yes), ("גובה בטפחים", .amount 10)] = some .excluded := by decide

-- 410.18 · main / death / exempt
example : check cm410_18 2 [] = some .pending := by decide
example : check cm410_18 2 [("תל ברשות הרבים", .yes), ("בהמה נחבטה ומתה", .yes), ("גובה בטפחים", .amount 9)] = some .supported := by decide
example : check cm410_18 2 [("תל ברשות הרבים", .no), ("בהמה נחבטה ומתה", .yes), ("גובה בטפחים", .amount 9)] = some .excluded := by decide

-- 410.20 · gloss_reported / animal_injury / exempt
example : check cm410_20 4 [] = some .pending := by decide
example : check cm410_20 4 [("בהמה פקחת הוזקה בבור", .yes), ("נפלה ביום", .yes)] = some .supported := by decide
example : check cm410_20 4 [("בהמה פקחת הוזקה בבור", .no), ("נפלה ביום", .yes)] = some .excluded := by decide

-- 427.5 · main / height_test / too_low
example : check cm427_5 2 [] = some .pending := by decide
example : check cm427_5 2 [("גובה המעקה בטפחים", .amount 9)] = some .supported := by decide
example : check cm427_5 2 [("גובה המעקה בטפחים", .amount 10)] = some .excluded := by decide

-- 427.5 · main / height_test / sufficient
example : check cm427_5 3 [] = some .pending := by decide
example : check cm427_5 3 [("גובה המעקה בטפחים", .amount 10)] = some .supported := by decide
example : check cm427_5 3 [("גובה המעקה בטפחים", .amount 9)] = some .excluded := by decide

-- 67.14 · Changing the status of a shop account reverses the two branches.
private def account (v : Value) : Facts := [("הקפת חנות", .yes), ("זקפה במלוה", v)]
example : check cm067_14 3 (account .no) = some .supported := by decide
example : check cm067_14 4 (account .no) = some .excluded := by decide
example : check cm067_14 4 (account .yes) = some .supported := by decide
example : check cm067_14 3 (account .missing) = some .pending := by decide

-- 379.2–3 · The lead carrier stops to rest. A warning changes the applicable row.
private def stopped (lead : String) (warning : Value) : Facts :=
  [(lead, .yes), ("עמד לנוח", .yes), ("הזהיר", warning)]

example : check cm379_2 2 (stopped "בעל הקורה ראשון ונשברה החבית בקורה" .no) =
    some .supported := by decide
example : check cm379_2 3 (stopped "בעל הקורה ראשון ונשברה החבית בקורה" .yes) =
    some .supported := by decide
example : check cm379_3 2 (stopped "בעל החבית ראשון ונשברה החבית בקורה" .missing) =
    some .pending := by decide

-- 413.1 · Both readings stay visible when the first person could warn but could not rise.
private def fall : Facts :=
  [("נפילת הקדרים והוזק גופו של שני", .yes), ("יכול היה הראשון לעמוד ולא עמד", .no),
   ("היה לו פנאי להזהיר ולא הזהיר", .yes)]
example : check cm413_1 2 fall = some .supported := by decide
example : check cm413_1 4 fall = some .supported := by decide

-- 420.3 · Count only components that actually apply.
private def heads (n : Nat) : Facts := [("מספר ראשי הנזק שנתקיימו", .amount n)]
example : check cm420_3 4 (heads 0) = some .excluded := by decide
example : check cm420_3 4 (heads 3) = some .supported := by decide
example : check cm420_3 3 (heads 4) = some .supported := by decide
example : check cm420_3 1 (heads 5) = some .supported := by decide

end ShulchanAruch.ChoshenMishpat.Detail.Cases
