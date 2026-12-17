"""Bilingual study panels anchored to Yoreh De'ah's two comparison scans."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RULES = ROOT / 'rules/commentary/yd'
REPORTS = ROOT / 'results/consistency/yd'


def _id(x):
    suffix = 'gap' if x['kind'] == 'gap' else '-'.join(map(str, x['rows']))
    return f"yd-{x['siman']}-{x['seif']}-{suffix}"


def _load(name):
    rows = (REPORTS / (name + '.jsonl')).read_text(encoding='utf8').splitlines()
    return {_id(x): x for x in map(json.loads, rows)}


def _keys(*panels):
    return list(dict.fromkeys(k for panel in panels for tag in ('original', 'scoped')
                              for group in panel.get(tag, {}).get('witnesses', {}).values()
                              for assignment in group.values() for k in assignment))


def _table(directory, name):
    with (directory / (name + '.tsv')).open(encoding='utf8') as f:
        return list(csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE))


# Editorial summaries, keyed by case and authority. Hebrew notes, references,
# side predicates and examples are read from the project at build time.
NOTES = {
    ('yd-37-3-gap', 'pri_chadash_via_kaf'): 'Kaf HaChayim reports Pri Chadash disqualifying adjacent air-filled blisters alongside more lenient views. This tells us nothing about unidentified contents.',
    ('yd-37-3-gap', 'shakh'): 'Citing the Bach, the Shakh explains why proximity alone does not disqualify air-filled blisters. Absence of liquid does not establish air.',
    ('yd-37-3-gap', 'ahs'): 'Arukh HaShulchan distinguishes natural drainage from a connection found by another test. The model extends his concern about two sacs to thick fluid.',
    ('yd-37-3-gap', 'mateh_yosef'): 'Kaf HaChayim cites Mateh Yosef accepting a connection found by testing. Applying this to thick fluid is an inference. Kaf HaChayim limits reliance to great loss or need.',
    ('yd-37-3-gap', 'pm'): 'Peri Megadim declines to rely on a connection without natural drainage. The model extends that reasoning to thick fluid.',
    ('yd-98-2-gap', 'shakh'): 'The Shakh discusses the different ingredient where a same-kind majority is already known. Here the model infers a prohibition only under Torah law with uncertainty about sixtyfold dilution.',
    ('yd-98-2-gap', 'taz'): 'The Taz requires a clear permitted majority of the same kind to remove a Torah concern. The model infers a prohibition when that evidence is lacking and sixtyfold dilution is doubtful.',
    ('yd-98-2-gap', 'ahs'): 'Arukh HaShulchan recognizes a known majority even among unlike ingredients in a rabbinic case. Applying that to mixed kinds with only an overall majority is an analogy.',
    ('yd-98-2-gap', 'minchat_yaakov'): 'Kaf HaChayim cites Minchat Yaakov on uncertainty about a majority in rabbinic law. This test requires substantial loss and no way to check taste. Silence elsewhere leaves the case open.',
    ('yd-98-2-gap', 'pm'): 'Peri Megadim distinguishes uncertainty about past quantities from prohibited matter still imparting flavor. Earlier dilution cannot decide this new effect.',
    ('yd-98-2-gap', 'yad_avraham'): 'Yad Avraham cites Minchat Yaakov on leniency in a rabbinic case with uncertain dilution and majority. Extending this to three components is the project’s inference.',
    ('yd-153-3-2-4', 'gra'): 'The Gra traces the first gloss to the Tur and R. Yishmael, and the slope gloss to Rashi. He gives no priority when both apply.',
    ('yd-153-3-2-4', 'rambam_gra'): 'The Gra aligns Rambam with the first Tanna. This removes the distinction behind the first gloss. Only the outcome is compared with the later gloss.',
    ('yd-153-3-2-4', 'taz'): 'The Taz distinguishes the two encounters at the start. He does not say how the later gloss affects them on a slope.',
    ('yd-201-72-1-4', 'shakh'): 'The Shakh requires mostly valid water and includes any invalid pool. The first fall might itself invalidate a pool. No priority between invalid pools follows.',
    ('yd-201-72-1-4', 'taz'): 'The Taz frames the case as rabbinic doubt. If the first fall was into the drawn pool both rules agree. Otherwise he gives no priority.',
    ('yd-201-72-1-4', 'gra'): 'The Gra invokes both falls and the drawn pool when explaining attribution in YD 111. An existing defect matters, but he gives no ranking between two defective pools.',
    ('yd-201-72-1-4', 'noda_biyehuda'): 'Noda BiYehuda distinguishes an existing defect from uncertainty that prevents completion with rainwater. Reversing his chronology here is an analogy.',
    ('yd-201-72-1-4', 'rash_mishantz'): 'Rash MiShantz reads the second fall as another three log. If both falls go to the drawn pool, the other pool can be completed. Attribution cannot repair a pool already invalidated.',
    ('yd-201-72-1-4', 'yachin'): 'Yachin assumes measurement cannot identify the destination. This model tests that requirement for the second fall. A measurable location is a factual question.',
    ('yd-201-72-2-4', 'pitchei_teshuva'): 'Pitchei Teshuva cites Noda BiYehuda discussing pools filled later. That account leaves open whether one can attribute the water to the drawn pool.',
    ('yd-201-72-2-4', 'shakh'): 'The model extends the Shakh’s rule about existing defects to a drawn pool already known at the first doubt. The timing distinction does not establish a valid immersion.',
    ('yd-201-72-2-4', 'taz'): 'The Taz treats rabbinic uncertainty. Rejecting later knowledge still leaves the effect of an earlier known defect unresolved.',
    ('yd-201-72-3-4', 'shakh'): 'The Shakh requires mostly valid water and includes pools invalid for other reasons. He gives no priority between a defective pool and a separate full pool.',
    ('yd-201-72-3-4', 'taz'): 'The Taz invokes rabbinic doubt. When the full pool is the drawn pool both rules can agree. His reference to YD 111 leaves separate pools undecided.',
    ('yd-201-72-3-4', 'avkat_rokhel'): 'In a bathhouse case Avkat Rokhel counts even possible prior fullness toward leniency. This tests timing alone. A second drawn pool was outside that case.',
    ('yd-201-72-3-4', 'gra'): 'The Gra distinguishes a fall that cannot invalidate a pool from a fall into one already invalid. Applying the first reason to the full pool establishes no priority.',
    ('yd-201-72-3-4', 'maharsham'): 'Maharsham considers measuring the pool’s volume. Applying measurement to locate a fall is an analogy. If measurement fails, both attributions remain.',
    ('yd-201-72-3-4', 'rash_mishantz'): 'Rash MiShantz requires forty valid se’ah already present. With one valid full pool and one invalid drawn pool, neither incurs a new defect. No priority follows.',
    ('yd-201-72-3-4', 'yachin'): 'Yachin assumes the original quantities cannot identify the destination. A full measure protects only valid water. The earlier drawn-water defect is a separate issue.',
    ('yd-218-1-2-4', 'shakh'): 'The Shakh requires evidence to narrow the vow. The model permits wearing if carrying alone was intended and infers a ban otherwise when both caused distress.',
    ('yd-218-1-2-4', 'taz'): 'The Taz reads the Rosh as including wearing by default unless evidence points to carrying alone. Applying this default to two causes is an inference.',
    ('yd-218-1-3-5', 'shakh'): 'The Shakh includes carrying unless there is proof of intent about wearing alone. His case lacks discomfort from wearing. Applying it to dual discomfort is an inference.',
    ('yd-218-1-3-5', 'taz'): 'The Taz reads the Rosh as normally restricting only wearing. The model tests for evidence of intent to restrict carrying when both activities caused distress.',
    ('yd-227-1-5-6', 'akiva_eiger'): 'R. Akiva Eiger rejects the fifth clause’s market-rate sale of wine because the seller benefits. Leaving the sixth clause in play does not authorize a premium sale.',
    ('yd-227-1-5-6', 'shakh'): 'The Shakh links a premium sale to a ban on others benefiting from him. Without that ban the premium purchase remains. A mutual ban rules out trade altogether.',
    ('yd-227-1-5-6', 'taz'): 'The Taz distinguishes benefit from property itself. A premium purchase remains without a ban on others benefiting. A ban on the property precludes trade at any price.',
    ('yd-227-1-8-9', 'shakh'): 'For slow goods the seller benefits. The model infers a discounted sale under a one-way vow. A property ban or mutual ban can rule out both transactions.',
    ('yd-227-1-8-9', 'taz'): 'The Taz describes slow goods and separates buying from selling. The model infers a market-rate purchase and discounted sale under a one-way benefit ban.',
    ('yd-246-14-1-2', 'ahs'): 'Two Shabbat questions can concern different points. Arukh HaShulchan tests relevance to the exact lesson. The discussion of the questioner’s rank does not resolve urgency.',
    ('yd-246-14-1-2', 'taz'): 'The Taz cites the Ran on Passover questions counting as relevant in the preceding thirty days. The teacher’s duty leaves priority over another urgent issue open.',
    ('yd-246-14-1-2', 'yad_peshutah'): 'Yad Peshutah distinguishes the same question asked for study and for immediate action. The latter purpose alone does not establish priority over the lesson.',
    ('yd-246-14-1-2', 'kesef_mishneh'): 'Kesef Mishneh cites Sefer HaBatim on announcing practical need. The notice identifies the need without making the question topical. No penalty for silence is stated.',
    ('yd-246-14-1-2', 'magen_avot'): 'Those who approached Moses about Passover had both a personal need and a topical question. The example leaves separate students unranked.',
    ('yd-246-14-1-2', 'noda_biyehuda'): 'Noda BiYehuda postponed study for an urgent case. The model tests whether the same priority extends to a practical question outside the lesson.',
    ('yd-246-14-1-3', 'ahs'): 'In a Sifra lesson, the textual derivation may be relevant while the legal question concerns another detail. Priority remains open.',
    ('yd-246-14-1-3', 'taz'): 'A Passover law question near the festival can meet both tests. The Taz leaves open the reverse case where only midrash is topical.',
    ('yd-246-14-1-3', 'yad_peshutah'): 'Yad Peshutah treats both relevance and priority of law over midrash as properties of the question. That distinction cannot break this tie.',
    ('yd-246-14-1-3', 'chashukei_chemed'): 'Chashukei Chemed leaves a departing guest’s priority open. The model explores giving a departing midrash student priority even if both rules point elsewhere.',
    ('yd-246-14-1-3', 'kipshuto'): 'The example compares a practical ruling with its biblical derivation. When both students ask theoretical questions, the example’s condition is missing.',
    ('yd-246-14-1-3', 'ran'): 'The Ran counts timely Passover law as relevant even before a lecture. Biur Halacha discusses the duty to teach separately. Neither ranks unrelated law over current midrash.',
    ('yd-246-14-1-4', 'ahs'): 'The examples of Sifrei and Mekhilta illustrate midrash. A shared verse alone cannot establish relevance if the aggadah continues the discussion.',
    ('yd-246-14-1-4', 'yad_peshutah'): 'Yad Peshutah gives midrash precedence by type. No explicit ordering covers a topical aggadah and unrelated midrash.',
    ('yd-246-14-1-4', 'kipshuto'): 'Midrash can guide observance while aggadah teaches ethics and belief. That distinction alone gives no reason to interrupt an aggadah lesson.',
    ('yd-246-14-1-4', 'noda_biyehuda'): 'Noda BiYehuda made time for Esther because law depended on it. The model considers deferring purely topical aggadah under public pressure.',
    ('yd-246-14-1-4', 'ritva'): 'Ritva distinguishes explaining the Purim miracle from teaching festival law. Either could be called a discourse, yet they can concern different students.',
    ('yd-246-14-1-5', 'ahs'): 'The first version prefers a fortiori reasoning over aggadah. Others reverse the order or compare midrash. This test follows the Shulchan Aruch wording.',
    ('yd-246-14-1-5', 'shakh'): 'The Shakh emends the text to prefer aggadah. That is a third outcome. Removing the fifth clause gives no direct priority to relevance.',
    ('yd-246-14-1-5', 'yad_peshutah'): 'Yad Peshutah reconstructs Rambam’s text with aggadah opposite a fortiori reasoning. This compares types without resolving relevance.',
    ('yd-246-14-1-5', 'chashukei_chemed'): 'By analogy a departing student might get a final chance even for a theoretical argument. Chashukei Chemed leaves the analogy open.',
    ('yd-246-14-1-5', 'kipshuto'): 'A fortiori reasoning aids legal study. A footnote also defends the Shakh’s alternative for the moral value of aggadah. The model keeps the printed wording.',
    ('yd-246-14-1-5', 'noda_biyehuda'): 'Under public pressure the model tests deferring topical aggadah unless law depends on it. The responsum examines Esther and does not rank study methods.',
    ('yd-246-14-1-6', 'ahs'): 'A fortiori reasoning about the same law can still depart from a lesson on verbal analogy. The listed priority does not resolve that tension.',
    ('yd-246-14-1-6', 'yad_peshutah'): 'The Tosefta and Rambam prefer a fortiori reasoning over verbal analogy. Neither directs a teacher to leave the current topic for another.',
    ('yd-246-14-1-6', 'chashukei_chemed'): 'A student asking about the verbal analogy being taught may have to leave. This tests a last chance to ask, an unresolved analogy in the source.',
    ('yd-246-14-1-6', 'kesef_mishneh'): 'Sharing a law does not guarantee topicality. If the lesson itself concerns a fortiori reasoning both priorities can point to the same student.',
    ('yd-246-14-1-6', 'rashi'): 'Hillel’s a fortiori proof was challenged while his received analogy stood. Strength of a proof cannot determine which student goes first.',
    ('yd-246-14-2-3', 'ahs'): 'A student may need a Sifrei derivation to act. Identifying legal midrash does not make the other student’s question practical.',
    ('yd-246-14-2-3', 'yad_peshutah'): 'The same legal wording can serve theory or an immediate need. This tests urgency without assigning it automatically to law.',
    ('yd-246-14-2-3', 'kesef_mishneh'): 'Announcing practical need identifies the student who must act. Even the student requesting the verse’s derivation could make that announcement.',
    ('yd-246-14-2-3', 'kipshuto'): 'In the cited example the law student needs a ruling, so both rules coincide. The example changes when the midrash student needs to act.',
    ('yd-246-14-2-3', 'noda_biyehuda'): 'Noda BiYehuda deferred a factory question that already had a ruling. This tests an urgent derivation against a legal question that can wait.',
    ('yd-246-14-2-4', 'ahs'): 'A Torat Kohanim derivation illustrates midrash preceding aggadah. If the derivation is needed in practice both priorities point to one student.',
    ('yd-246-14-2-4', 'yad_peshutah'): 'A story describing action does not itself request an immediate answer. Priority between practical aggadah and theoretical midrash remains open.',
    ('yd-246-14-2-4', 'kipshuto'): 'A legal derivation may help observance without requiring immediate action. A practical question about aggadah could engage a different priority.',
    ('yd-246-14-2-4', 'noda_biyehuda'): 'Noda BiYehuda examined Esther for a legal consequence. This tests urgency where aggadah alone yields the needed ruling.',
    ('yd-246-14-2-5', 'ahs'): 'The first version compares a fortiori reasoning to aggadah. The cited Tosefta compares it to midrash. Neither limits practical priority by method.',
    ('yd-246-14-2-5', 'shakh'): 'The Shakh’s text favors aggadah. Dropping the rival claim leaves his preference outside this pair and establishes no ranking for practical need.',
    ('yd-246-14-2-5', 'yad_peshutah'): 'The proposed reading of Rambam favors a fortiori reasoning over aggadah. Practicing an argument can still be entirely theoretical.',
    ('yd-246-14-2-5', 'kesef_mishneh'): 'The student’s announcement could identify an urgent question about aggadah while the a fortiori argument remains theoretical.',
    ('yd-246-14-2-5', 'kipshuto'): 'A fortiori reasoning is useful for learning law, but usefulness need not be urgent. The Shakh’s alternate text could favor practical aggadah on another ground.',
    ('yd-246-14-2-5', 'noda_biyehuda'): 'The discussion of Esther suggests an urgent need for aggadah can precede theoretical reasoning. If the argument itself is urgent both rules can agree.',
    ('yd-246-14-2-6', 'ahs'): 'Both practical need and a fortiori reasoning have priority in their respective pairs. The source leaves an urgent verbal analogy open.',
    ('yd-246-14-2-6', 'yad_peshutah'): 'Verbal analogy might require immediate application while an argument is theoretical. Yad Peshutah distinguishes purpose without ranking it above method.',
    ('yd-246-14-2-6', 'kipshuto'): 'Both students in the example seek explanations. Ease of understanding is one proposed reason. A request for an immediate ruling may fall outside that example.',
    ('yd-246-14-2-6', 'noda_biyehuda'): 'Noda BiYehuda preferred necessary answers to further study of a settled law. Applying that practice to urgent verbal analogy is an inference.',
    ('yd-246-14-2-6', 'rashi'): 'Hillel used both methods in one case. Rashi contrasts a challengeable argument with a received analogy. That example involves a single decision rather than two students.',
    ('yd-246-21-20-25', 'ahs'): 'Arukh HaShulchan distinguishes voluntary support and a demand. He would direct funds toward study when needs are met, without settling personal use in this case.',
    ('yd-246-21-20-25', 'pitchei_cm'): 'Pitchei Teshuva cites Chatam Sofer on maintaining a rabbi and on independent means. Wealth alone cannot establish what an elderly or ill rabbi needs.',
    ('yd-246-21-20-25', 'shakh'): 'Citing Maharshal, the Shakh asks whether support is possible without interrupting study. This extends his distinction to personal use by an elderly or ill scholar.',
    ('yd-246-21-20-25', 'taz'): 'The Taz treats regular pay as wages. His restriction concerns gifts where capital suffices. A regular stipend for an elderly wealthy scholar remains open.',
    ('yd-246-22-1-5', 'ahs'): 'Arukh HaShulchan discusses the study hall and bodily engagement in audible study. He gives no priority for a quiet reader in a synagogue.',
    ('yd-246-22-1-5', 'beer_hagolah'): 'Be’er HaGolah cites Jerusalem Berakhot on place and Eruvin on quiet reading. Effort can accompany quiet study. Their effects remain unranked.',
    ('yd-246-22-1-5', 'shakh'): 'Citing Perishah, the Shakh extends the place advantage to a study hall. This leaves both the place promise and the warning about quiet reading intact.',
    ('yd-246-22-1-5', 'taz'): 'The Taz frames synagogue study as an alternative to home study where no study hall exists. This addresses place alone.',
    ('yd-246-22-1-5', 'ben_yehoyada'): 'Ben Yehoyada describes movement of the mouth without audible voice. Forgetting after three years concerns a particular student and supplies no general timeline.',
    ('yd-246-22-1-5', 'benei_banim'): 'R. Henkin limits the warning to a regular practice in a discussion of silent reflection. Extending this to occasional quiet reading is an inference.',
    ('yd-246-22-1-5', 'maharal'): 'Maharal emphasizes forming words with the lips for memory. The model tests articulation without assuming a volume threshold.',
    ('yd-246-22-1-5', 'rambam'): 'Rambam describes effort in a study hall. Even where the synagogue serves that role and the student toils, the adjacent warning about quiet study remains.',
    ('yd-252-6-4-5', 'ahs'): 'Arukh HaShulchan places the exception for deliberate defiance directly after immediate redemption in danger. He distinguishes the captive from his children.',
    ('yd-252-6-4-5', 'shakh'): 'The Shakh rejects a distinction between one act of deliberate defiance and a habit. Applying his discussion to danger is an inference tied to intent.',
    ('yd-252-6-4-5', 'taz'): 'The Taz connects sustaining life and redemption even for one act of defiance. This model infers that the exception remains under threat.',
    ('yd-253-1-4-10', 'ahs'): 'The historical equivalence between fifty invested and two hundred idle zuz reflected earning capacity. The model checks current family needs and ordinary goods with private support.',
    ('yd-253-1-4-10', 'beer_hagolah'): 'Be’er HaGolah extends the Tur’s restriction to all charity. Within the fixed amounts the model treats fifty invested zuz as sufficient even with household goods.',
    ('yd-253-1-4-10', 'tur'): 'The Tur links fifty zuz to living off returns and recognizes changing costs. The model treats ordinary goods as insufficient grounds when capital provides a living.',
    ('yd-267-80-10-11', 'gra'): 'The Gra treats restricted sales as unresolved. A later decision about penalties is separate. The effect of the buyer’s identity on the doubt remains open.',
    ('yd-267-80-10-11', 'rambam'): 'Rambam mentions alternate payment to the official. The model tests doubts about time, retained rights and the buyer without resolving combined cases.',
    ('yd-267-80-10-11', 'mahari_t'): 'Maharit uses a thirty-day sale and retained labor rights to discuss doubt and possession. The responsum leaves the royal buyer’s status open.',
    ('yd-267-80-10-11', 'meiri'): 'Meiri treats thirty days as one example of a temporary sale. He explains retained labor and observance rights without expressly qualifying the royal buyer rule.',
    ('yd-267-80-10-11', 'rosh'): 'The Rosh considers other payment and occasional returns. The model asks about doubt in a temporary transaction, before any consequence of a penalty.',
    ('yd-267-80-10-11', 'tashbetz'): 'Tashbetz distinguishes unresolved monetary doubts, including a thirty-day sale, from their consequences for possession. He gives no priority to a royal buyer.',
    ('yd-267-80-10-11', 'tosafot'): 'Tosafot explain a comparison based on customary returns. The Gemara rejects proof from a permanent taking. The model narrows definite release in a returnable sale.',
    ('yd-268-10-1-3', 'ahs'): 'Arukh HaShulchan qualifies the witness requirement after sustained observance. He includes witnessed immersion for marriage and requires checking with the named court where possible.',
    ('yd-268-10-1-3', 'bemareh'): 'The responsum requires witnesses for the claimed conversion despite observance. It leaves a new witnessed immersion unaddressed. Both readings can therefore remain.',
    ('yd-354-1-4-6', 'ahs'): 'The model extends distinctions of age and eminence to a woman who is herself learned. If she is the sage both priorities may point to her.',
    ('yd-354-1-4-6', 'tashbetz'): 'Tashbetz gives a woman priority regardless of age even when the man died first. He addresses dignity and timing, leaving relative learning open.',
    ('yd-354-1-5-6', 'ahs'): 'A scholar precedes an elderly woman. For a younger woman he must be eminent. When the woman herself is the scholar both descriptions can coincide.',
    ('yd-354-1-5-6', 'tashbetz'): 'Tashbetz includes an elderly woman in the dignity concern. He does not weigh that concern against the honor due to the scholar.',
    ('yd-367-4-3-8', 'gra'): 'The Gra compares covering fringes with concealing arm tefillin. This explains visibility without addressing covered fringes touching a grave.',
    ('yd-367-4-3-8', 'mb'): 'Mishnah Berurah allows tucking fringes under clothing even with a large tallit and cites a reservation. Actual dragging remains unaddressed.',
    ('yd-367-4-3-8', 'shakh'): 'The Shakh cites a custom concerning a tallit katan and stresses covering in the name of the Bach. The custom leaves dragging over a grave open.',
    ('yd-367-4-3-8', 'beit_yosef'): 'Beit Yosef ties disrespect to visibility and allows hidden fringes even on an outer garment. Extending concealment to dragging is an inference.',
    ('yd-367-4-3-8', 'kaf'): 'Kaf HaChayim discusses both a covered tallit katan and dragging over graves without expressly allowing the combined case.',
    ('yd-367-4-3-8', 'leket_yosher'): 'Leket Yosher reports a restriction even for a tallit katan under clothing. The model infers that covering also fails where the fringes drag.',
    ('yd-367-4-3-8', 'meshiv_davar'): 'The Netziv distinguishes exemption from commandments and absence of fringes. His discussion concerns accompanying the deceased and leaves dragging over a grave open.',
    ('yd-367-4-3-8', 'rashba_by'): 'The Rashba, quoted by Beit Yosef, combines lifting and covering. Whether lifting remains independently necessary while the fringes stay hidden is open.',
    ('yd-381-2-1-2', 'ahs'): 'Even a little oil for pleasure is forbidden in this reading, especially a scented substance. Cleaning during shiva is allowed. Priority with both intentions remains open.',
    ('yd-381-2-1-2', 'mb'): 'Biur Halacha extends a mourner’s permission to remove dirt to Tisha B’Av for non-pleasurable use. Deliberate enjoyment alongside cleaning remains open.',
    ('yd-381-2-1-2', 'lechem_mishneh'): 'Lechem Mishneh compares Tisha B’Av and mourning. He distinguishes cleaning from pleasure and medical treatment without deciding dual intent.',
    ('yd-381-2-1-2', 'rambam'): 'Rambam allows removal of dirt in mourning. Other passages describe perfume or oil removing odors. The analogy tests cleaning without deciding dual intent.',
    ('yd-381-2-1-2', 'siach_nachum'): 'R. Rabinovitch limits his bathing conclusion to cleaning without intended pleasure. Extending that qualification back to anointing would exclude dual intent.',
    ('yd-381-2-1-2', 'steinsaltz'): 'Steinsaltz describes the prohibition in mourning as pleasure and treats cleaning in fast laws as non-pleasurable. Neither definition settles a combined intention.',
}

FACTS = {
    'היא אחת ונראית כשתים': 'One blister appears as two',
    'יש בה שתי אבעבועות סמוכות זו לזו': 'Two adjacent blisters',
    'כשיש בהם מוגלא או מים': 'Pus or water inside',
    'שופכות למקום אחד': 'They drain together',
    'הם צמחים קשים': 'Hard growths',
    'על גב דסמיכי': 'Growths touch',
    'נתברר שהן שתי בועות מלאות רוח': 'Both blisters confirmed air-filled',
    'ליחה סמיכה שאינה מים או מוגלה': 'Thick fluid other than water or pus',
    'נמצאו שני כיסים נפרדים': 'Two distinct sacs found',
    'מעבר בין הצדדים בבדיקה חיצונית בלבד': 'A connection appears only in an external test',
    'נשפך': 'The mixture spilled',
    'אפשר לשער': 'Its proportions can be estimated',
    'מין במינו': 'Same kind only',
    'מין בשאינו מינו': 'Different kinds only',
    'במינו ובשאינו מינו': 'Both matching and different ingredients',
    'נודע שרובו היתר': 'A permitted majority overall is known',
    'נודע שרובו היתר ממינו': 'A permitted majority of the same kind is known',
    'איסור תורה': 'A Torah prohibition',
    'ספק אם היה שישים': 'Uncertain sixtyfold dilution',
    'איסור שעיקרו מדבריהם': 'An entirely rabbinic prohibition',
    'האיסור נשאר בעין ומוסיף לתת טעם עכשיו בפחות משישים': 'Prohibited matter still imparts flavor below sixtyfold dilution',
    'הפסד מרובה': 'A substantial loss',
    'אין דרך לברר את הטעם': 'The flavor cannot be checked',
    'היה לעובד כוכבים מקל בידו': 'The other traveler holds a staff',
    'היו עולים בעליה': 'Traveling uphill',
    'או יורדים בירידה': 'Traveling downhill',
    "ב' מקואות שאין בהם ארבעים סאה": 'Two pools below forty se’ah',
    'ונפלו שלשה לוגין לתוך אחד מהם': 'Three log fell into one pool',
    'וידוע לאיזה מהם נפלו': 'The receiving pool was known',
    'ואח"כ נפלו שניים ואין ידוע לאיזה מהם נפלו': 'The second fall was into an unknown pool',
    'אחד יש בו ארבעים סאה ואחד אין בו': 'Only one pool contains forty se’ah',
    'אחד שאוב ואחד שאינו שאוב': 'Only one pool contains drawn water',
    'בראשונים לא נודע לאיזה מהם נפלו': 'The first destination was unknown',
    'ובשניים נודע לאיזה מהם נפלו': 'The second destination was known',
    "ב' מקואות שאין בהם ארבעים סאה ונפלו שלשה לוגין לתוך אחד מהם": 'Three log fell into one of two undersized pools',
    'רוב מים כשרים במקווה שבאים להכשיר': 'The pool in question has mostly valid water',
    'ספק שלושת הלוגין מדרבנן': 'Rabbinic doubt about three log',
    'מקום הנפילה הראשונה פסול בשעת הספק': 'The first pool was invalid when doubt arose',
    'פסול השאיבה קדם לספק': 'Drawn water invalidated a pool before the uncertainty',
    'הראשונים נפלו למקווה שכבר היה שאוב': 'The first fall was into the already drawn pool',
    'גם בנפילה השנייה שלושה לוגים': 'Three log fell the second time as well',
    'אפשר לברר במדידה לאן נפלו המים המסופקים': 'Measurements can identify the receiving pool',
    'שני המקוואות נתמלאו אחר כך': 'Both pools were filled later',
    'פסול השאיבה היה ידוע בשעת הספק הראשון': 'The earlier defect was known at the first doubt',
    'ארבעים הסאה היו כשרות לפני הנפילה': 'Forty valid se’ah were present before the fall',
    'ספק אם השיעור הכשר קדם לנפילה': 'Uncertain whether the required measure came first',
    'כיצד היה טעון משא של צמר או פשתים והזיע והיה ריחו קשה': 'Carrying wool or linen caused sweat and odor',
    'ונשבע או נדר שלא יעלה עליו צמר או פשתים לעולם': 'A vow or oath against wool or linen on the body',
    'היה לבוש בגדי צמר ונצטער בלבישתו': 'Wearing wool caused discomfort',
    'ונשבע או נדר שלא יעלה עליו צמר לעולם': 'A vow or oath against wool on the body',
    'מוכח שהנדר מכוון למשא בלבד': 'Proof of intent about carrying only',
    'מוכח שהנדר מכוון ללבישה בלבד': 'Proof of intent about wearing only',
    'הילכך אם אסר עצמו מהם': 'He barred himself from their benefit',
    'וזבינא חריפא': 'Goods in high demand',
    'אסרם עליו': 'He barred them to himself',
    'מי שאסר עצמו מכל ישראל': 'He barred himself from all Israel',
    'אסר הנאתו עליהם': 'He forbade them benefit from him',
    'הסחורה יין': 'The goods are wine',
    'אסר את נכסיהם עליו': 'He barred himself from their property',
    'וזבינא דרמי באפיה': 'Goods with few buyers',
    'שנים ששאלו אחד שאל כענין': 'One student asks about the lesson',
    'ואחד שאל שלא כענין': 'Another asks about a different topic',
    'מעשה ושאינו מעשה': 'One question is practical and one theoretical',
    'הלכה ומדרש': 'Law and midrash',
    'מדרש ואגדה': 'Midrash and aggadah',
    'אגדה וקל וחומר': 'Aggadah and a fortiori reasoning',
    'קל וחומר וגזרה שוה': 'A fortiori reasoning and verbal analogy',
    'זיקה לנקודה הנלמדת ממש': 'A direct link to the point being taught',
    'צורך ביישום מיידי': 'Immediate action needed',
    'השואל הודיע שהוא שואל למעשה': 'The student specified a practical need',
    'השאלה שבעניין היא שאלת המעשה': 'The relevant question is the practical one',
    'המדרש הוא דרשת הלכה': 'The midrash derives a law',
    'השאלה שבעניין היא שאלת ההלכה': 'The relevant question concerns law',
    'בעל שאלת המדרש עוזב ולא יוכל לשמוע אחר כך': 'The midrash student must leave and cannot listen later',
    'שאלת ההלכה דורשת הוראה למעשה': 'The legal question calls for a practical ruling',
    'השאלה שבעניין היא שאלת המדרש': 'The relevant question concerns midrash',
    'לבירור האגדה יש נפקות לדין': 'The aggadah affects a legal decision',
    'המשיב טרוד בצורכי הציבור': 'The teacher is occupied with public duties',
    'השאלה שבעניין היא שאלת הקל וחומר': 'The relevant question uses a fortiori reasoning',
    'רק בעל הקל וחומר עומד לעזוב': 'Only the student asking about a fortiori reasoning must leave',
    'רק בעל הגזרה השווה עומד לעזוב': 'Only the student asking about verbal analogy must leave',
    'שאלת המעשה היא שאלת ההלכה': 'The practical question concerns law',
    'שאלת המעשה היא שאלת המדרש': 'The practical question concerns midrash',
    'שאלת המעשה היא שאלת הקל וחומר': 'The practical question uses a fortiori reasoning',
    'שתי השאלות מבקשות הסבר של מידות הדרש': 'Both questions ask about rules of interpretation',
    'זקן או חולה': 'Elderly or ill',
    'עשיר': 'Wealthy',
    'ממון המספיק למחיה בלי ביטול תורה': 'Can support oneself without interrupting study',
    'יכול להתפרנס משלו בלא פרס הציבור': 'Can live independently of communal funding',
    'תמיכה בדרך מתנה': 'Support is a gift',
    'קרן המספיקה למחיה': 'Capital is sufficient for living expenses',
    'ברית כרותה שכל הלומד בבית הכנסת': 'Studying in a synagogue',
    'הקורא בלחש': 'Reading quietly',
    'וכל המשמיע קולו בשעת תלמודו': 'Studying aloud',
    'יגע בתלמודו': 'Toiling over the lesson',
    'בית מדרש קבוע בעיר': 'An established study hall in town',
    'בני העיר לומדים איש בביתו': 'The townspeople study at home',
    'מניע שפתיו בלא השמעת קול': 'Moving the lips without audible speech',
    'קובע עצמו ללימוד בלחש': 'Habitually studying quietly',
    'מוציא את הדברים בשפה ערוכה': 'Articulating the words clearly',
    'בית הכנסת משמש גם בית מדרש': 'The synagogue doubles as a study hall',
    'בקשו להרגו': 'A threat to the captive’s life',
    "ושבוי שהמיר אפי' למצוה אחת כגון אוכל נבילות להכעיס": 'The captive defiantly rejected even one commandment',
    'פעם ראשונה ושניה': 'First or second occurrence',
    'ושלישית': 'Third occurrence',
    'זוזים': 'Capital of at least fifty zuz',
    'נושא ונותן בהם': 'Trading with the capital',
    'יש לו הרבה והוא עליו בחוב': 'Assets are encumbered by debt',
    'או שממושכן לכתובת אשתו': 'Assets pledged to a marriage contract',
    'יש לו בית וכלי בית הרבה': 'Owns a house and many household goods',
    'הקרן מספיקה לפרנסת הבית לפי הזמן והמקום': 'Capital sustains the family at current local prices',
    'כלי תשמיש רגילים': 'Ordinary household goods',
    'נוטל בסתר מיחידים': 'Receives discreet support from individuals',
    'מכרו לעבד המלך שרגילין ליקח עבדים ובהמות מאשר ימצאון ונותנין דמיהם לבעלים': 'A royal official takes people by force and pays',
    'מכרו על תנאי שיחזירנו לו לאחר זמן': 'The sale requires a later return',
    'או חוץ ממלאכתו': 'Labor rights reserved',
    'או חוץ מהמצות': 'Observance of commandments reserved',
    'או שמכרו לצדוקי ולמומר': 'Sold to a Sadducee or an apostate',
    'לוה עליו מעות לזמן שאם לא יפרענו לזמן פלוני יהא העבד שלו': 'A loan secured by a conditional transfer',
    'גבאו העובד כוכבים בחובו': 'Taken in settlement of a debt',
    'או שקם עליו אנס ופדה עצמו בו': 'Surrendered under duress to secure release',
    'מסרו ליד עובד כוכבים מיד': 'Transferred immediately',
    'כשיגיע הזמן ולא פרע לו': 'The due date passed without repayment',
    'יכול לפייס את איש המלך בממון אחר': 'The official would accept alternate payment',
    'מכירה לשלושים יום': 'A thirty-day sale',
    'הקונה ישראל מומר': 'The buyer is an apostate Jew',
    'כותי או כותית שבא ואמר נתגיירתי בבית דינו של פלוני כראוי': 'Reports a valid conversion in a named court',
    'ראינום נוהגין כדרכי ישראל ועושים כל המצות': 'Observed following Jewish practice and commandments',
    'ואעפ"כ אם באו להתערב בישראל': 'Seeking marriage into the community',
    'הוחזק תחילה כנכרי': 'Previously known to be non-Jewish',
    'נבחנת טבילה חדשה בפנינו': 'A new witnessed immersion is considered',
    'חכם ות"ח': 'A sage and a scholar',
    'איש ואשה': 'A man and a woman',
    'ת"ח ועם הארץ': 'A scholar and a layperson',
    'האשה זקנה': 'The woman was elderly',
    'האיש חכם גדול': 'The man was an eminent sage',
    'האיש הוא החכם שבין השניים': 'The man was the sage of the two',
    'האיש הוא תלמיד החכם': 'The man was the scholar',
    'נגרר': 'Fringes drag on the ground',
    'כשהציציות מגולים': 'Fringes uncovered',
    'טלית קטן': 'A tallit katan',
    'מכוין לתענוג': 'Intended for pleasure',
    'לרפואה': 'Medicinal use',
    'הוא להעביר הזוהמא': 'To remove dirt',
    'מסיר ריח רע': 'To remove an odor',
}

AUTHORS = {
    'ahs': 'Arukh HaShulchan',
    'akiva_eiger': 'R. Akiva Eiger',
    'beer_hagolah': 'Be’er HaGolah',
    'bemareh': 'B’Mareh HaBazak',
    'gra': 'The Gra',
    'mb': 'Mishnah Berurah and Biur Halacha',
    'pitchei_cm': 'Pitchei Teshuva citing Chatam Sofer',
    'pitchei_teshuva': 'Pitchei Teshuva',
    'pri_chadash_via_kaf': 'Pri Chadash via Kaf HaChayim',
    'rambam': 'Rambam',
    'rambam_gra': 'Rambam according to the Gra',
    'shakh': 'Shakh',
    'tashbetz': 'Tashbetz',
    'taz': 'Taz',
    'tur': 'Tur',
    'yad_peshutah': 'Yad Peshutah',
    'avkat_rokhel': 'Avkat Rokhel',
    'beit_yosef': 'Beit Yosef',
    'ben_yehoyada': 'Ben Yehoyada',
    'benei_banim': 'Benei Banim',
    'chashukei_chemed': 'Chashukei Chemed',
    'kaf': 'Kaf HaChayim',
    'kesef_mishneh': 'Kesef Mishneh',
    'kipshuto': 'Shulchan Aruch Kiphshuto',
    'lechem_mishneh': 'Lechem Mishneh',
    'leket_yosher': 'Leket Yosher',
    'magen_avot': 'Magen Avot',
    'maharal': 'Maharal in Derekh Chayyim',
    'mahari_t': 'Maharit',
    'maharsham': 'Maharsham',
    'mateh_yosef': 'Mateh Yosef via Kaf HaChayim',
    'meiri': 'Meiri',
    'meshiv_davar': 'Meshiv Davar',
    'minchat_yaakov': 'Minchat Yaakov via Kaf HaChayim',
    'noda_biyehuda': 'Noda BiYehuda',
    'pm': 'Peri Megadim',
    'ran': 'Ran on the Rif',
    'rash_mishantz': 'Rash MiShantz',
    'rashba_by': 'Rashba via Beit Yosef',
    'rashi': 'Rashi',
    'ritva': 'Ritva',
    'rosh': 'Rosh',
    'siach_nachum': 'Siach Nachum',
    'steinsaltz': 'R. Adin Steinsaltz',
    'tosafot': 'Tosafot',
    'yachin': 'Yachin',
    'yad_avraham': 'Yad Avraham',
}

WORKS = {
    "Arukh HaShulchan, Yoreh De'ah": 'ערוך השולחן יו״ד',
    'Avkat Rokhel': 'אבקת רוכל',
    "B'Mareh HaBazak Volume II": 'במראה הבזק ב',
    "Be'er HaGolah on Shulchan Arukh, Yoreh De'ah": 'באר הגולה יו״ד',
    'Beit Yosef, Orach Chayim': 'בית יוסף או״ח',
    'Ben Yehoyada on Eruvin': 'בן יהוידע עירובין',
    'Beur HaGra on Shulchan Arukh, Orach Chayim': 'ביאור הגר״א או״ח',
    "Beur HaGra on Shulchan Arukh, Yoreh De'ah": 'ביאור הגר״א יו״ד',
    'Biur Halacha': 'ביאור הלכה',
    'Chashukei Chemed on Ketubot': 'חשוקי חמד כתובות',
    'Derekh Chayyim': 'דרך חיים',
    'Gittin': 'גיטין',
    'Jerusalem Talmud Berakhot': 'ירושלמי ברכות',
    'Kaf HaChayim on Shulchan Arukh, Orach Chayim': 'כף החיים או״ח',
    "Kaf HaChayim on Shulchan Arukh, Yoreh De'ah": 'כף החיים יו״ד',
    'Kesef Mishneh on Mishneh Torah, Torah Study': 'כסף משנה הלכות תלמוד תורה',
    'Lechem Mishneh on Mishneh Torah, Fasts': 'לחם משנה הלכות תעניות',
    'Leket Yosher, Volume I (Orach Chayim)': 'לקט יושר או״ח',
    'Magen Avot on Pirkei Avot': 'מגן אבות על פרקי אבות',
    'Meiri on Gittin': 'המאירי גיטין',
    'Mishnah Berurah': 'משנה ברורה',
    'Mishneh Torah, Blessings': 'רמב״ם הלכות ברכות',
    'Mishneh Torah, Human Dispositions': 'רמב״ם הלכות דעות',
    'Mishneh Torah, Mourning': 'רמב״ם הלכות אבל',
    'Mishneh Torah, Murderer and the Preservation of Life': 'רמב״ם הלכות רוצח ושמירת הנפש',
    'Mishneh Torah, Slaves': 'רמב״ם הלכות עבדים',
    'Mishneh Torah, Torah Study': 'רמב״ם הלכות תלמוד תורה',
    'Noda BiYehuda I, Even HaEzer': 'נודע ביהודה קמא אה״ע',
    'Noda BiYehuda II, Even HaEzer': 'נודע ביהודה תנינא אה״ע',
    'Noda BiYehuda II, Orach Chayim': 'נודע ביהודה תנינא או״ח',
    'Noda BiYehuda II, Yoreh Deah': 'נודע ביהודה תנינא יו״ד',
    'Noda BiYehudah I, Yoreh Deah': 'נודע ביהודה קמא יו״ד',
    "Peri Megadim on Yoreh De'ah, Mishbezot Zahav": 'פרי מגדים משבצות זהב יו״ד',
    'Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat': 'פתחי תשובה חו״מ',
    "Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah": 'פתחי תשובה יו״ד',
    "Rabbi Akiva Eiger on Shulchan Arukh, Yoreh De'ah": 'רבי עקיבא איגר יו״ד',
    'Ran on Rif, Megillah': 'ר״ן מגילה',
    'Rash MiShantz on Mishnah Mikvaot': 'ר״ש משאנץ מקוואות',
    'Rashi on Pesachim': 'רש״י פסחים',
    'Responsa Benei Banim, Volume I': 'שו״ת בני בנים א',
    "Responsa Chatam Sofer, Yoreh De'ah": 'שו״ת חתם סופר יו״ד',
    'Responsa of Rema': 'שו״ת הרמ״א',
    'Ritva on Megillah': 'ריטב״א מגילה',
    'Rosh on Gittin': 'רא״ש גיטין',
    'Sefer HaTashbetz, Part II': 'תשב״ץ ב',
    'Shulchan Arukh Kiphshuto, Yoreh Deah': 'שולחן ערוך כפשוטו יו״ד',
    "Siftei Kohen on Shulchan Arukh, Yoreh De'ah": 'ש״ך יו״ד',
    'Steinsaltz on Mishneh Torah, Fasts': 'שטיינזלץ הלכות תעניות',
    'Steinsaltz on Mishneh Torah, Mourning': 'שטיינזלץ הלכות אבל',
    'Teshuvot Maharit, II, Yoreh Deah': 'שו״ת מהרי״ט ב יו״ד',
    'Teshuvot Maharsham Volume II': 'שו״ת מהרש״ם ב',
    'Teshuvot Meshiv Davar, Volume I': 'שו״ת משיב דבר א',
    'Tosafot on Gittin': 'תוספות גיטין',
    "Tur, Yoreh De'ah": 'טור יו״ד',
    "Turei Zahav on Shulchan Arukh, Yoreh De'ah": 'ט״ז יו״ד',
    'Yachin on Mishnah Mikvaot': 'יכין מקוואות',
    'Yad Avraham on Shulchan Arukh, Yoreh Deah': 'יד אברהם יו״ד',
    'Yad Peshutah on Mishneh Torah, Rebels': 'יד פשוטה הלכות ממרים',
    'Yad Peshutah on Mishneh Torah, Torah Study': 'יד פשוטה הלכות תלמוד תורה',
    'שו״ת שיח נחום, כיבוס ורחיצה בימי בין המצרים, א. רחיצה, עמ׳': 'שו״ת שיח נחום, כיבוס ורחיצה בימי בין המצרים, א. רחיצה, עמ׳',
}

# Gallery titles and concise questions for each distinct pair or gap.
TITLES = {
    '37-3-gap': ('Inside the blisters', 'What distinguishes one blister from two when the contents and drainage are uncertain?', 'כיצד מבחינים בין בועה אחת לשתיים כשהתוכן ואופן השפיכה מסופקים?'),
    '98-2-gap': ('After the spill', 'Can an overall majority settle a mixture when the same-kind majority is unknown?', 'האם רוב היתר כללי מכריע כשאין ידיעה על רוב ממינו?'),
    '153-3-2-4': ('Two travelers on a slope', 'Which gloss describes the travelers’ positions when their circumstances overlap?', 'איזו הגהה מתארת את מקום ההולכים כששתי הנסיבות מצטרפות?'),
    '201-72-1-4': ('Where the water fell first', 'Do the first fall and the drawn water point to the same pool?', 'האם מקום הנפילה הראשונה והמקווה השאוב הם אותו מקווה?'),
    '201-72-2-4': ('The second fall', 'How does the time of discovery affect attribution to a defective pool?', 'כיצד מועד הידיעה משפיע על התלייה במקווה הפסול?'),
    '201-72-3-4': ('Forty se’ah', 'Does a pool with the full measure take precedence over one with drawn water?', 'האם תולים במקווה המלא לפני שתולים בשאוב?'),
    '218-1-2-4': ('A vow about wearing wool', 'Does a vow cover wearing wool if carrying it also caused distress?', 'האם נדר הצמר אוסר לבישה כשגם המשא גרם צער?'),
    '218-1-3-5': ('A burden of wool', 'Does a vow cover carrying wool if wearing it also caused distress?', 'האם הנדר אוסר משא צמר כשגם הלבישה גרמה צער?'),
    '227-1-5-6': ('Goods in high demand', 'Does the vow affect the price paid or the price charged for sought-after goods?', 'האם הנדר משנה את מחיר הקנייה או המכירה של סחורה מבוקשת?'),
    '227-1-8-9': ('A market without buyers', 'Who benefits from a discount on goods with few buyers?', 'מי נהנה מהנחה בסחורה שאין לה קונים?'),
    '246-14-1-2': ('The lesson or the urgent case', 'Which student goes first when the urgent question falls outside the lesson?', 'למי משיבים תחילה כשהשאלה הדחופה אינה בעניין השיעור?'),
    '246-14-1-3': ('A point of law', 'When midrash is the subject, can an unrelated legal question go first?', 'כשלומדים מדרש, האם שאלת הלכה אחרת קודמת?'),
    '246-14-1-4': ('Midrash during an aggadah lesson', 'Does a legal derivation interrupt a discussion of aggadah?', 'האם מפסיקים דיון באגדה בשביל שאלת מדרש הלכה?'),
    '246-14-1-5': ('Two versions of the lesson', 'Which comes first, a topical aggadah or an a fortiori argument?', 'מה קודם, אגדה בעניין השיעור או קל וחומר?'),
    '246-14-1-6': ('The analogy being taught', 'Can an a fortiori question interrupt a lesson on verbal analogy?', 'האם שאלת קל וחומר קודמת לגזרה השווה הנלמדת?'),
    '246-14-2-3': ('A ruling or its source', 'Who asks first if the student seeking a derivation needs an answer now?', 'למי משיבים תחילה אם דווקא מבקש הדרשה צריך הוראה מיד?'),
    '246-14-2-4': ('When a story matters', 'What if a practical decision depends on aggadah rather than midrash?', 'מה הדין כשהוראה למעשה תלויה דווקא בבירור האגדה?'),
    '246-14-2-5': ('An urgent story', 'Can practical need give aggadah priority over a theoretical argument?', 'האם צורך מעשי מקדים אגדה לקל וחומר עיוני?'),
    '246-14-2-6': ('An analogy for today', 'What takes priority when a verbal analogy has an immediate application?', 'למי משיבים תחילה כשגזרה שווה נדרשת למעשה מיד?'),
    '246-21-20-25': ('A scholar’s support', 'Can an elderly or ill scholar of means accept communal support?', 'האם חכם זקן או חולה בעל אמצעים רשאי לקבל תמיכה מהציבור?'),
    '246-22-1-5': ('A whisper in the synagogue', 'How do place and audible speech affect the promise of remembering?', 'מה מוסיפים מקום הלימוד והשמעת הקול להבטחת הזיכרון?'),
    '252-6-4-5': ('The captive in danger', 'How do the redemption clauses interact in immediate danger?', 'כיצד נפגשים דיני הפדיון כשיש סכנה מיידית לשבוי?'),
    '253-1-4-10': ('Fifty zuz in trade', 'How do invested capital and household goods affect eligibility for charity?', 'כיצד הון מסחרי וכלי בית משפיעים על הזכאות לצדקה?'),
    '267-80-10-11': ('The royal official', 'How does a condition of return affect the historical rule of release from enslavement?', 'מה השפעת תנאי ההחזרה על דין היציאה לחירות במכירה לאיש המלך?'),
    '268-10-1-3': ('Evidence of conversion', 'How do the readings distinguish proof of an earlier conversion from a new immersion?', 'כיצד מבחינים בין בירור גיור קודם לטבילה חדשה בפנינו?'),
    '354-1-4-6': ('A sage and a scholar', 'How do learning and the woman’s precedence interact in the order of burial?', 'כיצד מצטרפות מעלת החכמה וקדימת האשה בסדר הקבורה?'),
    '354-1-5-6': ('The scholar’s funeral', 'When does the scholar’s precedence coincide with the woman’s?', 'מתי קדימת תלמיד חכם וקדימת האשה מכוונות לאותה נפטרת?'),
    '367-4-3-8': ('Fringes at the cemetery', 'What if the fringes are hidden yet drag over a grave?', 'מה דין ציציות מכוסות הנגררות על קבר?'),
    '381-2-1-2': ('Two purposes for oil', 'What if a mourner applies oil both to clean and for pleasure?', 'מה דין אבל הסך להסרת זוהמה ולתענוג יחד?'),
}

CONTEXT = {
    37: ('Rema’s responsa explore hard growths, appearance and moisture. Absence of fluid alone cannot identify a hard growth, a branch already excluded from this gap.', 'Rema’s responsa', 'תשובות הרמ״א'),
    98: ('Chatam Sofer analyzes spilled broth and remaining meat separately. His ruling on that broth cannot settle every component or the rabbinic case tested here.', 'Chatam Sofer’s responsum', 'תשובת החתם סופר'),
}


def _ref(ref, table, responsa):
    work, detail = re.split(r' (?=\d)', ref, maxsplit=1)
    en = re.split(r', [א-ת]', ref)[0]
    if ref.startswith('שו״ת'):
        en = 'Siach Nachum, Washing during the Three Weeks, pp. 1–2'
    he = WORKS[work] + ' ' + detail.replace(', opening', ', פתיחה').replace(
        ', notes 69–74 and footnote 6', ', אותיות סט–עד והערה ו׳')
    he = re.sub(r'(\d)([ab])', lambda m: m[1] + (' ע״א' if m[2] == 'a' else ' ע״ב'), he)
    return dict(label=[en, he], url=table[ref]['url'], edition=table[ref]['edition'],
                responsum=ref in responsa)


def _example(panel, scoped=False):
    domain = panel['scoped' if scoped and 'scoped' in panel else 'original']
    if domain['opposed']:
        return domain['opposed'][0]['witness']
    rows = domain['witnesses'].values()
    return next(w[k] for k in ('leftOnly', 'rightOnly', 'both', 'withOther', 'neither')
                for w in rows if k in w)


def _flags(keys, assignment):
    return [assignment.get(k, False) if k != 'זוזים' else assignment.get(k, 0) >= 50 for k in keys]


def export():
    """Keep the two domains separate, especially the narrowed gaps."""
    base = _load('competition')
    more = _load('refinements')
    sources = [RULES, RULES / 'refinements']
    refs = {r['ref']: r for d in sources for r in _table(d, 'comparison-sources')}
    authors = {r['author']: r['name'] for d in sources for r in _table(d, 'authors')}
    responsa = {r['ref'] for r in _table(sources[1], 'responsa')}
    cases = []
    for id, x in base.items():
        y = more.get(id, {})
        s = x['siman']
        title, en, he = TITLES[id[3:]]
        keys = _keys(x, y)
        if 'זוזים' in keys:
            keys.append('זוזים≥200')
        labels = [[FACTS[k], k] if k != 'זוזים' else [FACTS[k], 'חמישים זוז לפחות']
                  for k in keys if k != 'זוזים≥200']
        if 'זוזים' in keys:
            labels.append(['Capital of at least two hundred zuz', 'מאתיים זוז לפחות'])
        panels = []
        for panel in (x, y):
            if not panel:
                continue
            readings = []
            for r in panel['readings']:
                a = r['author']
                readings.append(dict(author=a, name=[AUTHORS[a], authors[a]],
                                     note=[NOTES[id, a], r['note']], basis=r['basis'],
                                     left=r['left'], right=r['right'],
                                     refs=[_ref(ref, refs, responsa) for ref in r['refs']]))
            panels.append(dict(need=panel['need'], avoid=panel['avoid'], other=panel['other'],
                               readings=readings))
        related = []
        for r in y.get('related', []):
            note, name_en, name_he = CONTEXT[s]
            related.append(dict(name=[name_en, name_he], note=[note, r['note']],
                                refs=[_ref(ref, refs, responsa) for ref in r['refs']]))
        initial = _flags(keys, _example(x, scoped=True))
        example = _flags(keys, _example(y or x, scoped=True))
        if initial == example:
            others = x['original']['witnesses'].values()
            initial = next((v for g in others for fs in g.values()
                            for v in [_flags(keys, fs)] if v != example), initial)
        cases.append(dict(id=id, part='yd', s=s, k=x['seif'], title=[title, x['topic']],
                          question=[en, he], keys=keys, labels=labels, rows=x['rows'],
                          results=x['results'], issue=x['issue'], gap=x['kind'] == 'gap',
                          initial=initial, example=example, panels=panels, related=related))
    if len(cases) != 29 or sum(len(p['readings']) for c in cases for p in c['panels']) != 132:
        raise ValueError('Review Yoreh De’ah case and reading coverage')
    return cases
