import ShulchanAruch.Orach.Details
import ShulchanAruch.Orach.Omer

/-! Regressions use the actual compiled clauses. The fixtures are textual
    readings, not real-world prescriptions or autonomous decisions. -/
namespace ShulchanAruch.Orach.Detail.Cases
set_option maxRecDepth 4096
set_option maxHeartbeats 1500000

private def results (cs : List Clause) (fs : Facts) (l : Option Layer := none) :=
  (select cs l fs).map Clause.outcome

private def keys (v : Value) : Facts :=
  [("שכירות לי\"ד ואילך", .yes), ("קניין שכירות", .yes), ("מסר מפתח לפני י\"ד", v)]

example : results oc437_1 (keys .no) = ["על המשכיר לבדוק"] := by decide
example : results oc437_1 (keys .yes) = ["על השוכר לבדוק"] := by decide
example : results oc437_1 (keys .missing) = [] := by decide
example : results oc437_1 [("מסר מפתח לפני י\"ד", .yes)] = [] := by decide
example : results oc437_1 (keys (.amount 1)) = [] := by decide
example : results oc437_2 [("המשכיר בעיר", .no)] = [] := by decide
example : results oc437_2 [("שכירות בי\"ד", .yes), ("ספק אם נבדק", .yes),
    ("המשכיר בעיר", .no)] = ["חזקתו בדוק", "מבטלו בלבו ודיו"] := by decide
example : results oc437_2 [("שכירות בי\"ד", .yes), ("ספק אם נבדק", .yes),
    ("המשכיר בעיר", .yes)] = ["שואלו אם בדקו"] := by decide

example : results oc031_2 [("חול המועד", .yes)] (some .body) =
    ["אסור להניח תפילין"] := by decide
example : results oc031_2 [("חול המועד", .yes), ("בבית הכנסת", .yes)] (some .gloss) =
    ["חייב בתפילין", "מניחים ומברכים", "אין מברכים בקול רם"] := by decide
example : results oc126_4 [("שליח ציבור טעה בלחש", .yes), ("טעות בשלוש ראשונות", .no)] =
    ["אינו חוזר להתפלל בלחש", "סומך על החזרה"] := by decide

private def wash (one two : Value) : Facts :=
  [("יבש", .yes), ("נתבשל מערב שבת", .no), ("מליח ישן", one), ("קולייס האספנין", two)]

example : results oc318_4 (wash .no .no) = ["אין שורים בחמין", "מותר להדיח"] := by decide
example : results oc318_4 (wash .yes .missing) = ["אין שורים בחמין", "אסור להדיח"] := by decide
example : results oc318_4 (wash .no .missing) = ["אין שורים בחמין"] := by decide

private def approaches (limb : Value) (role : Role) : List String :=
  let fs : Facts := [("חלה כל גופו", .yes), ("סכנת נפשות", .no),
    ("איסור דרבנן", .yes), ("סכנת אבר", limb), ("נסמך לדאורייתא", .no)]
  ((select oc328_17 (some .body) fs).filter (·.role == role)).map Clause.outcome

example : approaches .no .opinion = ["דעה א מתירים אף בלי סכנת אבר", "דעה ב אין עושים",
    "דעה ג עושים בשינוי", "דעה ד עושים גם בלי סכנת אבר"] := by decide
example : approaches .yes .decision = ["כדעה ג בלא שינוי"] := by decide
example : approaches .no .decision = ["כדעה ג בשינוי"] := by decide
example : approaches .missing .decision = [] := by decide

private def height (n : Nat) :=
  results oc345_10 [("ברה\"ר", .yes), ("גובה", .amount n),
    ("ריבוע", .amount 4), ("רבים מכתפים", .yes)]

example : height 2 = ["כקרקע ורשות הרבים"] := by decide
example : height 3 = ["כרמלית"] := by decide
example : height 8 = ["כרמלית"] := by decide
example : height 9 = ["רשות הרבים אף בלא רוחב ארבעה", "רשות הרבים"] := by decide
example : height 10 = ["רשות היחיד"] := by decide

example : results oc364_2 [("ננעלות בלילה", .no), ("ראויות להינעל", .yes)] =
    ["אין רשות הרבים ניתרת בדלתות אלה", "מועילות גם כשאינן ננעלות"] := by decide
example : results oc475_3 [("בלע יחד", .yes), ("כרך בסיב", .no)] =
    ["יצא ידי מצה", "לא יצא ידי מרור"] := by decide
example : results oc475_3 [("בלע יחד", .yes), ("כרך בסיב", .yes)] =
    ["לא יצא ידי מרור", "לא יצא אף ידי מצה"] := by decide
example : results oc489_8 [] = [] := by decide
example : (List.range 51).all (fun d =>
    let readings := triggered oc489_1 none [("יום לעומר", .amount d)]
    (!readings.isEmpty) == (omerParts d).isSome) = true := by decide
example : omerParts 36 = some (5, 1) := by decide
example : omerParts 49 = some (7, 0) := by decide
example : results oc489_8 [("ספק דילוג", .yes)] = ["סופר בשאר ימים בברכה"] := by decide
example : results oc589_8 [("כוונת שומע", .yes), ("כוונת משמיע", .no)] =
    ["לא יצא ידי חובתו"] := by decide
example : results oc589_9 [("שמע", .yes), ("כוונת שומע", .yes), ("כוונת משמיע לכלל", .yes)] =
    ["יצא גם כשאין היכרות"] := by decide

private def candles (n : Nat) := results oc671_2 [("לילה", .amount n)] (some .body)
example : (List.range 10).map candles = [[], ["מדליק נר אחד"], ["מדליק שניים"],
    ["מדליק שלושה"], ["מדליק ארבעה"], ["מדליק חמישה"], ["מדליק שישה"],
    ["מדליק שבעה"], ["מדליק שמונה"], []] := by decide
example : results oc671_7 [("מזוזה", .no), ("בדלת עצמה", .no)] (some .body) =
    ["מניח מימין"] := by decide
example : results oc671_7 [("מזוזה", .no), ("בדלת עצמה", .yes)] (some .body) =
    ["מחצי הכניסה לשמאל"] := by decide
example : results oc695_3 [("התחיל ביום", .yes), ("נמשכה בלילה", .yes)] =
    ["אומר על הנסים", "אין לאומרו", "אומרים על הנסים"] := by decide
example : results oc697_1 [("ט\"ו באדר ראשון", .yes)] (some .gloss) =
    ["נוהגים לאסור הספד ותענית"] := by decide
example : results oc135_13 [] = [] := by decide

private def needle (eye : Value) :=
  results oc301_8 [("יצא במחט תחובה", .yes), ("נקובה", eye)]

example : needle .yes = ["חייב", "פטור"] := by decide
example : needle .no = ["פטור", "חייב"] := by decide
example : needle .missing = [] := by decide
example : results oc257_3 [("תבן", .yes), ("לח", .yes)] = ["מוסיף הבל"] := by decide
example : results oc257_3 [("תבן", .yes)] = [] := by decide
example : results oc257_3 [("סלעים", .yes)] (some .gloss) =
    ["מותר להטמין אף שמוסיפים הבל"] := by decide
example : results oc298_11 [("נר בית הכנסת", .yes), ("יש אדם חשוב", .no)] =
    ["אין מברכים", "מברכים"] := by decide
example : results oc298_11 [("נר בית הכנסת", .yes), ("יש אדם חשוב", .yes)] =
    ["מברכים", "אין מברכים"] := by decide
example : results oc219_1 [("יורד ים", .yes)] = [] := by decide
example : results oc219_1 [("יורד ים", .yes), ("עלה מהים", .yes)] =
    ["צריך להודות"] := by decide

private def quorum (n : Nat) (v : Value) :=
  results oc055_22 [("ימים נוראים", .yes), ("חסרים למניין", .amount n),
    ("מנהג קבוע ומפורסם לכוף", v)]

example : quorum 2 .missing = ["כופין"] := by decide
example : quorum 3 .missing = [] := by decide
example : quorum 3 .no = ["אין כופין"] := by decide
example : quorum 3 .yes = ["כופין"] := by decide
example : quorum 4 .yes = ["כופין"] := by decide
example : quorum 5 .yes = [] := by decide
example : (triggered oc671_2 none [("לילה", .amount 3)]).map Clause.outcome =
    ["מדליק שלושה"] := by decide

end ShulchanAruch.Orach.Detail.Cases
