/- An optional comparison of bounded interpretations. The first fact is bit zero.
   A missing answer cannot show either agreement or a counterexample. -/
namespace CrossBook
inductive Answer where
  | yes | no | unknown
  deriving BEq, DecidableEq, Repr

inductive Result where
  | same | split | unresolved
  deriving BEq, DecidableEq, Repr

def compareAnswers (row : List Answer) : Result :=
  if row.contains .yes && row.contains .no then .split
  else if row.contains .unknown then .unresolved else .same

def distance (width i j : Nat) : Nat :=
  ((List.range width).filter fun b => i.testBit b != j.testBit b).length

/-- From a match seek a difference. From a difference seek a match.
    From an unresolved row prefer a counterexample if there is one. -/
def check (width : Nat) (evaluate : Nat → List Answer)
    (rows : List (List Answer)) (next : List (Option Nat)) : Bool :=
  let masks := List.range (2 ^ width)
  let kind := fun i => compareAnswers (evaluate i)
  rows == masks.map evaluate && next.length == masks.length &&
    masks.all fun i =>
      let target := if kind i == .split || !(masks.any fun j => kind j == .split)
                    then Result.same else Result.split
      let candidates := masks.filter fun j => j != i && kind j == target && kind i != target
      match next[i]? with
      | some none => candidates.isEmpty
      | some (some j) => candidates.contains j && candidates.all fun k =>
        distance width i j < distance width i k ||
          (distance width i j == distance width i k && j <= k)
      | none => false
end CrossBook

namespace CrossBook.words_and_intent
-- When must intent be spoken?
-- מתי צריך לבטא את הכוונה?
-- Does the person’s intention take effect in this case?
-- האם כוונתו של האדם מועילה במקרה הזה?
-- Compare accepting a fast, making a vow, accepting betrothal despite a failed condition and undoing a sale. Start with a decision kept private.
-- השוו קבלת תענית, נדר, הסכמה לקידושין למרות תנאי שלא התקיים וביטול מכר. התחילו בכוונה שנשארה בלב.
-- A Yes means a different consequence in each column. The fast is accepted, the bread vow binds, the betrothal stands, or the seller recovers the field. The evidence switch applies only to this sale. In the betrothal case, the man must hear her express acceptance and remain silent.
-- התוצאה של ״כן״ שונה בכל טור. התענית התקבלה, הנדר על הפת חל, הקידושין חלו או השדה חוזר למוכר. האומדנא נבדקת רק במכר זה. בקידושין מדובר באיש ששמע את הסכמתה המפורשת ושתק.
-- f0 · In each case the person expresses the intention aloud at the relevant time. / בכל מקרה האדם מבטא את כוונתו בפיו בשעה הקובעת.
-- f1 · In the land sale alone, compelling circumstances establish the seller’s purpose. / במכירת הקרקע בלבד יש אומדנא דמוכח לכוונת המוכר.
-- oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
-- Main text
-- גוף הסעיף
-- At Mincha the person firmly accepts a private fast for tomorrow. If spoken, the acceptance uses the stated formula in the prayer’s designated place.
-- בשעת תפילת מנחה אדם גומר בלבו לקבל תענית יחיד למחר. אם הוא מבטא זאת בפיו, הוא אומר את הנוסח במקום שנקבע בתפילה.
-- The passage recognizes both spoken acceptance and a firm decision in the heart at this particular time.
-- הסעיף מכיר הן בקבלה בפה הן בקבלה בלב בזמן זה.
def oc (_f0 _f1 : Bool) : Answer := .yes
-- yd-210-1 · אין הנדר חל עד שיוציא בשפתיו ויהיו פיו ולבו שוים
-- Main text
-- גוף הסעיף
-- A person intends an ordinary vow against eating wheat bread. If spoken, the vow uses valid wording that matches the intention.
-- אדם מתכוון לאסור על עצמו פת חיטים בנדר רגיל. אם הוא נודר בפיו, הלשון תקפה ומתאימה לכוונתו.
-- The vow requires words and agreement between speech and intention. Intention alone leaves the bread permitted under this proposed vow.
-- הנדר טעון ביטוי בשפתיים והתאמה בין הפה ללב. כשהייתה מחשבה בלבד, פת החיטים נשארת מותרת מצד נדר זה.
def yd (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-38-24 · אפילו אמרה בלבי היה להתקדש לו אפילו לא יתקיים התנאי אינה מקודשת
-- eh-38-24 · הגה אא"כ אמרה כן בפירוש בשעת הקדושין ושמע הבעל ושתק
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- He makes betrothal conditional on being wealthy and turns out to be poor. She would accept him either way. If she says so at betrothal, he hears and remains silent.
-- הוא מקדש אותה על מנת שהוא עשיר ונמצא עני. היא מוכנה להתקדש בכל מקרה. אם היא אומרת זאת בשעת הקידושין, הוא שומע ושותק.
-- His condition failed. Her private willingness cannot save the betrothal. Rema allows it to stand when she spoke expressly and he heard and remained silent.
-- התנאי שלו לא התקיים. רצונה שבלב אינו מועיל לקידושין. לפי הרמ״א הם חלים כשאמרה בפירוש והוא שמע ושתק.
def eh (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-207-3 · מי שמכר חצירו או שדהו ופירש בשעת המכירה שהוא מוכר כדי לילך למקום פלוני
-- cm-207-3 · ה"ז מחזיר לו הדמים ותחזור לו הקרקע שהרי פירש שאינו מוכר אלא לעשות דבר פלוני
-- cm-207-4 · כיון דבשעת המכירה לא אמר אינו חוזר: הגה מיהו אי איכא אומדנא דמוכח נתבטל המקח
-- Main text §§3–4 and Rema’s exception
-- גוף הסעיפים ג–ד וחריג הרמ״א
-- A seller parts with a field solely to finance a move that falls through. The question is whether that purpose lets him return the money and recover the field.
-- אדם מוכר שדה רק כדי לעבור למקום אחר ולבסוף המעבר נמנע. השאלה היא אם מטרתו מאפשרת לו להשיב את המעות ולקבל את השדה בחזרה.
-- Declaring the purpose at the sale makes it function as a condition. Private intent ordinarily falls short. Rema accepts a compelling inference even without the declaration.
-- פירוש מטרת המכר בשעת המכירה מועיל כתנאי. כוונה בלב לבדה אינה מספיקה. הרמ״א מכיר באומדנא דמוכח גם בלי אמירה.
def cm (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1), cm (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.yes, .no, .no, .no], [.yes, .yes, .yes, .yes], [.yes, .no, .no, .yes], [.yes, .yes, .yes, .yes]] [some 1, some 0, some 3, some 2] = true := by decide
theorem counterexample : compareAnswers (evaluate 0) = .split := by decide
end CrossBook.words_and_intent

namespace CrossBook.personal_distress
-- Whose discomfort counts?
-- בצערו של מי מתחשבים?
-- Does the distress meet the stated test for an exception?
-- האם הצער עומד בתנאי ההקלה שבסעיף?
-- Known personal sensitivity can take the place of a shared standard of distress.
-- רגישות אישית מוכרת יכולה להחליף את המבחן של צער שרבים חשים בו.
-- Try a known sensitivity that others do not share. We test only these two grounds for relief and set aside illness and other exemptions.
-- נסו רגישות מוכרת שאינה נחלת הרבים. ההשוואה מוגבלת לשני הנימוקים הללו ואינה עוסקת בחולי או בפטורים אחרים.
-- f0 · People ordinarily suffer under these conditions. / דרך בני אדם להצטער בתנאים האלה.
-- f1 · This person is known to be unusually sensitive. / ידוע שאדם זה איסטניס.
-- oc-640-4 · ולא יוכל אדם לומר מצטער אני אלא בדבר שדרך בני אדם להצטער בו [טור] ואין המצטער פטור אלא אם ינצל עצמו מן הצער
-- Rema’s gloss
-- הגהת הרמ״א
-- A new smell keeps someone from sleeping in a sukkah built in a suitable place. Sleeping indoors would bring relief.
-- ריח שהופיע לאחר הקמת הסוכה במקום ראוי מונע מאדם לישון בה. בבית יוכל לישון בלי צער.
-- The gloss asks whether people ordinarily suffer from this cause. On a strict reading of that test, personal sensitivity alone falls short.
-- ההגהה בוחנת אם דרך בני אדם להצטער מסיבה זו. בקריאה מצמצמת של תנאי זה אין די ברגישות אישית.
def oc (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-381-3 · ולא כל מי שאומר אסטניס אני מתירין לו אלא דוקא שהוא ידוע שהוא אסטניס ומתנהג בנקיות ואם לא ירחץ יצטער הרבה ויבא לידי מיחוש
-- Main text
-- גוף הסעיף
-- A mourner accustomed to keeping clean seeks to bathe during the first week. Going without a bath would cause severe distress and physical discomfort.
-- אבל המקפיד על ניקיונו מבקש לרחוץ את כל גופו בשבעה. בלי רחיצה יצטער הרבה ויבוא לידי מיחוש.
-- The exception for an unusually sensitive mourner requires that sensitivity to be known. A claim or a common reaction alone falls short.
-- להיתר של אסטניס דרוש שיהיה ידוע כאסטניס. אמירה בלבד או צער המשותף לרבים אינם ממלאים תנאי זה.
def yd (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.no, .yes], [.yes, .yes]] [some 1, some 0, some 0, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.personal_distress

namespace CrossBook.habit_and_aversion
-- Usually or always?
-- בדרך כלל או תמיד?
-- Does the person's sensitivity change the usual result?
-- האם רגישותו של האדם משנה את הדין הרגיל?
-- A settled habit suffices even when the person occasionally departs from it.
-- די בהרגל קבוע גם אם האדם חורג ממנו לפעמים.
-- The two passages use different measures of sensitivity. The sale comparison asks only whether the stated exception applies and leaves the precise remedy aside.
-- הסעיפים מודדים רגישות בדרכים שונות. במכר נבדקת רק תחולת החריג, בלי לקבוע את הסעד המדויק.
-- f0 · The person occasionally makes an exception to the habit. / האדם חורג מדי פעם מהרגלו.
-- oc-181-10 · אדם שהוא אסטניס ורגיל ליטול ידיו אחר הסעודה לדידיה הוו ידים מזוהמות וצריך ליטול ידיו קודם ברכת המזון
-- Main text
-- גוף הסעיף
-- In a community where some omit the final handwashing, a sensitive diner habitually washes after eating. An exception means sometimes skipping that wash.
-- במקום שיש הנוהגים שלא ליטול מים אחרונים, סועד אסטניס רגיל ליטול ידיו אחרי האוכל. החריגה היא ויתור על הנטילה לפעמים.
-- The text treats the diner's hands as soiled and requires washing before grace. We read “habitually” as compatible with an occasional lapse.
-- ידיו נחשבות מזוהמות לגביו, ולכן עליו ליטול אותן לפני ברכת המזון. לפי קריאתנו גם מי שמדלג לעיתים עדיין נקרא רגיל.
def oc (_f0 : Bool) : Answer := .yes
-- cm-233-1 · המקח קיים ומחזיר לו אונאתו אא"כ ידוע שהלוקח איסטניס שאינו אוכל כלל בשר איל שאינו מסורס
-- Rema’s gloss
-- הגהת הרמ״א
-- A buyer known to avoid meat from uncastrated rams receives it in place of meat from a castrated ram. An exception means sometimes eating the unwanted kind.
-- קונה הידוע כמי שנמנע מבשר איל שאינו מסורס קיבל בשר כזה בחזקת בשר איל מסורס. החריגה היא שהקונה אוכל לפעמים גם בשר איל שאינו מסורס.
-- The sale normally stands with repayment of the overcharge. The stated exception requires a buyer known never to eat this meat.
-- בדרך כלל המקח קיים ומחזירים לקונה את האונאה. החריג המפורש דורש שיהיה ידוע שאין הקונה אוכל בשר זה כלל.
def cm (f0 : Bool) : Answer := (if f0 then .no else .yes)
def evaluate (mask : Nat) := [oc (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.yes, .yes], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.habit_and_aversion

namespace CrossBook.wedding_quorum
-- A tenth at the wedding meal
-- עשירי בסעודת חתונה
-- Does the group have the required ten?
-- האם יש כאן מניין של עשרה?
-- Anyone who completes ten for the invitation to grace also completes ten for the wedding blessings.
-- מי שמשלים לעשרה בזימון משלים לעשרה גם בברכת חתנים.
-- The same meal can support a zimun of ten under the main reading while falling short for the full wedding blessings. Asher Bara alone has a separate threshold.
-- באותה סעודה ייתכן זימון בעשרה לפי גוף הסעיף בלי מניין לשבע ברכות. לברכת אשר ברא לבדה דין נפרד.
-- f0 · A boy below thirteen who understands whom they bless joins the meal. / מצטרף לסעודה ילד מתחת לגיל שלוש עשרה היודע למי מברכים.
-- f1 · Another eligible adult man joins the meal. / מצטרף לסעודה עוד איש גדול הכשר למניין.
-- oc-199-10 · קטן שהגיע לעונת הפעוטות ויודע למי מברכין מזמנין עליו ומצטרף בין לשלשה בין לעשרה
-- oc-199-10 · הגה וי"א דאין מצרפין אותו כלל עד שיהא בן שלש עשרה שנה
-- Main text
-- גוף הסעיף
-- Nine eligible adult men including the groom eat bread together, as do any who join. The boy has reached the age of practical understanding called pe’utot.
-- תשעה גברים גדולים הכשרים למניין ובהם החתן אוכלים פת יחד, וכך עושים גם המצטרפים. הילד הגיע לעונת הפעוטות.
-- For zimun the main text counts this boy toward ten. Rema records a custom excluding him, which would change the result when only the boy joins.
-- לזימון גוף הסעיף מצרף ילד כזה לעשרה. הרמ״א מביא מנהג שלא לצרפו, ולפיו התוצאה משתנה כשהילד לבדו מצטרף.
def oc (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
-- eh-62-4 · אין מברכים ברכת חתנים אלא בעשרה גדולים ובני חורין וחתן מן המנין בין כשאומרים אותה בשעת נשואין בין כשאומרים אותה אחר ברכת המזון
-- Main text
-- גוף הסעיף
-- The same diners consider the full wedding blessings after grace. Assume all other requirements are met.
-- אותם סועדים מבקשים לברך את כל שבע הברכות לאחר ברכת המזון. מניחים שכל שאר התנאים מתקיימים.
-- The groom counts among the nine. A tenth adult is needed for the full blessings, regardless of the boy's understanding.
-- החתן נמנה עם התשעה. לכל הברכות נדרש עשירי גדול, גם אם הילד יודע למי מברכים.
def eh (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.yes, .yes], [.yes, .yes]] [some 1, some 0, some 1, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.wedding_quorum

namespace CrossBook.washing_for_cleanliness
-- Washing away dirt
-- רחיצה להסרת לכלוך
-- May the person wash their hands with hot water?
-- האם מותר לרחוץ את הידיים בחמין?
-- Removing dirt can permit a wash that would otherwise be forbidden for pleasure.
-- הסרת לכלוך יכולה להתיר רחיצה שאסורה לשם תענוג.
-- The parallel depends on hot water. For clean hands the main text on mourning permits cold water, while Yom Kippur still bars washing for pleasure.
-- ההקבלה תלויה בחום המים. בידיים נקיות גוף הסעיף באבלות מתיר צונן, וביום הכיפורים גם רחיצה בצונן לתענוג אסורה.
-- f0 · The hands are soiled and the person washes only to remove the dirt. / הידיים מלוכלכות והרחיצה נועדה רק להסרת הלכלוך.
-- oc-613-1 · ואם היו ידיו או רגליו או שאר גופו מלוכלכי' בטיט או בצואה או שנטף דם מחוטמו מותר לרחצם שלא אסרו אלא רחיצה של תענוג
-- Main text
-- גוף הסעיף
-- On Yom Kippur a person wants to wash for pleasure unless there is mud and filth to remove.
-- ביום הכיפורים אדם רוצה לרחוץ לתענוג, אלא אם כן עליו להסיר טיט וצואה מידיו.
-- Even dipping a finger for pleasure is forbidden. The passage permits washing the soiled areas.
-- אפילו הושטת אצבע למים לשם תענוג אסורה. הסעיף מתיר לרחוץ את המקומות המלוכלכים.
def oc (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-381-1 · אבל פניו ידיו ורגליו בחמין אסור בצונן מותר ואם היה מלוכלך בטיט וצואה רוחץ כדרכו ואינו חושש
-- Main text
-- גוף הסעיף
-- During the first week of mourning the same choice arises between washing for pleasure and removing mud and filth.
-- בימי השבעה עולה אותה בחירה בין רחיצה לתענוג ובין הסרת טיט וצואה.
-- The main text bars washing clean hands in hot water for pleasure and allows ordinary washing to remove the dirt.
-- גוף הסעיף אוסר לרחוץ ידיים נקיות בחמין לתענוג ומתיר רחיצה כרגיל להסרת הלכלוך.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0), yd (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : oc f0 = yd f0 := by
  cases f0 <;> decide
end CrossBook.washing_for_cleanliness

namespace CrossBook.market_majority
-- What can a market majority prove?
-- מה מוכיח הרוב בשוק?
-- Can the local proportions alone establish the proposed conclusion?
-- האם די בשיעור הרוב המקומי כדי לבסס את המסקנה המוצעת?
-- Test whether following the majority for an item of unknown origin also justifies recovering money from a seller.
-- נבדוק אם ההליכה אחר הרוב בבירור מקורו של חפץ מספיקה גם להוצאת ממון מהמוכר.
-- The first inquiry classifies an item under a specified rule. The second must overcome possession. Evidence from this buyer’s habits or from the price could change the sale case.
-- במקרה הראשון מבררים את דין הבשר בשלב מוגדר. בשני צריך להוציא ממון ממוחזק. ראיה מהרגלי הקונה המסוים או מהמחיר עשויה לשנות את דין המכר.
-- f0 · The majority favors the proposed conclusion / הרוב תומך במסקנה המוצעת
-- yd-63-1 · בשר הנמצא מושלך בשוק הלך אחר הרוב דכל דפריש מרובא פריש אם היו רוב המוכרים עובדי כוכבים אסור ואם היו רוב המוכרים ישראל מותר
-- yd-63-1 · זהו דין תורה וכבר אסרו חכמים כל הבשר הנמצא בין בשוק בין ביד עובד כוכבים
-- Main text, Torah law stage only
-- לשון המחבר, מדין תורה בלבד
-- Someone finds meat in the market. Test whether it counts as permitted under Torah law when most sellers are Jewish, or, if unchecked, when most are gentiles.
-- נמצא בשר בשוק. בודקים אם הוא מותר מדין תורה כשרוב המוכרים ישראל, ובהיעדר סימון כשרוב המוכרים נכרים.
-- The meat has already left its source. At this stage the majority of sellers determines its status in either direction. The same passage then records a rabbinic prohibition even if all the sellers are Jewish.
-- הבשר כבר פרש ממקורו. בשלב זה הולכים אחר רוב המוכרים בין להיתר ובין לאיסור. בהמשך הסעיף מובא איסור חכמים גם כשכל המוכרים ישראל.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-232-23 · אינו מקח טעות שיכול לו' לשחיטה מכרתיו אע"פ שהרוב קונים לחרישה ולא אזלינן בתר רובא להוציא מיד המוכר
-- Main text
-- לשון המחבר
-- The buyer paid for a goring ox and wants a refund, claiming he bought it to plow. His habits and the price fit either purpose, while most buyers want oxen for plowing if checked, for slaughter otherwise.
-- הלוקח שילם על שור נגחן ודורש החזר בטענה שקנאו לחרישה. הרגליו והמחיר מתאימים לשתי המטרות, ורוב הקונים מעוניינים בחרישה אם התיבה מסומנת ובשחיטה אם אינה מסומנת.
-- Even a majority buying to plow cannot extract the payment from the seller. We infer that a majority buying for slaughter gives the buyer no better claim.
-- אפילו רוב הקונים לחרישה אינו מספיק להוציא את הכסף מהמוכר. מכאן הסקנו שקל וחומר שרוב הקונים לשחיטה אינו מסייע לתביעת הלוקח.
def cm (_f0 : Bool) : Answer := .no
def evaluate (mask : Nat) := [yd (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.market_majority

namespace CrossBook.retracting_status
-- When can she take back her words?
-- מתי היא יכולה לחזור בה?
-- Is her correction of her earlier statement accepted?
-- האם מקבלים את חזרתה מדבריה הראשונים?
-- Test whether prompt correction and a credible explanation play the same roles in two personal status claims.
-- נבדוק אם לחזרה מיידית ולאמתלה שיש בה ממש יש אותו משקל בשתי הצהרות על מעמד אישי.
-- The parallel holds for speech alone. YD separately addresses distinctive clothing seen by others. The EH gloss reports a stricter view if she named a particular man.
-- ההקבלה מוגבלת לדיבור בלבד. ביורה דעה דנים בנפרד בבגדי נידות שנראו לאחרים. בהגהה באבן העזר מובאת דעה מחמירה כשנקבה בשם המקדש.
-- f0 · She corrects herself within tokh kedei dibbur, the brief interval for retraction / חזרה בה בתוך כדי דיבור
-- f1 · She gives a credible reason for the original statement / נתנה אמתלה שיש בה ממש לדבריה הראשונים
-- yd-185-3 · אמרה לבעלה טמאה אני ואחר כך אמרה טהורה אני אינה נאמנת (אם הוא לאחר כדי דבור) (ב"י בשם רבינו ירוחם) ואם נתנה אמתלא לדבריה
-- Main text with the parenthetical timing qualification
-- לשון המחבר בצירוף סייג הזמן שבסוגריים
-- She tells her husband she is ritually impure, then says she is pure. Her words are the only evidence. One explanation is that she felt too weak for intercourse.
-- אמרה לבעלה שהיא טמאה ואחר כך אמרה שהיא טהורה. אין ראיה מלבד דבריה. אמתלה אפשרית היא שלא היה בה כוח לתשמיש.
-- The parenthesis places the refusal after the brief interval. We infer acceptance within it. Even later, the text accepts a sufficient explanation.
-- הסוגריים מעמידים את חוסר הנאמנות לאחר כדי דיבור. מכאן הסקנו שבתוך כדי דיבור נאמנת. גם לאחר מכן הסעיף מקבל אמתלה מספקת.
def yd (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
-- eh-47-4 · אמרה היא בעצמה נתקדשתי וחזרה ואמרה פנויה אני תוך כדי דיבור נאמנת לאחר כדי דיבור אינ' נאמנת ואם נותנת אמתלאה לדבריה
-- eh-47-4 · וראינו בדבריה ממש הרי זו נאמנת ואם לא נותנת אמתלאה או שנתנה ואין בה ממש אינה נאמנת
-- Main text
-- לשון המחבר
-- She says she was betrothed without naming a man, then says she is single. One explanation is that she wanted to deter unsuitable suitors.
-- אמרה שהתקדשה בלי לנקוב בשם איש ואחר כך אמרה שהיא פנויה. אמתלה אפשרית היא שביקשה להרחיק מחזרים שאינם מהוגנים.
-- The text accepts an immediate correction. Later it requires a reason that withstands scrutiny. Merely giving an explanation does not suffice.
-- חזרה בתוך כדי דיבור מתקבלת. לאחר מכן צריך לראות שיש ממש באמתלה. עצם מתן הסבר אינו מספיק.
def eh (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [yd (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .yes], [.yes, .yes], [.yes, .yes]] [none, none, none, none] = true := by decide
theorem restrictedAgreement (f0 f1 : Bool) : yd f0 f1 = eh f0 f1 := by
  cases f0 <;> cases f1 <;> decide
end CrossBook.retracting_status

namespace CrossBook.prior_status
-- Which facts were already established?
-- מה כבר הוחזק לפני המחלוקת?
-- Does the earlier status prevail over the disputed change?
-- האם המעמד הקודם גובר על השינוי השנוי במחלוקת?
-- Test whether independent evidence of an earlier marriage or earlier ownership changes which claim prevails.
-- נבדוק אם ביסוס עצמאי של נישואין קודמים או של בעלות קודמת משנה איזו טענה גוברת.
-- The shared pattern breaks if both witnesses agree there was a get and differ only about where it landed, or if Shimon has qualifying possession with a valid claim. The oath belongs to the land dispute alone.
-- ההקבלה משתנה אם העדים מסכימים שנזרק גט ונחלקים רק למי היה קרוב, או אם שמעון החזיק כראוי ובטענה. השבועה שייכת לדין הקרקע בלבד.
-- f0 · The earlier status is established independently of the current dispute / המעמד הקודם מבוסס בלי להסתמך על הטענות שבמחלוקת
-- eh-152-5 · אחד אומר נתגרשה וא' אומר לא נתגרשה לא תנשא ואם נשאת אם היתה בחזקת אשת איש תצא בכל ענין
-- eh-152-5 · אם יש הכחשה בעדותן כגון שא' אומר נתגרשה וא' אומר מעולם לא היו בה ספק גירושין תנשא לכתחלה
-- Main text
-- לשון המחבר
-- One witness says she was divorced. The other denies that there was ever any question of divorce. Toggle whether the marriage was already established apart from these witnesses.
-- עד אחד אומר שנתגרשה ואחר אומר שמעולם לא היו בה ספק גירושין. בודקים אם הוחזקה אשת איש גם בלי שני העדים האלה.
-- An established marriage survives this conflict, and even a subsequent marriage must end. If the conflicting witnesses alone supply the earlier status, the text allows marriage in this specific form of contradiction.
-- אם כבר הוחזקה אשת איש, הסתירה אינה מוציאה אותה מחזקתה ואף אם נישאה תצא. אם הוחזקה רק על פי שני העדים האלה, בהכחשה המסוימת הזאת מותר לה להינשא לכתחילה.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-140-1 · ואם אין עדים לראובן שהיה שלו אין צריך שמעון חזקה אלא נשבע ועומד בשלו
-- cm-140-1 · קרקע בחזקת בעליה עומדת שקרקע הידוע לראובן בעדים שיודעים שהיה בחזקתו אפילו יום אחד
-- Main text
-- לשון המחבר
-- Reuven claims a field occupied by Shimon, who says he bought it but lacks a qualifying period of possession. Toggle whether witnesses establish Reuven’s earlier possession.
-- ראובן מערער על שדה שבידי שמעון. שמעון טוען שקנה אותו אך לא החזיק בו כשיעור הנדרש. בודקים אם עדים מעידים על חזקתו הקודמת של ראובן.
-- With those witnesses, Reuven recovers the field after a hesset oath. Without them Shimon can swear and keep it. The oath falls on a different person in the two settings.
-- כשיש עדים ראובן נשבע היסת ונוטל את השדה. כשאין עדים שמעון נשבע ומחזיק בו. שינוי הראיה משנה גם את זהות הנשבע.
def cm (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [eh (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : eh f0 = cm f0 := by
  cases f0 <;> decide
end CrossBook.prior_status

namespace CrossBook.visible_loan
-- Whose money did he borrow?
-- למי שייכים כספי ההלוואה?
-- Can the woman recover the loan after divorce?
-- האם האישה יכולה לגבות את ההלוואה לאחר הגירושין?
-- Test whether the presumption that the money belongs to the husband extends to funds kept openly.
-- נבדוק אם החזקה שהכסף שייך לבעל חלה גם כשהמעות היו גלויות.
-- The two books preserve the disagreement. Even HaEzer also states the opening rule, and Choshen Mishpat flags the alternative. The counterexample distinguishes the two readings within those sources.
-- שני הספרים משמרים את המחלוקת. גם באבן העזר מובא הדין הראשון, ובחושן משפט מציינים את הדעה החולקת. הדוגמה מבחינה בין שתי קריאות בתוך המקורות.
-- f0 · The funds were kept openly when he borrowed them / המעות לא היו טמונים בשעת ההלוואה
-- cm-127-1 · וכל מה שהוא ביד האשה הוא בחזקת בעלה עד שתביא ראיה שהוא מנדונייתה (ויש חולקין בזה וכמו שנתבאר באה"ע סי' פ"ו)
-- Main rule before the reference to dissent
-- הדין הראשון לפני ההפניה לחולקים
-- A husband borrows money from his wife and later divorces her. She has no proof that the money came from her dowry.
-- הבעל לווה כסף מאשתו ואחר כך גירשה. אין בידה ראיה שהכסף בא מנדונייתה.
-- The opening rule presumes that money in her hands belongs to him. We read this rule alone as applying whether the funds were hidden or visible. The parenthesis points directly to the dissent in Even HaEzer.
-- לפי הדין הראשון מה שבידה בחזקת הבעל. בקריאת דין זה לבדו הנחנו שהוא חל גם על מעות גלויות וגם על טמונות. הסוגריים מפנים במפורש לחולקים באבן העזר.
def cm (_f0 : Bool) : Answer := .no
-- eh-86-2 · וי"א דוקא אם היו המעות טמונים כשלוה ממנה אבל לא היו המעות טמונים ולוה ממנה צריך לשלם לה אפילו לאחר שגירשה
-- Alternative reported in Rema’s gloss, citing Tur
-- דעת יש אומרים בהגהת הרמ״א בשם הטור
-- Use the same loan. She does not manage household business or hold his assets in trust. Both parties agree on whether the money was hidden.
-- אותה הלוואה. האישה אינה נושאת ונותנת בתוך הבית והבעל אינו מפקיד בידיה את ניהול נכסיו. שניהם מסכימים אם המעות היו טמונים.
-- On this view he must repay a loan of visible funds. The denial of recovery is limited here to hidden money.
-- לדעה זו במעות גלויות עליו לפרוע את ההלוואה. שלילת הגבייה מוגבלת כאן למעות טמונות.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [cm (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.no, .yes]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.visible_loan

namespace CrossBook.proof_of_intent
-- Can circumstances undo an act?
-- האם אומדנא יכולה לבטל מעשה?
-- Can the inference about unspoken intent defeat the apparent result?
-- האם אומדנא בדבר כוונה שלא נאמרה יכולה לבטל את התוצאה הנראית לעין?
-- Test whether compelling evidence of private intent carries the same weight in a sale and in betrothal.
-- נבדוק אם לאומדנא דמוכח יש אותו משקל במכר ובקידושין.
-- The comparison changes only the strength of an inference. Betrothal against her will and payment of an existing debt have separate rules in the same seif.
-- ההשוואה משנה רק את עוצמת האומדנא. באותו סעיף נידונו בנפרד קידושין בעל כורחה ופירעון חוב קיים.
-- f0 · The surrounding evidence is compelling. / הנסיבות עולות לכדי אומדנא דמוכח.
-- cm-207-4 · כיון דבשעת המכירה לא אמר אינו חוזר: הגה מיהו אי איכא אומדנא דמוכח נתבטל המקח
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- A seller has a particular purpose in mind but states no condition at the sale. The plan fails.
-- למוכר מטרה מסוימת והוא אינו מפרש אותה בשעת המכר. לבסוף התוכנית אינה יוצאת לפועל.
-- The main text holds the seller to the sale even when the purpose seems apparent. Rema makes an exception for a compelling inference.
-- לפי גוף הסעיף אין המוכר חוזר בו גם כשנראה שמכר לשם אותה מטרה. הרמ״א מבטל את המקח כשיש אומדנא דמוכח.
def cm (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-42-1 · ואין הולכין בענין קידושין אחר אומדנות והוכחות המוכיחות שלא כיוונה לשם קידושין
-- Rema’s gloss
-- הגהת הרמ״א
-- She asked him to betroth her. He threw the betrothal money into her lap with the declaration, and she immediately shook it off and said she had been joking.
-- היא ביקשה שיקדש אותה. הוא זרק כסף קידושין לחיקה ואמר לה שהיא מקודשת לו. מיד ניערה את בגדיה וטענה שהתכוונה לשחוק.
-- In this case Rema upholds the betrothal even when the circumstances support her account. Strengthening that inference alone does not change his answer.
-- במקרה זה הרמ״א מקיים את הקידושין גם כשהנסיבות תומכות בדבריה. חיזוק האומדנא לבדו אינו משנה את התוצאה.
def eh (_f0 : Bool) : Answer := .no
def evaluate (mask : Nat) := [cm (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.proof_of_intent

namespace CrossBook.whose_condition
-- Who set the condition?
-- מי קבע את התנאי?
-- Does the conditional act take effect?
-- האם המעשה המותנה חל?
-- For a valid condition agreed at the outset, test whether fulfillment decides the outcome regardless of who proposed it.
-- בתנאי תקף שהוסכם עליו מראש נבדוק אם קיומו מכריע בלי תלות בזהות המתנה.
-- Both acts are otherwise complete. An assurance the seller adds late for the buyer’s benefit can raise a separate question about whether it ever became a condition.
-- בשני הצדדים המעשה שלם מכל בחינה אחרת. כשמוכר מוסיף באיחור הבטחה לטובת הקונה יש לברר בנפרד אם היא בכלל נעשתה לתנאי.
-- f0 · The condition was fulfilled. / התנאי התקיים.
-- f1 · The recipient set the condition. / הצד המקבל התנה את התנאי.
-- eh-38-1 · המקדש על תנאי אם נתקיים התנאי מקודשת ואם לאו אינה מקודשת בין שיהיה התנאי מן האיש בין שיהיה מן האשה
-- Main text
-- גוף הסעיף
-- He gives her the betrothal money before witnesses. Either she, as recipient, or he, as giver, specifies a valid condition.
-- הוא נותן לה כסף קידושין בפני עדים. התנאי תקף, בין שהתנתה אותו האישה המקבלת ובין שהתנה אותו האיש הנותן.
-- She is betrothed if the condition is met. The text expressly gives the same result when either party set it.
-- היא מקודשת אם התקיים התנאי. הסעיף משווה בפירוש בין תנאי שלה לתנאי שלו.
def eh (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-207-1 · אם נתקיימו התנאים נקנה הדבר שהוקנה ואם לא נתקיים התנאי לא קנה וכבר נתבאר משפטי התנאי בטור אבן העזר
-- cm-207-1 · והתנה תנאים שאפשר לקיימם בין שהתנה המקנה בין שהתנה הקונה
-- Main text
-- גוף הסעיף
-- The parties perform a valid act of acquisition. The buyer as recipient or the seller as giver set a feasible condition from the start.
-- הצדדים עשו מעשה קניין תקף. את התנאי שניתן לקיימו הציב מראש הקונה המקבל או המוכר הנותן.
-- The buyer acquires the property if the condition is met. The seif includes both parties and points to Tur, Even HaEzer for the rules of conditions.
-- הקונה זוכה בנכס אם התקיים התנאי. הסעיף כולל תנאי של כל אחד מהצדדים ומפנה לטור אבן העזר לדיני תנאים.
def cm (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [eh (mask.testBit 0) (mask.testBit 1), cm (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .yes], [.no, .no], [.yes, .yes]] [none, none, none, none] = true := by decide
theorem restrictedAgreement (f0 f1 : Bool) : eh f0 f1 = cm f0 f1 := by
  cases f0 <;> cases f1 <;> decide
end CrossBook.whose_condition

namespace CrossBook.spoken_reservation
-- A reservation kept private
-- הסתייגות שנשארה בלב
-- Does the reservation change what the stated terms would produce?
-- האם ההסתייגות משנה את התוצאה העולה מן הדברים שנאמרו?
-- Compare a private reservation with one clearly expressed at the relevant time.
-- נשווה בין הסתייגות שבלב להסתייגות שנאמרה במפורש במועד הקובע.
-- A Yes means the reservation changes the outcome. It prevents the vow but preserves the betrothal. The timing and the other party’s response are specific to each case.
-- תשובת כן פירושה שההסתייגות משנה את התוצאה. היא מונעת את הנדר ומקיימת את הקידושין. לכל מקרה דרישות משלו לגבי המועד ותגובת הצד השני.
-- f0 · The reservation was stated aloud in time. / ההסתייגות נאמרה בקול במועד הקובע.
-- yd-211-1 · שהוציא תחילה בשפתיו לומר שלא יהא נדר אבל אם חשב כך בלבו הוי דברים שבלב ואינם מבטלים הנדר שהוציא בשפתיו
-- Main text
-- גוף הסעיף
-- Before making a particular vow, a person decides that this vow should have no force. Does that person say so before making the vow?
-- לפני נדר מסוים אדם מתכוון שנדר זה לא יחול. נבדוק אם אמר זאת בפירוש לפני שנדר.
-- A clear prior declaration blocks this vow. A silent reservation leaves the spoken vow in force.
-- אמירה מפורשת מראש מונעת את חלות הנדר הזה. מחשבה בלבד משאירה את הנדר שביטא בשפתיו בתוקפו.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-38-24 · אפילו אמרה בלבי היה להתקדש לו אפילו לא יתקיים התנאי אינה מקודשת
-- eh-38-24 · הגה אא"כ אמרה כן בפירוש בשעת הקדושין ושמע הבעל ושתק
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- He makes betrothal conditional on being wealthy and turns out to be poor. She would accept him either way. If she says so at betrothal, he hears and remains silent.
-- הוא מקדש אותה על מנת שהוא עשיר ונמצא עני. היא מוכנה להתקדש בכל מקרה. אם היא אומרת זאת בשעת הקידושין, הוא שומע ושותק.
-- His condition failed. Her private willingness cannot save the betrothal. Rema allows it to stand when she spoke expressly and he heard and remained silent.
-- התנאי שלו לא התקיים. רצונה שבלב אינו מועיל לקידושין. לפי הרמ״א הם חלים כשאמרה בפירוש והוא שמע ושתק.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [yd (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : yd f0 = eh f0 := by
  cases f0 <;> decide
end CrossBook.spoken_reservation

namespace CrossBook.silent_commitment
-- Can a decision bind without words?
-- האם החלטה שבלב מחייבת?
-- Does this person’s commitment take effect?
-- האם הקבלה של אדם זה חלה?
-- Test whether a deliberate commitment always needs spoken words.
-- נבדוק אם כל קבלה מכוונת טעונה ביטוי בשפתיים.
-- The silent acceptance concerns tomorrow’s private fast during Mincha. Extending it to an ordinary food vow would erase the speech requirement in Yoreh De’ah.
-- הקבלה בלב עוסקת בתענית יחיד למחר בשעת מנחה. החלתה על נדר רגיל בענייני אכילה תבטל את דרישת הביטוי בשפתיים שביורה דעה.
-- f0 · The person voiced the intended commitment. / האדם ביטא בשפתיו את מה שקיבל בלבו.
-- oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
-- Main text
-- גוף הסעיף
-- At Mincha the person firmly accepts a private fast for tomorrow. If spoken, the acceptance uses the stated formula in the prayer’s designated place.
-- בשעת תפילת מנחה אדם גומר בלבו לקבל תענית יחיד למחר. אם הוא מבטא זאת בפיו, הוא אומר את הנוסח במקום שנקבע בתפילה.
-- The passage recognizes both spoken acceptance and a firm decision in the heart at this particular time.
-- הסעיף מכיר הן בקבלה בפה הן בקבלה בלב בזמן זה.
def oc (_f0 : Bool) : Answer := .yes
-- yd-210-1 · אין הנדר חל עד שיוציא בשפתיו ויהיו פיו ולבו שוים
-- Main text
-- גוף הסעיף
-- A person intends an ordinary vow against eating wheat bread. If spoken, the vow uses valid wording that matches the intention.
-- אדם מתכוון לאסור על עצמו פת חיטים בנדר רגיל. אם הוא נודר בפיו, הלשון תקפה ומתאימה לכוונתו.
-- The vow requires words and agreement between speech and intention. Intention alone leaves the bread permitted under this proposed vow.
-- הנדר טעון ביטוי בשפתיים והתאמה בין הפה ללב. כשהייתה מחשבה בלבד, פת החיטים נשארת מותרת מצד נדר זה.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0), yd (mask.testBit 0)]
theorem published : check 1 evaluate [[.yes, .no], [.yes, .yes]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 0) = .split := by decide
end CrossBook.silent_commitment

namespace CrossBook.preventing_loss
-- Who can save the crop?
-- מי רשאי להציל את היבול?
-- May the proposed worker irrigate this field now?
-- האם מותר לעובד המוצע להשקות עכשיו את השדה?
-- Test whether the permission to prevent loss travels with the work, whoever does it.
-- האם ההיתר למנוע הפסד חל על המלאכה בלי קשר לזהות העושה?
-- The owner’s status changes the answer even when the work prevents the same loss. Rema records a further leniency when nobody else can help. That situation is outside this test.
-- מעמדו של הבעלים משנה את התשובה גם כשהמלאכה מונעת אותו הפסד. הרמ״א מביא קולא נוספת כשאין מי שיוכל לעזור. מקרה זה מחוץ להשוואה.
-- f0 · An irrigated field already being watered will deteriorate without water. Otherwise watering a rain-fed field would only improve the yield. / זהו בית השלחין שהחלו להשקותו והוא ייפסד בלי מים. אחרת מדובר בבית הבעל שההשקיה רק תשביח אותו.
-- f1 · An independent helper will do the work instead of the owner. / אדם אחר שאינו תלוי בבעל השדה יעשה את המלאכה במקומו.
-- oc-537-1 · בית השלחין (פי' הארץ הצמאה) שהתחיל להשקותה קודם המועד מותר להשקותה
-- oc-537-1 · אבל שדה הבעל שאין משקין אותו אלא להשביחה יותר אסור
-- Main text
-- גוף הסעיף
-- During Chol HaMoed the owner is not in mourning. Assume a permitted water supply, no excessive effort and no independent issue of wages.
-- בחול המועד הבעלים אינו אבל. מניחים שמקור המים מותר, שאין טרחה יתרה ושאין שאלה נפרדת של שכר.
-- The seif distinguishes preventing deterioration from improving yield. We apply that distinction to either worker.
-- הסעיף מבחין בין מניעת הפסד להשבחה בלבד. אנו מחילים את ההבחנה על שני העובדים.
def oc (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-380-4 · אפי' דבר האבד אסור האבל לעשות בין הוא בין עבדיו ושפחותיו ובניו ובנותיו שמעשה ידיהם שלו
-- yd-380-5 · אלא אם כן הוא דבר האבד שדבר האבד מותר לאבל לעשות ע"י אחרים
-- Main text, §§4–5
-- גוף הסעיפים ד–ה
-- The owner is in the first three days of mourning outside a festival. An independent helper is available throughout.
-- בעל השדה בשלושת הימים הראשונים לאבלו שלא בזמן המועד. בכל המקרים זמין אדם אחר שיכול להשקות.
-- The owner may not do the work personally. Section 5 allows another person to do it to prevent loss.
-- האבל אינו רשאי לעשות את המלאכה בעצמו. סעיף ה מתיר לעשותה על ידי אחרים למניעת הפסד.
def yd (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.no, .no], [.yes, .yes]] [some 1, some 0, some 1, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.preventing_loss

/- Each intervention replaces one principle at fixed facts. A wire selects the
   conclusion it governs. Projections translate a local fact mask into the
   premises of that principle. Unwired positions keep their original reading. -/
namespace DependencyGraph
open CrossBook

structure Wire where
  column : Nat
  project : Nat → Nat
  replacement : Nat → Answer

def propagate (before : Nat → List Answer) (wires : List Wire) (mask : Nat) :=
  wires.foldl (fun row w => row.set w.column (w.replacement (w.project mask))) (before mask)

/-- The intervention leaves every unrelated column intact for all fact masks,
    including masks outside the published examples. -/
theorem preserves_unrelated (before : Nat → List Answer) (wires : List Wire)
    (mask column : Nat) (untouched : ∀ w ∈ wires, w.column ≠ column) :
    (propagate before wires mask)[column]? = (before mask)[column]? := by
  unfold propagate
  generalize before mask = row
  induction wires generalizing row with
  | nil => rfl
  | cons head tail ih =>
    rw [List.foldl_cons, ih (fun w hw => untouched w (List.mem_cons_of_mem _ hw))]
    exact List.getElem?_set_ne (untouched head (by simp))

def changedColumns (before after : List Answer) :=
  (List.range before.length).filter fun j => before[j]? != after[j]?

def verified (width : Nat) (before : Nat → List Answer) (wires : List Wire)
    (rows : List (List Answer)) (changes : List (List Nat)) (flips : List Nat) : Bool :=
  let masks := List.range (2 ^ width)
  let after := propagate before wires
  rows == masks.map after &&
    changes == masks.map (fun i => changedColumns (before i) (after i)) &&
    flips == masks.filter (fun i => compareAnswers (before i) != compareAnswers (after i)) &&
    masks.all fun i => wires.all fun w => w.column < (before i).length

end DependencyGraph

namespace DependencyGraph.private_intent
open CrossBook
-- Can private intent suffice?
-- האם די בכוונה שבלב?
-- Keep each book’s own requirements for expressing intent.
-- נשמור על דרישת הביטוי המיוחדת לכל חלק.
-- Extend the fast’s acceptance of silent intent to all four acts.
-- נרחיב את קבלת התענית בלב לשלושת המעשים הנוספים.
-- Test a deliberately broad analogy. Recognize the person’s private decision in each act, even without words or outside evidence. OC concerns a fast at Mincha. No authority is credited with extending that rule to the other books.
-- נבדוק השוואה רחבה במכוון. נכיר בהחלטה שבלב בכל מעשה, גם בלי דיבור ובלי ראיה חיצונית. אורח חיים עוסק בקבלת תענית במנחה. אין אנו מייחסים לאחד הפוסקים את הרחבת הכלל לשאר החלקים.
-- hypothesis · oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
theorem impact_words_and_intent : verified 2 CrossBook.words_and_intent.evaluate
    [⟨1, fun m => m % 2, fun i => ([.yes, .yes] : List Answer)[i]?.getD .unknown⟩, ⟨2, fun m => m % 2, fun i => ([.yes, .yes] : List Answer)[i]?.getD .unknown⟩, ⟨3, fun m => if m.testBit 0 then 2 else m / 2, fun i => ([.yes, .yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .yes, .yes, .yes], [.yes, .yes, .yes, .yes], [.yes, .yes, .yes, .yes], [.yes, .yes, .yes, .yes]]
    [[1, 2, 3], [], [1, 2], []] [0, 2] = true := by decide
theorem impact_silent_commitment : verified 1 CrossBook.silent_commitment.evaluate
    [⟨1, id, fun i => ([.yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .yes], [.yes, .yes]]
    [[1], []] [0] = true := by decide
theorem impact_spoken_reservation : verified 1 CrossBook.spoken_reservation.evaluate
    [⟨1, id, fun i => ([.yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .yes], [.yes, .yes]]
    [[1], []] [0] = true := by decide
theorem impact_proof_of_intent : verified 1 CrossBook.proof_of_intent.evaluate
    [⟨0, id, fun i => ([.yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .no], [.yes, .no]]
    [[0], []] [0] = true := by decide
end DependencyGraph.private_intent

namespace DependencyGraph.tziduk_hadin
open CrossBook
-- Tziduk HaDin on festival days
-- צידוק הדין בימי מועד
-- Follow the main text on reciting Tziduk HaDin.
-- נלך לפי גוף הסעיף בדין אמירת צידוק הדין.
-- Apply the custom Rema reports to omit it on days without Tachanun.
-- נחיל את המנהג שהרמ״א מביא שלא לאומרו בימים שאין אומרים בהם תחנון.
-- Three passages in Orach Chayim refer to YD 401:6. Rema’s reported custom changes the recitation in those three settings. The main text already excludes the first festival day in the circumstances it gives.
-- שלושה סעיפים באורח חיים מפנים ליו״ד תא, ו. המנהג שמביא הרמ״א משנה את התוצאה בשלושתם. ביום טוב ראשון גוף הסעיף כבר שולל את האמירה בנסיבות המתוארות בו.
-- reported · yd-401-6 · וכן המנהג פשוט במדינות אלו שלא לומר צדוק הדין בכל הימים שאין אומרים בהם תחנון
-- oc-420-2 · אומרים צדוק הדין וקדיש: הגה ואין נוהגין כן
-- oc-526-12 · דין צדוק הדין ביום טוב עיין בי"ד סימן ת"א סעיף ו'
-- oc-547-12 · דין צידוק הדין במועד עיין בי"ד סי' ת"א סעיף ו'
-- yd-401-6 · אומרים על המת צדוק הדין וקדיש כדרכן וכן ביום טוב שני אבל ביום טוב ראשון כיון שאין מתעסקים במת אין אומרים אותו
theorem impact_tziduk_hadin : verified 0 (fun _ => [.yes, .yes, .yes, .no])
    [⟨0, fun _ => 0, fun i => ([.no] : List Answer)[i]?.getD .unknown⟩, ⟨1, fun _ => 0, fun i => ([.no] : List Answer)[i]?.getD .unknown⟩, ⟨2, fun _ => 0, fun i => ([.no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no, .no, .no]]
    [[0, 1, 2]] [0] = true := by decide
end DependencyGraph.tziduk_hadin

namespace DependencyGraph.personal_distress
open CrossBook
-- Whose distress counts?
-- צערו של מי קובע?
-- The cause must ordinarily trouble people.
-- דרוש דבר שדרך בני אדם להצטער בו.
-- Known personal sensitivity also suffices.
-- די גם ברגישות אישית מוכרת.
-- Try extending the sensitivity test for a mourner to the sukkah. This would exempt a known sensitive sleeper even when others sleep comfortably, going beyond our strict reading of Rema.
-- ננסה להחיל את מבחן האסטניס באבלות גם בסוכה. כך ייפטר אדם הידוע כאסטניס גם כשאחרים ישנים בנוחות, מעבר לקריאה המצמצמת שלנו ברמ״א.
-- hypothesis · yd-381-3 · אלא דוקא שהוא ידוע שהוא אסטניס ומתנהג בנקיות ואם לא ירחץ יצטער הרבה ויבא לידי מיחוש
theorem impact_personal_distress : verified 2 CrossBook.personal_distress.evaluate
    [⟨0, id, fun i => ([.no, .yes, .yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .no], [.yes, .yes], [.yes, .yes]]
    [[], [], [0], []] [2] = true := by decide
end DependencyGraph.personal_distress

namespace DependencyGraph.habit_and_aversion
open CrossBook
-- How steady must a habit be?
-- עד כמה ההרגל צריך להיות קבוע?
-- Occasional lapses still count as habitual washing.
-- גם מי שמדלג לפעמים נחשב רגיל בנטילה.
-- Only an unbroken habit counts.
-- דרוש הרגל ללא יוצא מן הכלל.
-- Try applying the buyer’s absolute avoidance test to the diner. An occasional lapse would defeat the special washing requirement. OC itself says the diner is accustomed to washing.
-- ננסה להחיל על הסועד את מבחן ההימנעות המוחלטת של הקונה. דילוג מזדמן ישלול את החיוב המיוחד בנטילה. לשון אורח חיים היא ״רגיל ליטול״.
-- hypothesis · cm-233-1 · שהלוקח איסטניס שאינו אוכל כלל בשר איל שאינו מסורס
theorem impact_habit_and_aversion : verified 1 CrossBook.habit_and_aversion.evaluate
    [⟨0, id, fun i => ([.yes, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .yes], [.no, .no]]
    [[], [0]] [1] = true := by decide
end DependencyGraph.habit_and_aversion

namespace DependencyGraph.wedding_quorum
open CrossBook
-- Who counts for zimun?
-- מי מצטרף לזימון?
-- The main text counts the boy who understands whom they bless.
-- גוף הסעיף מצרף את הילד היודע למי מברכים.
-- Rema’s custom excludes the boy until thirteen.
-- לפי המנהג שמביא הרמ״א אין מצרפים את הילד עד גיל שלוש עשרה.
-- Rema records and endorses this custom. With nine adults and the boy alone, zimun with ten is lost. A tenth adult restores the quorum under either reading.
-- הרמ״א מביא מנהג זה ומורה שלא לשנותו. כשנמצאים רק תשעה גדולים והילד אין עוד זימון בעשרה. בהצטרף עשירי גדול יש מניין לפי שתי הקריאות.
-- reported · oc-199-10 · הגה וי"א דאין מצרפין אותו כלל עד שיהא בן שלש עשרה שנה דאז מחזקינן ליה כגדול שהביא שתי שערות (הרא"ש ומרדכי פרק שלשה שאכלו וטור) וכן נוהגין ואין לשנות
theorem impact_wedding_quorum : verified 2 CrossBook.wedding_quorum.evaluate
    [⟨0, id, fun i => ([.no, .no, .yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.no, .no], [.yes, .yes], [.yes, .yes]]
    [[], [0], [], []] [1] = true := by decide
end DependencyGraph.wedding_quorum

namespace DependencyGraph.washing_for_cleanliness
open CrossBook
-- Hot water for cleaning
-- חמין להסרת לכלוך
-- A mourner may wash off dirt in the usual way.
-- אבל רשאי להסיר לכלוך ברחיצה כדרכו.
-- Require cold water even to remove dirt in mourning.
-- נדרוש צונן באבלות גם להסרת לכלוך.
-- Suppose the restriction on hot water also governs dirty hands. The mourner would lose the exception. This deliberately narrows the ordinary washing allowed by the text.
-- נניח שהגבלת הרחיצה בחמין חלה גם על ידיים מלוכלכות. האבל יאבד את ההיתר. זו הצרה מכוונת של היתר הרחיצה כדרכו שבסעיף.
-- hypothesis · yd-381-1 · אבל פניו ידיו ורגליו בחמין אסור בצונן מותר ואם היה מלוכלך בטיט וצואה רוחץ כדרכו ואינו חושש
theorem impact_washing_for_cleanliness : verified 1 CrossBook.washing_for_cleanliness.evaluate
    [⟨1, id, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .no]]
    [[], [1]] [1] = true := by decide
end DependencyGraph.washing_for_cleanliness

namespace DependencyGraph.preventing_loss
open CrossBook
-- Who may prevent a loss?
-- מי רשאי למנוע הפסד?
-- The mourner must use the available helper.
-- על האבל להיעזר באדם האחר הזמין.
-- Let either worker prevent the loss.
-- נתיר לכל אחד מהם למנוע את ההפסד.
-- Try extending the festival model to mourning. The owner could save the crop personally even with help available. Rema’s reported leniency concerns lack of help.
-- ננסה להחיל את מודל המועד על אבלות. הבעלים יוכל להציל את היבול בעצמו גם כשיש מי שיעזור לו. ההקלה שמביא הרמ״א עוסקת בהיעדר עזרה.
-- hypothesis · yd-380-5 · הגה וי"א דאם לא יוכל לעשות ע"י אחרים והוא דבר האבד מותר לעשות האבל בעצמו
theorem impact_preventing_loss : verified 2 CrossBook.preventing_loss.evaluate
    [⟨1, id, fun i => ([.no, .yes, .no, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .yes], [.no, .no], [.yes, .yes]]
    [[], [1], [], []] [1] = true := by decide
end DependencyGraph.preventing_loss

namespace DependencyGraph.market_majority
open CrossBook
-- Majority and found meat
-- רוב בבשר שנמצא
-- Apply the Torah rule for meat separated from its source.
-- החילו את דין התורה בבשר שפרש ממקורו.
-- Include the rabbinic prohibition on found meat.
-- החילו גם את איסור חכמים על בשר שנמצא.
-- YD first follows the majority of sellers, then records a prohibition even when all sellers are Jewish. Applying that second stage removes the favorable result without changing the sellers.
-- ביו״ד הולכים תחילה אחר רוב המוכרים ואחר כך מובא איסור חכמים גם כשכל המוכרים ישראל. החלת השלב השני מבטלת את ההיתר בלי לשנות את הרכב המוכרים.
-- reported · yd-63-1 · וכבר אסרו חכמים כל הבשר הנמצא בין בשוק בין ביד עובד כוכבים אע"פ שכל המוכרים וכל השוחטים ישראל
theorem impact_market_majority : verified 1 CrossBook.market_majority.evaluate
    [⟨0, id, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.no, .no]]
    [[], [0]] [1] = true := by decide
end DependencyGraph.market_majority

namespace DependencyGraph.retracting_status
open CrossBook
-- Immediate retraction
-- חזרה בתוך כדי דיבור
-- Accept a prompt correction or a credible explanation.
-- קבלו חזרה מיידית או אמתלה שיש בה ממש.
-- Require an explanation even for an immediate correction in YD.
-- דרשו ביו״ד אמתלה גם בחזרה מיידית.
-- The timing qualification in YD supports accepting a prompt correction. We test what happens if we set it aside and require a credible explanation at any time.
-- סייג הזמן שביו״ד תומך בקבלת חזרה מיידית. בניסוי נשמיט את הסייג ונדרוש אמתלה שיש בה ממש בכל עת.
-- hypothesis · yd-185-3 · אינה נאמנת (אם הוא לאחר כדי דבור) (ב"י בשם רבינו ירוחם) ואם נתנה אמתלא לדבריה
theorem impact_retracting_status : verified 2 CrossBook.retracting_status.evaluate
    [⟨0, id, fun i => ([.no, .no, .yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.no, .yes], [.yes, .yes], [.yes, .yes]]
    [[], [0], [], []] [1] = true := by decide
end DependencyGraph.retracting_status

namespace DependencyGraph.prior_status
open CrossBook
-- The force of current possession
-- כוח ההחזקה הנוכחית
-- Give proven prior possession priority over brief occupation.
-- העדיפו חזקה קודמת מוכחת על החזקה קצרה.
-- Let the current occupant prevail even after brief possession.
-- העדיפו את המחזיק הנוכחי גם לאחר זמן קצר.
-- CM requires qualifying possession and a claim to resist proof of earlier possession. We test waiving the duration requirement while keeping Shimon’s purchase claim fixed.
-- בחו״מ דרושות חזקה כראוי וטענה כדי לגבור על הראיה לחזקה הקודמת. בניסוי נוותר על דרישת הזמן ונשאיר את טענת הקנייה של שמעון בעינה.
-- hypothesis · cm-140-1 · אא"כ החזיק בו שמעון כראוי ובטענה אז אין מוציאין אותו מידו
theorem impact_prior_status : verified 1 CrossBook.prior_status.evaluate
    [⟨1, id, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .no]]
    [[], [1]] [1] = true := by decide
end DependencyGraph.prior_status

namespace DependencyGraph.visible_loan
open CrossBook
-- Ownership of visible funds
-- בעלות על מעות גלויות
-- Presume the money belongs to the husband even if visible.
-- העמידו את המעות בחזקת הבעל גם כשהן גלויות.
-- Apply the reported exception for visible funds in CM.
-- החילו בחו״מ את חריג המעות הגלויות המובא באה״ע.
-- CM points to dissent in EH. Applying the view Rema reports there in the name of Tur allows recovery after divorce only for visible funds, assuming she did not manage his assets.
-- חו״מ מפנה לחולקים באה״ע. לפי הדעה שמביא שם הרמ״א בשם הטור, כשהאישה לא ניהלה את נכסי בעלה היא גובה לאחר הגירושין רק אם המעות היו גלויות.
-- reported · eh-86-2 · אבל לא היו המעות טמונים ולוה ממנה צריך לשלם לה אפילו לאחר שגירשה (טור)
theorem impact_visible_loan : verified 1 CrossBook.visible_loan.evaluate
    [⟨0, id, fun i => ([.no, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .yes]]
    [[], [0]] [1] = true := by decide
end DependencyGraph.visible_loan

namespace DependencyGraph.proof_of_intent
open CrossBook
-- Compelling evidence in a sale
-- אומדנא דמוכח במכר
-- Compelling evidence can establish the seller’s unstated purpose.
-- אומדנא דמוכח יכולה להוכיח את מטרת המוכר גם כששתק.
-- Require the seller to state the purpose at the sale.
-- נדרוש מהמוכר לפרש את מטרתו בשעת המכר.
-- Set aside Rema’s exception as a test. Even compelling evidence alone then leaves the sale in force. This does not assume that the main text rejects Rema’s distinction.
-- לצורך הניסוי נשמיט את החריג של הרמ״א. גם באומדנא דמוכח לבדה המכר יעמוד בתוקפו. אין בכך הנחה שגוף הסעיף חולק על הבחנת הרמ״א.
-- hypothesis · cm-207-4 · כיון דבשעת המכירה לא אמר אינו חוזר: הגה מיהו אי איכא אומדנא דמוכח נתבטל המקח
theorem impact_words_and_intent : verified 2 CrossBook.words_and_intent.evaluate
    [⟨3, fun m => if m.testBit 0 then 2 else m / 2, fun i => ([.no, .no, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .no, .no, .no], [.yes, .yes, .yes, .yes], [.yes, .no, .no, .no], [.yes, .yes, .yes, .yes]]
    [[], [], [3], []] [] = true := by decide
theorem impact_proof_of_intent : verified 1 CrossBook.proof_of_intent.evaluate
    [⟨0, id, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.no, .no]]
    [[], [0]] [1] = true := by decide
end DependencyGraph.proof_of_intent

namespace DependencyGraph.whose_condition
open CrossBook
-- A buyer’s condition
-- תנאי של הקונה
-- Either party can set a binding condition at the outset.
-- כל אחד מהצדדים יכול להתנות תנאי מחייב מראש.
-- Give binding force only to a condition set by the seller.
-- נייחס תוקף רק לתנאי שהתנה המוכר.
-- CM expressly includes the buyer. If we ignore the buyer’s condition, the otherwise complete acquisition stands even when that condition fails.
-- חושן משפט כולל בפירוש את הקונה. אם נתעלם מתנאי הקונה, הקניין השלם מכל בחינה אחרת יחול גם כשהתנאי לא התקיים.
-- hypothesis · cm-207-1 · והתנה תנאים שאפשר לקיימם בין שהתנה המקנה בין שהתנה הקונה
theorem impact_whose_condition : verified 2 CrossBook.whose_condition.evaluate
    [⟨1, id, fun i => ([.no, .yes, .yes, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .yes], [.no, .yes], [.yes, .yes]]
    [[], [], [1], []] [2] = true := by decide
end DependencyGraph.whose_condition

namespace DependencyGraph.spoken_reservation
open CrossBook
-- Silence after hearing her acceptance
-- שתיקה לאחר ששמע את הסכמתה
-- Her express acceptance suffices if he hears and remains silent.
-- די בהסכמתה המפורשת אם שמע ושתק.
-- Require him to agree aloud to waive the condition.
-- נדרוש שגם הוא יסכים בפיו לוותר על התנאי.
-- Rema, citing Tur, accepts his silence here. Under the stricter hypothetical rule, he never gives the required reply, so even her spoken acceptance cannot overcome the failed condition.
-- הרמ״א בשם הטור מסתפק כאן בשתיקתו. לפי ההנחה המחמירה שבניסוי הוא אינו משיב כנדרש, ולכן גם אמירתה המפורשת אינה מועילה כשהתנאי לא התקיים.
-- hypothesis · eh-38-24 · הגה אא"כ אמרה כן בפירוש בשעת הקדושין ושמע הבעל ושתק (טור)
theorem impact_words_and_intent : verified 2 CrossBook.words_and_intent.evaluate
    [⟨2, fun m => m % 2, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.yes, .no, .no, .no], [.yes, .yes, .no, .yes], [.yes, .no, .no, .yes], [.yes, .yes, .no, .yes]]
    [[], [2], [], [2]] [1, 3] = true := by decide
theorem impact_spoken_reservation : verified 1 CrossBook.spoken_reservation.evaluate
    [⟨1, id, fun i => ([.no, .no] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .no]]
    [[], [1]] [1] = true := by decide
end DependencyGraph.spoken_reservation

namespace DependencyGraph.silent_commitment
open CrossBook
-- Accepting a fast at Mincha
-- קבלת תענית במנחה
-- A firm decision at Mincha suffices for tomorrow’s private fast.
-- די בגמירות דעת במנחה לקבלת תענית יחיד למחר.
-- Require spoken acceptance even at Mincha.
-- נדרוש קבלה בפה גם בשעת מנחה.
-- OC expressly recognizes a decision made in the heart at Mincha. Extending the speech requirement of YD 210:1 to this fast would exclude only the silent acceptance.
-- אורח חיים מכיר במפורש בקבלה בלב בשעת מנחה. החלת דרישת הביטוי בשפתיים שביו״ד רי, א גם על תענית זו תשלול רק את הקבלה שבלב.
-- hypothesis · oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
theorem impact_words_and_intent : verified 2 CrossBook.words_and_intent.evaluate
    [⟨0, fun m => m % 2, fun i => ([.no, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no, .no, .no], [.yes, .yes, .yes, .yes], [.no, .no, .no, .yes], [.yes, .yes, .yes, .yes]]
    [[0], [], [0], []] [0] = true := by decide
theorem impact_silent_commitment : verified 1 CrossBook.silent_commitment.evaluate
    [⟨0, id, fun i => ([.no, .yes] : List Answer)[i]?.getD .unknown⟩]
    [[.no, .no], [.yes, .yes]]
    [[0], []] [0] = true := by decide
end DependencyGraph.silent_commitment
