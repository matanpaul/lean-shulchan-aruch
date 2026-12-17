import ShulchanAruch.EvenHaEzer.Details
import ShulchanAruch.Library

namespace ShulchanAruch.EvenHaEzer.Detail.Cases
open Orach Orach.Detail

set_option maxRecDepth 16000
set_option maxHeartbeats 8000000

/-- Each canonical address has a nonempty list, including source notes. -/
theorem indexed : volume.map List.length = Counts.eh := by decide +kernel
theorem nonempty : volume.all (fun ch => ch.all (fun cs => !cs.isEmpty)) = true := by
  decide +kernel

/-- Check a single row without suppressing competing readings. -/
private def check (cs : List Clause) (row : Nat) (fs : Facts) : Option Status :=
  cs[row-1]?.map (·.assess fs)

-- 1.5 · main / procreation / fulfilled
example : check eh001_5 1 [] = some .pending := by decide
example : check eh001_5 1 [("יש בן", .yes), ("יש בת", .yes), ("הבן סריס", .no), ("הבת איילונית", .no)] = some .supported := by decide
example : check eh001_5 1 [("יש בן", .no), ("יש בת", .yes), ("הבן סריס", .no), ("הבת איילונית", .no)] = some .excluded := by decide

-- 1.8 · main / scroll_sale / retain
example : check eh001_8 4 [] = some .pending := by decide
example : check eh001_8 4 [("אין בידו לישא בת בנים אלא במכירת ספר תורה", .yes), ("יש לו בנים", .yes)] = some .supported := by decide
example : check eh001_8 4 [("אין בידו לישא בת בנים אלא במכירת ספר תורה", .no), ("יש לו בנים", .yes)] = some .excluded := by decide

-- 27.8 · main / betrothal / doubtful
example : check eh027_8 2 [] = some .pending := by decide
example : check eh027_8 2 [("נתן הוא ואמרה היא", .yes), ("דיבר עמה בעסקי קידושין", .no), ("ענה הן בשעת נתינה", .no)] = some .supported := by decide
example : check eh027_8 2 [("נתן הוא ואמרה היא", .no), ("דיבר עמה בעסקי קידושין", .no), ("ענה הן בשעת נתינה", .no)] = some .excluded := by decide

-- 27.8 · main / betrothal / valid
example : check eh027_8 3 [] = some .pending := by decide
example : check eh027_8 3 [("נתן הוא ואמרה היא", .yes), ("דיבר עמה בעסקי קידושין", .no), ("ענה הן בשעת נתינה", .yes)] = some .supported := by decide
example : check eh027_8 3 [("נתן הוא ואמרה היא", .no), ("דיבר עמה בעסקי קידושין", .no), ("ענה הן בשעת נתינה", .yes)] = some .excluded := by decide

-- 56.1 · main / preparation / month_from_demand
example : check eh056_1 4 [] = some .pending := by decide
example : check eh056_1 4 [("קידשה אחר הבגר", .yes), ("חודשים בבגרותה עד הקידושין", .amount 12)] = some .supported := by decide
example : check eh056_1 4 [("קידשה אחר הבגר", .no), ("חודשים בבגרותה עד הקידושין", .amount 12)] = some .excluded := by decide

-- 71.1 · main / coercion / required
example : check eh071_1 6 [] = some .pending := by decide
example : check eh071_1 6 [("גיל הילד בשנים", .amount 6), ("טרם גדל", .yes), ("אמוד לצדקה המספקת להם", .yes)] = some .supported := by decide
example : check eh071_1 6 [("גיל הילד בשנים", .amount 5), ("טרם גדל", .yes), ("אמוד לצדקה המספקת להם", .yes)] = some .excluded := by decide

-- 82.1 · main / nursing / compelled
example : check eh082_1 1 [] = some .pending := by decide
example : check eh082_1 1 [("נדרה שלא להניק", .yes), ("גיל הוולד בחודשים", .amount 23)] = some .supported := by decide
example : check eh082_1 1 [("נדרה שלא להניק", .no), ("גיל הוולד בחודשים", .amount 23)] = some .excluded := by decide

-- 82.7 · main / maintenance / conditional
example : check eh082_7 3 [] = some .pending := by decide
example : check eh082_7 3 [("בן שנגמל בזמנו", .yes), ("האם הגרושה רוצה שיהיה אצלה", .yes), ("גיל הבן בשנים", .amount 6)] = some .supported := by decide
example : check eh082_7 3 [("בן שנגמל בזמנו", .no), ("האם הגרושה רוצה שיהיה אצלה", .yes), ("גיל הבן בשנים", .amount 6)] = some .excluded := by decide

-- 93.14 · main / waiver / yes
example : check eh093_14 1 [] = some .pending := by decide
example : check eh093_14 1 [("אלמנה ענייה", .yes), ("שנים שלמות ללא תביעת מזונות", .amount 2), ("משכון בידה באותן שנים", .no), ("לוותה", .no)] = some .supported := by decide
example : check eh093_14 1 [("אלמנה ענייה", .no), ("שנים שלמות ללא תביעת מזונות", .amount 2), ("משכון בידה באותן שנים", .no), ("לוותה", .no)] = some .excluded := by decide

-- 93.14 · main / waiver / no
example : check eh093_14 4 [] = some .pending := by decide
example : check eh093_14 4 [("אלמנה עשירה", .yes), ("שנים שלמות ללא תביעת מזונות", .amount 2)] = some .supported := by decide
example : check eh093_14 4 [("אלמנה עשירה", .no), ("שנים שלמות ללא תביעת מזונות", .amount 2)] = some .excluded := by decide

-- 101.1 · main / collection / waived
example : check eh101_1 8 [] = some .pending := by decide
example : check eh101_1 8 [("שטר כתובה בידה", .no), ("תובעת בתנאי בית דין במקום שאין כותבים", .yes), ("ניזונת בבית אביה", .yes), ("שנות שתיקה ללא תביעה", .amount 25)] = some .supported := by decide
example : check eh101_1 8 [("שטר כתובה בידה", .yes), ("תובעת בתנאי בית דין במקום שאין כותבים", .yes), ("ניזונת בבית אביה", .yes), ("שנות שתיקה ללא תביעה", .amount 25)] = some .excluded := by decide

-- 108.1 · main / fraction / sixth
example : check eh108_1 5 [] = some .pending := by decide
example : check eh108_1 5 [("בנים בשעת הצוואה", .amount 3), ("בנים שנוספו", .amount 2)] = some .supported := by decide
example : check eh108_1 5 [("בנים בשעת הצוואה", .amount 4), ("בנים שנוספו", .amount 2)] = some .excluded := by decide

-- 109.1 · main / amount / two_hundred
example : check eh109_1 3 [] = some .pending := by decide
example : check eh109_1 3 [("שכיב מרע אמר מאתיים בכתובתה", .yes), ("חילק נכסיו", .no), ("כתובה בזוזים", .amount 199)] = some .supported := by decide
example : check eh109_1 3 [("שכיב מרע אמר מאתיים בכתובתה", .no), ("חילק נכסיו", .no), ("כתובה בזוזים", .amount 199)] = some .excluded := by decide

-- 135.5 · main / status / no
example : check eh135_5 1 [] = some .pending := by decide
example : check eh135_5 1 [("זרק בין החביות בחצרה בפני עדים", .yes), ("קראו תחילה", .no), ("מזוזות או שטרות שנמצאו", .amount 1)] = some .supported := by decide
example : check eh135_5 1 [("זרק בין החביות בחצרה בפני עדים", .no), ("קראו תחילה", .no), ("מזוזות או שטרות שנמצאו", .amount 1)] = some .excluded := by decide

-- 135.5 · main / status / doubt
example : check eh135_5 3 [] = some .pending := by decide
example : check eh135_5 3 [("זרק בין החביות בחצרה בפני עדים", .yes), ("קראו תחילה", .no), ("מזוזות או שטרות שנמצאו", .amount 2)] = some .supported := by decide
example : check eh135_5 3 [("זרק בין החביות בחצרה בפני עדים", .no), ("קראו תחילה", .no), ("מזוזות או שטרות שנמצאו", .amount 2)] = some .excluded := by decide

-- 160.1 · main / maintenance / husband
example : check eh160_1 1 [] = some .pending := by decide
example : check eh160_1 1 [("יבמה", .yes), ("חודשים שלמים מן המיתה", .amount 2)] = some .supported := by decide
example : check eh160_1 1 [("יבמה", .no), ("חודשים שלמים מן המיתה", .amount 2)] = some .excluded := by decide

-- 160.1 · main / maintenance / neither
example : check eh160_1 3 [] = some .pending := by decide
example : check eh160_1 3 [("יבמה", .yes), ("חודשים שלמים מן המיתה", .amount 3), ("נתבע בדין והתרצה לייבם ונאנס", .no)] = some .supported := by decide
example : check eh160_1 3 [("יבמה", .no), ("חודשים שלמים מן המיתה", .amount 3), ("נתבע בדין והתרצה לייבם ונאנס", .no)] = some .excluded := by decide

-- 160.1 · main / maintenance / yavam
example : check eh160_1 8 [] = some .pending := by decide
example : check eh160_1 8 [("יבמה", .yes), ("חודשים שלמים מן המיתה", .amount 3), ("נתבע בדין והתרצה לייבם ונאנס", .yes)] = some .supported := by decide
example : check eh160_1 8 [("יבמה", .no), ("חודשים שלמים מן המיתה", .amount 3), ("נתבע בדין והתרצה לייבם ונאנס", .yes)] = some .excluded := by decide

-- 163.2 · main / succession / brothers
example : check eh163_2 3 [] = some .pending := by decide
example : check eh163_2 3 [("חלץ", .yes), ("האב קיים", .no)] = some .supported := by decide
example : check eh163_2 3 [("חלץ", .no), ("האב קיים", .no)] = some .excluded := by decide

-- 164.1 · main / initial / forbidden
example : check eh164_1 1 [] = some .pending := by decide
example : check eh164_1 1 [("ימים שלמים בין המיתה למעשה", .amount 89)] = some .supported := by decide
example : check eh164_1 1 [("ימים שלמים בין המיתה למעשה", .amount 90)] = some .excluded := by decide

-- 38.12 · Evidence changes certainty. Missing evidence in the input stays pending.
private def witnesses (v : Value) : Facts :=
  [("התנה בעבודה או דיבור לשלטון", .yes), ("יש עדים לקיום", v)]

example : check eh038_12 1 (witnesses .yes) = some .supported := by decide
example : check eh038_12 2 (witnesses .yes) = some .excluded := by decide
example : check eh038_12 2 (witnesses .no) = some .supported := by decide
example : check eh038_12 2 (witnesses .missing) = some .pending := by decide

-- 100.5 · Without a specified currency, compare the two local values.
example : check eh100_5 3 [("מעות סתם", .yes), ("מטבע מקום הנישואין עדיף", .yes)] =
    some .supported := by decide
example : check eh100_5 4 [("מעות סתם", .yes), ("מטבע מקום הגירושין עדיף", .yes)] =
    some .supported := by decide

end ShulchanAruch.EvenHaEzer.Detail.Cases
