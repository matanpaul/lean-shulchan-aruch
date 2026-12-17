"""Bilingual editorial companions to the separate OC external study records."""
import csv
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TABLES = ROOT / "rules/external/oc"
SOURCE = ROOT / "results/consistency/oc/external/studies.jsonl"

# Matched by address. Statements follow the source view order, then parallels.
# Each flag follows the first occurrence of its predicate in the view formulas.
EDITORIAL = {
    "4.12": (
        "Three changes of water", "שלוש החלפות מים",
        "Does rinsing the hands in three changes of water remove spiritual impurity?",
        "The passage accepts rinsing for prayer and the Shema. Removing spiritual impurity is a separate question.",
        "Hands dipped into a vessel|Three dips in a flowing river", "10", "01",
        [
            "The Taz leaves open whether fresh water each time suffices or pouring from a vessel is necessary. The rule for prayer cannot settle this.",
            "Kaf HaChayim recommends repeating the wash by pouring three times from a vessel as a precaution. The first wash may still have worked.",
            "Peri Megadim questions whether even a flowing river can replace pouring from a vessel for this purpose.",
            "Mishnah Berurah cites Artzot HaChayim and Levushei Serad accepting immersion in a river. The ruling concerns flowing water specifically.",
        ], [
            "Three pourings remove spiritual impurity. This passage leaves their equivalence to three rinses unresolved.",
            "When water is unavailable, cleaning helps for prayer alone. This explains the distinction between the two purposes.",
            "Rinsing in a vessel before eating is disputed, with some latitude in urgent circumstances. Morning impurity is a separate matter.",
        ]),
    "4.13": [
        "The ordinary morning wash and blessing are described without addressing a sleepless night.",
        "Daytime sleep reverses the situation. There is sleep without night, and an explicit doubt there too.",
        "The Rema discusses morning blessings when the relevant event did not happen to the speaker. The Taz draws an analogy to washing.",
    ],
    "4.14": (
        "Before first light", "לפני עלות השחר",
        "If someone washed before dawn, must they wash again at daybreak?",
        "The doubt concerns the return of spiritual impurity. The Rema advises washing again without a blessing.",
        "Went back to sleep before dawn", "0", "1",
        [
            "Mishnah Berurah requires washing again after returning to sleep because of spiritual impurity. That reason alone calls for no blessing. The case of staying awake remains open.",
            "Magen Avraham rules out a second sanctification of the hands for prayer even after more sleep. Spiritual impurity is a separate question.",
            "Kaf HaChayim reads the Rema as directing three pourings without a blessing. This case assumes the person stayed awake.",
            "The Taz calls for washing in daylight in case impurity persisted until then. Its return after the first wash is uncertain.",
        ], [
            "The preceding gloss also advises washing without a blessing. There the person stayed awake all night and had yet to wash.",
            "Losing track of hand cleanliness gives an independent reason to wash for prayer. Daylight alone remains a separate issue.",
        ]),
    "4.15": (
        "A midday nap", "שנת צהריים",
        "Does a daytime nap call for three pourings of water over the hands?",
        "This edition includes a parenthetical direction to wash without a blessing. It leaves the effect of sleep duration open.",
        "Slept for at least sixty breaths", "1", "0",
        [
            "Mishnah Berurah excludes a nap shorter than sixty breaths from the concern about spiritual impurity. This applies only to the three pourings prompted by sleep.",
            "Kaf HaChayim exempts a shorter nap. The text uses breaths, leaving the number of minutes unspecified.",
            "Kaf HaChayim gives guidance to pour three times without a blessing alongside a view that impurity does not rest by day. The precaution leaves the cause unresolved.",
            "The Taz asks whether night or sleep is the cause. Other commentators supply the threshold used in this model.",
        ], [
            "The next passage mentions sixty breaths as a duration of sleep. Commentators apply that measure to washing.",
            "The midday nap passage mentions a horse’s sleep and the blessing Elohai Neshamah. It gives no express rule for three pourings.",
        ]),
    "9.4": (
        "Threads of two kinds", "חוטים משני מינים",
        "On a garment of another fabric, may tzitzit combine matching threads with wool or linen?",
        "Each material might suffice on its own. Their combination raises a further question.",
        "Some threads are wool|Some threads are linen|Two matching threads and two wool threads", "100", "101",
        [
            "Magen Avraham asks why doubt arises if the obligation for other fabrics is rabbinic. He leaves the issue for further study.",
            "Arukh HaShulchan explains that accepting each material separately leaves their combination uncertain, even for a rabbinic obligation.",
            "Mishnah Berurah cites Artzot HaChayim accepting two matching and two wool threads. Linen and other proportions fall outside this report.",
            "Chokhmat Shlomo requires one material when discussing another mixture. The project applies his general wording to two matching and two wool threads.",
            "Kaf HaChayim reports that even in pressing circumstances one should avoid wearing it because of doubt. Definite invalidity remains unproven.",
        ], [
            "The text and gloss differ on the source of the duty for other garments. That dispute alone leaves mixed threads unresolved.",
            "Sheep’s wool or linen can serve other fabrics subject to exceptions and custom. Combining different materials within one fringe remains a separate question.",
            "The permission for matching threads concerns the material itself. It leaves partial use of that material open.",
        ]),
    "15.5": (
        "Mending the corner", "תיקון הכנף",
        "Are tzitzit valid when the fabric tore, was sewn up and only then received its fringes?",
        "This question covers situations outside the explicit rulings of validity. The risk of confusing a sewing thread with the fringe is separate.",
        "A shred still joins the fabric|Tear from the hole down to the edge|Fabric intact on both sides|Wool garment|Sewn with another material|No three-by-three patch available", "010000", "011111",
        [
            "Magen Avraham understands the doubt as concerning a complete tear and compares Rav Amram with Rashi. Defining the case leaves validity undecided.",
            "The Taz accepts a tear from hole to edge with both sides intact because sewing reunites the fabric before the tzitzit are attached.",
            "Mishnah Berurah prefers a patch first. If that is impossible he permits relying on the Taz. This example limits that reading to wool sewn with another material.",
        ], [
            "The preceding passage compares ways of rejoining fabric and the order of attaching tzitzit. A tear down to the edge has its own difficulties.",
            "A defect that develops after attachment can preserve validity. Here the repair comes before attachment.",
            "Material and stitch position affect the risk of using the sewing thread as tzitzit. Rejoining the corner is a separate issue.",
        ]),
    "83.3": (
        "The second house", "הבית השני",
        "Does saying “and this house” designate a second building as a privy too?",
        "The designation remains in doubt. One should initially avoid reciting the Shema inside, though a recitation already made counts.",
        "Said “and this house” without “also”", "1", "1",
        [
            "Magen Avraham suggests the person may have intended the second house for ordinary use. The incomplete phrase leaves that uncertain.",
            "The Vilna Gaon identifies an unresolved question. Adding the word “also” changes the result.",
            "Mishnah Berurah suggests the speaker may have stopped before naming a different use. The rules before and after reciting the Shema leave the intended use uncertain.",
        ], [
            "A clearly designated yet unused privy has different rules for reciting the Shema facing it and inside it. This explains why the incomplete phrase matters.",
        ]),
    "151.12": (
        "Above the synagogue", "מעל בית הכנסת",
        "May the upper floor of a synagogue be put to ordinary uses?",
        "Regular degrading use is addressed separately. The Rema distinguishes a purpose-built synagogue from a building designated later.",
        "A separate upstairs room|Clean, respectful use|Directly above the ark|Designed as a dwelling from the start", "1100", "1110",
        [
            "Mishnah Berurah cites grounds for leniency from Pe’er HaDor in an upstairs room away from the ark. Open use of the roof is a different case.",
            "Mishnah Berurah urges caution directly above the ark. The language expresses a precaution.",
            "The Taz permits living in a dwelling originally built above the synagogue because it was never sanctified. This example is away from the ark.",
            "Kaf HaChayim explains the doubt through the upper rooms of the Temple. The analogy leaves ordinary uses unresolved.",
        ], [
            "The Rema considers praying below a clean home in pressing circumstances. The question there concerns prayer downstairs.",
            "Occasional prayer sites differ from permanent synagogues. An upper floor over a purpose-built synagogue needs its own analysis.",
        ]),
    "159.15": (
        "Rainwater in motion", "מי גשמים זוחלים",
        "Can hands be immersed in forty se’ah of flowing rainwater?",
        "Two encoded clauses express the same doubt. One records forty se’ah numerically, the other in words.",
        "Rainwater is flowing|Follow the stricter view in the preceding passage|Hands already immersed", "100", "111",
        [
            "The Vilna Gaon rejects the analogy to collected water and rules against this immersion even at the stated quantity.",
            "Magen Avraham derives invalidity under the stricter view of the preceding passage. He is tracing the implications of that view.",
            "Magen Avraham leaves flowing rainwater uncertain under the more lenient approach to collected water.",
            "Mishnah Berurah directs a further wash without a blessing after immersion. That precaution alone leaves validity unsettled. He reports the Vilna Gaon’s ruling separately.",
        ], [
            "The dispute over the required volume of collected water leaves the effect of flow unsettled. Magen Avraham distinguishes those positions here.",
            "Doubt about hand purity can justify another wash when water is available. Doubt about facts differs from a dispute over flowing water.",
        ]),
    "185.5": (
        "After the meal", "אחרי הסעודה",
        "Must someone repeat Grace after Meals if a problem came to light afterward?",
        "The passage distinguishes facing excrement and intoxication. Urine has its own rule. These are questions about a blessing already recited.",
        "Faced excrement during the blessing|Was intoxicated|Had reason to check but failed to do so|Found it later within four cubits|Food not yet digested|Extreme intoxication like Lot’s|Now sober|Unable to speak before a king", "10000000", "10111000",
        [
            "Mishnah Berurah cites the Bach through Eliyah Rabbah and reports a duty to repeat after neglecting a necessary check. This example is before digestion, without intoxication.",
            "Kaf HaChayim distinguishes Grace after Meals from the Shema and prayer, and sees no need to repeat. Reciting in a dirty place initially is a different matter.",
            "Mishnah Berurah takes Lot’s extreme intoxication outside the original doubt and requires repetition in that case. Lesser speech difficulty is a different issue.",
            "For intermediate intoxication, Eliyah Rabbah distinguishes other blessings from Grace after Meals and leaves this case open.",
        ], [
            "For the Shema, a place that called for inspection differs from one with no grounds for suspicion. Extending the repetition rule to Grace after Meals is disputed.",
            "The preceding passage permits Grace after Meals despite impaired speech. Commentators consider the degree of intoxication and its effects afterward.",
            "The test of speaking before a king concerns prayer. The Rema distinguishes the Shema and other blessings, so an automatic transfer would go too far.",
            "Grace after Meals has a time limit tied to digestion. The question of repetition is examined within that window.",
        ]),
    "263.8": (
        "One table, two lamps", "שולחן אחד ושתי מנורות",
        "When households share a meal, may each say a separate blessing over its own lamp?",
        "The text presents permission and hesitation, then recommends one blessing out of doubt. The Rema reports another custom. Sharing a lamp introduces a distinct question.",
        "Each household has its own lamp|Lighting at the same time|The first person has already blessed|The second flame adds light|Established custom of separate blessings|Two households rather than three|One shared lamp with several branches", "1011010", "0011011",
        [
            "Arukh HaShulchan reads simultaneous lighting as a case where each can bless. This is his account of the agreement among the views.",
            "Arukh HaShulchan favors separate blessings even in succession because of the benefit of additional light.",
            "Mishnah Berurah reads the Rema’s custom in light of the first view and explains the objection. The custom gives no universal obligation.",
            "Kaf HaChayim presents a single blessing even for two lamps and acknowledges local custom. The precaution here assumes no established separate practice.",
            "For a single shared lamp, Arukh HaShulchan follows the Shelah against separate blessings. This goes beyond the original case of distinct lamps.",
            "Eliyah Rabbah defends his grandfather’s permission for separate blessings even on a shared lamp, because the second flame adds light.",
        ], [
            "Lighting in a private room differs from lighting at one table. Mishnah Berurah 263:38 points directly to this distinction.",
            "Candles that go out before nightfall illustrate the need to benefit from their light. The effect of extra light on separate blessings remains open.",
        ]),
    "303.18": (
        "The signet ring", "טבעת חותם",
        "Does a change in custom allow a woman to wear a signet ring outdoors on Shabbat?",
        "The text suggests a possibility dependent on an earlier view. Silence in the face of a practice does not establish permission.",
        "Walking in a karmelit without an eruv", "1", "1",
        [
            "Mishnah Berurah makes leniency depend on a view permitting jewelry. Biur Halacha distinguishes permission from refraining from protest.",
            "Kaf HaChayim takes the restrictive position. A change of custom alone leaves the concern that she might take the ring off to show a friend.",
            "Kaf HaChayim reports the Levush’s account of a lenient position that treats men and women, and rings with and without a seal, alike.",
        ], [
            "The basic rule for women distinguishes signet rings from plain rings. It predates the argument about changes in custom.",
            "The rule for men refers here directly. The comparison leaves open the concern about a woman carrying the ring.",
        ]),
    "308.51": (
        "The measure of an hour", "מידת השעה",
        "May a timepiece be moved on Shabbat?",
        "The text leaves the question open. A gloss records a restrictive custom. Moving, measuring and carrying outdoors are different questions.",
        "Hourglass or sundial|Needed for a permitted use or for its place|Working pocket watch|Large wall clock", "1000", "1100",
        [
            "Mishnah Berurah classifies the timepiece as a utensil. He permits moving it for a permitted use or to use its place.",
            "Eliyah Rabbah expressly permits movement for a permitted use or the space it occupies, citing section 3.",
            "Kaf HaChayim records Eliyah Rabbah’s exception to the restrictive custom for measuring devices.",
            "Mishnah Berurah permits moving the small pocket watch of his day. Adjusting it and carrying it outdoors are separate acts.",
            "Mishnah Berurah forbids moving a large wall clock and distinguishes the pocket watch. A freestanding clock has a separate discussion.",
            "Magen Avraham describes a tool primarily used for forbidden work. Timing a study session does not automatically make measuring a mitzvah.",
        ], [
            "A utensil used for forbidden work can be moved for a permitted use or for its place, though moving it merely to protect it is restricted. Classifying clocks takes interpretation.",
            "Measuring for a mitzvah is permitted. Whether this includes timing study remains a question.",
            "Preparing a chiming clock before Shabbat is distinct from moving it during Shabbat.",
        ]),
    "339.4": (
        "The delayed wedding", "חופה שהתאחרה",
        "Does a leniency for betrothal on Shabbat extend to the wedding canopy when the groom has no wife or children?",
        "This doubt appears in the Rema’s gloss. It distinguishes ordinary circumstances from reliance on a lenient view under pressure.",
        "Pressing circumstances|Twilight|Has yet to fulfill the duty of procreation|Substantial loss|Embarrassment for the couple|A wedding was unexpectedly delayed", "000000", "101111",
        [
            "Mishnah Berurah applies the ordinary Shabbat restriction to the canopy itself even after an earlier betrothal. Having no wife or children alone does not settle the case.",
            "Kaf HaChayim explains the restriction and confines the lenient position to urgent circumstances.",
            "The reported Chayei Adam position requires an unfulfilled duty of procreation, substantial loss and embarrassment. The case assumes a wedding delayed into Friday night, with no planned delay.",
            "Mishnah Berurah allows latitude during twilight for an unexpectedly delayed wedding because a rabbinic restriction can yield for a mitzvah. This allowance ends at definite nightfall.",
            "Magen Avraham reviews the dispute and cautions against delay. The warning leaves the exceptional case open.",
        ], [
            "The festival restrictions on betrothal and marriage refer back here without laying out exceptions for an urgent wedding.",
            "At twilight a rabbinic restriction may yield for a mitzvah or urgent need. The commentators apply this to a delayed wedding.",
        ]),
    "404.1": (
        "Above ten handbreadths", "למעלה מעשרה טפחים",
        "Does the Shabbat travel limit apply more than ten handbreadths above the ground?",
        "The underlying question and practical leniency for rabbinic doubt are distinct. The Rema discusses land, water and different distances.",
        "Walkable surface at least four by four handbreadths|On land beyond 2,000 cubits but within twelve mil|At sea or on a river above ten handbreadths", "010", "001",
        [
            "Mishnah Berurah includes even a long surface narrower than four handbreadths in the doubt. Practical leniency leaves the underlying rule undecided.",
            "Kaf HaChayim treats a walkable four-by-four pillar as ground. This is a boundary of the question about narrow pillars.",
            "Eliyah Rabbah favors leniency in rabbinic doubt even on land and challenges the stricter Levush. The underlying question at height stays open.",
            "Kaf HaChayim reports leniency on land within the rabbinic range. Beyond twelve mil the discussion changes.",
            "Magen Avraham treats the limit on water as rabbinic even beyond twelve mil. Other restrictions on a ship remain separate.",
            "Mishnah Berurah traces the leniency over water to the biblical camp on land. Where to start measuring on reaching port is a separate question.",
        ], [
            "This passage defines a person’s ordinary limit of 2,000 cubits. It leaves travel at height unresolved.",
            "The rules of river travel explicitly consider depths below ten handbreadths. Land travel requires separate analysis.",
        ]),
    "562.8": (
        "Days apart", "תעניות לסירוגין",
        "Can a single undertaking at Mincha cover several nonconsecutive fasts?",
        "The text records a doubt. The Rema reports the custom of accepting them together and cites support. The original question remains distinct.",
        "Monday, Thursday and Monday fasts", "0", "1",
        [
            "Eliyah Rabbah understands the custom in the gloss to cover other fasts as well as the Monday, Thursday and Monday sequence.",
            "Kaf HaChayim cites Eliyah Rabbah’s extension to other fasts. This is the same tradition, with a further distinction between validity and preferred practice.",
            "Kaf HaChayim recommends that individuals accept each fast at the previous afternoon’s prayer to accommodate all views, while preserving the custom.",
            "Mishnah Berurah describes answering amen after Passover and Sukkot without repeating the acceptance at Mincha. This differs from an explicit undertaking at afternoon prayer.",
        ], [
            "One undertaking covers consecutive daytime fasts even when one eats each night. Here full days of eating intervene.",
            "An intention formed outside Mincha is considered separately. Answering amen also differs from an explicit undertaking during Mincha.",
        ]),
    "632.4": (
        "A gap in the roof", "אוויר בין הרצועות",
        "Do two strips of invalid sukkah roofing combine across a gap narrower than three handbreadths?",
        "Each strip spans two handbreadths. Combining them, invalidating the whole sukkah and saying a blessing are distinct issues.",
        "Roof can be repaired|Another sukkah is available", "10", "00",
        [
            "Eliyah Rabbah and Kaf HaChayim cite Rabbeinu Yerucham treating the gap as absent and joining the strips into four handbreadths. The whole sukkah’s status still depends on dimensions and placement.",
            "Mishnah Berurah leaves combination unresolved and offers guidance under uncertainty. His approach to the blessing does not prove invalidity.",
            "Mishnah Berurah advises repairing the roofing if possible to remove the doubt.",
            "If repair is impossible and no other sukkah is available, Mishnah Berurah advises sitting without a blessing because of the doubt.",
            "Kaf HaChayim reports the same advice from Bikkurei Yaakov and Mishnah Berurah when neither repair nor another sukkah is possible.",
        ], [
            "The passage sets the measure for an air gap and asks whether a valid area with walls remains. Combining strips alone cannot decide every case.",
            "The preceding question concerns counting air toward the measure of invalid roofing. Here air may join two invalid strips to one another.",
        ]),
}


def table(name):
    with (TABLES / f"{name}.tsv").open(encoding="utf-8") as f:
        return list(csv.DictReader(f, delimiter="\t"))


def export():
    records = [json.loads(line) for line in SOURCE.read_text(encoding="utf-8").splitlines()]
    # Prevent a reordered or revised source from silently assigning an English
    # explanation to the wrong authority. Review the paired texts before updating.
    aligned = [[r["siman"], r["seif"], r["question"], r["context"], r["parallels"], r["views"]]
               for r in records]
    signature = hashlib.sha256(json.dumps(aligned, sort_keys=True).encode()).hexdigest()
    if signature != "1a35955625e4f7c01d8b0d9c43b5011a30d4105a884a35e17018681adfd68d6f":
        raise ValueError("Review external study translations against revised OC records")
    urls = {r["reference"]: r["url"] for r in table("sources")}
    authors = {r["id"]: r["name"] for r in table("authorities")}
    result = []
    for r in records:
        s, k = r["siman"], r["seif"]
        addr = f"{s}.{k}"
        editorial = EDITORIAL[addr]
        parallels = editorial if addr == "4.13" else editorial[-1]
        assert len(parallels) == len(r["parallels"]), addr
        c = dict(s=s, k=k, rows=r["trigger_rows"],
                 parallels=[dict(s=p["siman"], k=p["seif"], he=p["note"], en=text)
                            for p, text in zip(r["parallels"], parallels)])
        result.append(c)
        if addr == "4.13":
            continue  # Views for the pilot are provided by washStudy.
        title, hebrew, question, context, names, initial, example, notes, _ = editorial
        keys = list(dict.fromkeys(atom.lstrip("!") for v in r["views"]
                                  for term in v["terms"] if term
                                  for atom in re.split("[+~]", term))) or r["triggers"]
        assert len(keys) == len(names.split("|")) == len(initial) == len(example), addr
        assert len(r["views"]) == len(notes), addr
        fixed = {key: value for key, value in r["all"]["reachable"][0].items() if key not in keys}
        if addr == "159.15":
            fixed["נפח בסאה"] = 40
        if addr == "562.8":
            fixed["קיבל שלוש תעניות במנחה"] = True
            fixed["קיבל ארבע תעניות במנחה"] = False
        c.update(title=[title, hebrew], question=[question, r["question"]],
                 context=[context, r["context"]], keys=keys, english=names.split("|"),
                 triggers=r["triggers"], exclude=r["exclude"], fixed=fixed,
                 initial=initial, example=example, sourceRows=[a["row"] for a in r["source_rows"]],
                 views=[dict(v, en=text, name=authors[v["authority"]],
                             urls=[urls[ref] for ref in v["citations"]])
                        for v, text in zip(r["views"], notes)])
    assert len(result) == len(EDITORIAL)
    return result
