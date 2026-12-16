import ShulchanAruch.External.Studies

namespace ShulchanAruch.External
open ShulchanAruch.Consistency ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

set_option maxRecDepth 16384
set_option maxHeartbeats 6000000

example : studies.length = 17 := by decide

-- The source classification remains open even after all views have loaded.
example : ((ocProfile 4 13).tags.find? (·.row == 1)).map Tag.result =
    some "uncertain" := by decide
example : ((ocProfile 632 4).tags.find? (·.row == 1)).map Tag.result =
    some "uncertain" := by decide
example : (losses oc632_4 (ocProfile 632 4)
    (project oc632_4 (ocProfile 632 4) (annotations 632 4))).map Finding.issue =
    ["combine"] := by decide

-- Reported resolution and a precaution are different objects.
private def roof : Facts :=
  [("יש סכך פסול ב' טפחים", .yes), ("ועוד סכך פסול ב\"ט", .yes),
   ("ואויר פחות משלשה מפסיק ביניהם", .yes), ("אפשר לתקן את הסכך", .no),
   ("יש סוכה אחרת", .no)]

example : (lookupViews study632_4Region study632_4.views roof).map
    (fun v => (v.authority, v.conclusion)) = [("rabbeinu_yerucham", "yes")] := by decide
example : (lookupViews study632_4Region study632_4.views []).isEmpty = true := by decide

-- Both answers remain available on exactly the same input. No tie-breaking.
private def afterMeal : Facts :=
  [("בירך והיתה צואה כנגדו", .yes), ("שהי' שכור", .no),
   ("היה מקום לחשש ולא בדק", .yes), ("נמצאה אחר כך בתוך ארבע אמות", .yes),
   ("טרם נתעכל המזון", .yes)]
example : (lookupViews study185_5Region study185_5.views afterMeal).map
    (fun v => (v.authority, v.conclusion)) =
    [("bach", "required"), ("kaf", "exempt")] := by decide

-- A related disagreement about a shared lamp cannot answer the primary query.
private def shared : Facts :=
  [("בעלי בתים", .amount 2), ("אוכלים במקום אחד", .yes), ("מנורה נפרדת לכל אחד", .no),
   ("מנורה אחת מרובת קנים", .yes), ("מדליקים בבת אחת", .no),
   ("הראשון כבר בירך", .yes), ("הדלקת השני מוסיפה אור", .yes)]
example : (lookupViews study263_8Region study263_8.views shared).isEmpty = true := by decide
example : (lookupViews study083_3Region study083_3.views
    [("אמר על השני ובית זה ולא אמר וגם זה", .yes)]).isEmpty = true := by decide

end ShulchanAruch.External
