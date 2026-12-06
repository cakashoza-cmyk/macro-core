"use strict";
/* South Gujarat sectors view. All numbers come from data/sectors.json (built by scripts/sectors.py from public sources).
   Text is assembled from fixed templates and fixed rules; no AI-written numbers. */
Object.assign(T.en, {
  tab_global: "Global forces", tab_sectors: "South Gujarat sectors",
  s_eyebrow: "Macro Core · South Gujarat · educational",
  s_title: "What is pushing South Gujarat's main industries",
  s_lede: "Five local industries, each with the few cost and demand forces behind it: which way each is moving, a simple cost-versus-selling-side reading, and honest 1-month ranges for key traded inputs.",
  s_notice: "These are <b>cost and demand drivers</b>: global raw-material prices, India's official wholesale price indices and export data. They are <b>not</b> Surat or Gujarat local selling prices, and they say nothing about any single firm's results.",
  s_updated: "Data refreshed {t} IST · every number shows its source and date",
  s_cards_h: "Sectors", s_cards_sub: "Tap a sector for the full detail: every driver, its measured link, likely ranges and what is Unknown.",
  s_open: "Open detail", s_back: "‹ All sectors",
  s_shape: "How it's shaping up",
  role_cost: "Cost", role_sell: "Selling side", role_context: "Context",
  s_costs: "Costs", s_sellside: "Selling side",
  s_unofficial: "unofficial feed", s_official: "official",
  s_drivers_h: "Drivers", s_drivers_sub: "State = the last 3 months' move compared with this driver's own normal 3-month swing (export data: 3 months vs the same 3 months a year earlier).",
  s_ranges_h: "Key traded prices: 1-month likely range", s_ranges_sub: "Centred on today's price, width from expected volatility, checked against history.",
  s_unknown_h: "Unknown, and why", s_rules_h: "The cost-vs-selling-side rule",
  s_link: "Measured link with {p}: {s}, r {r} ({n} months)",
  s_link_insuff: "Too little shared history to measure a link with {p} ({n} months).",
  s_link_none_series: "No free official selling-price series for this sector, so links are not measured.",
  s_short: "Short history: data starts {d}.",
  s_spliced: "Series joined by us: base 2011-12 index rescaled to base 2022-23 using {n} overlapping months (their monthly moves correlate {c}).",
  s_new_only: "Base 2022-23 series only, starts {d}.",
  calib_few: "Only about {n} separate months tested, too few to judge the range's honesty.",
  s_guj_h: "Gujarat-wide strip", s_guj_sub: "Shown only when a reliable free official feed exists.",
  s_method_h: "Sector method, sources and limits",
  s_old: "Latest official figure is from {d}; this data comes with a lag.",
  s_usdinr_note: "Up = weaker rupee",
  b_squeeze: "Margin squeeze", b_pressure: "Margin pressure", b_passthrough: "Costs passing through", b_supportive: "Supportive", b_balanced: "Balanced",
  b_softening: "Demand softening", b_relief_strong: "Margin relief", b_relief: "Margin relief", b_weak_cheap: "Cheaper inputs, softer prices", b_unknown: "Cost side Unknown",
  bs_squeeze: "Costs are rising while the selling side weakens: margin squeeze.",
  bs_pressure: "Costs are rising while the selling side is steady: margin pressure.",
  bs_passthrough: "Costs and the selling side are both rising, so higher costs are being passed on.",
  bs_supportive: "Costs are steady and the selling side is firming: supportive.",
  bs_balanced: "Costs and the selling side are both steady: balanced.",
  bs_softening: "Costs are steady but the selling side is softening.",
  bs_relief_strong: "Costs are easing and the selling side is firming: margin relief.",
  bs_relief: "Costs are easing and the selling side is steady: margin relief.",
  bs_weak_cheap: "Costs and the selling side are both easing: cheaper inputs, softer prices.",
  bs_unknown: "Cost side is Unknown (rough diamond prices are paid data); the selling side is {s}.",
  st_rising_l: "firming", st_easing_l: "weakening", st_steady_l: "steady", st_unknown_l: "Unknown",
  mv_rising: "Rising: {x}.", mv_easing: "Easing: {x}.", mv_none: "No main driver is moving more than usual.",
  s_rule_text: "Costs and Selling side are each scored from the sector's main (card) drivers in that group: Rising = +1, Steady = 0, Easing = −1. Average ≥ +0.34 → Rising, ≤ −0.34 → Easing, otherwise Steady. Context drivers (USD/INR, gold) are shown but not scored.",
});
Object.assign(T.gu, {
  tab_global: "વૈશ્વિક પરિબળો", tab_sectors: "દક્ષિણ ગુજરાતના ઉદ્યોગો",
  s_eyebrow: "મેક્રો કોર · દક્ષિણ ગુજરાત · માત્ર સમજ માટે",
  s_title: "દક્ષિણ ગુજરાતના મુખ્ય ઉદ્યોગોને શું હલાવે છે",
  s_lede: "પાંચ સ્થાનિક ઉદ્યોગો, દરેકની પાછળનાં થોડાં ખર્ચ અને માંગનાં પરિબળો: દરેક કઈ દિશામાં જાય છે, ખર્ચ સામે વેચાણ બાજુનું સરળ વાંચન, અને મુખ્ય કાચા માલની 1 મહિનાની પ્રામાણિક રેન્જ.",
  s_notice: "આ <b>ખર્ચ અને માંગનાં પરિબળો</b> છે: વૈશ્વિક કાચા માલના ભાવ, ભારતના સત્તાવાર જથ્થાબંધ ભાવ સૂચકાંક અને નિકાસ ડેટા. આ સુરત કે ગુજરાતના સ્થાનિક વેચાણ ભાવ <b>નથી</b>, અને કોઈ એક કંપનીનાં પરિણામ વિશે કશું કહેતા નથી.",
  s_updated: "ડેટા અપડેટ: {t} IST · દરેક આંકડા સાથે સ્ત્રોત અને તારીખ",
  s_cards_h: "ઉદ્યોગો", s_cards_sub: "સંપૂર્ણ વિગત માટે ઉદ્યોગ પર ટૅપ કરો: દરેક પરિબળ, માપેલ સંબંધ, સંભવિત રેન્જ અને શું અજ્ઞાત છે.",
  s_open: "વિગત જુઓ", s_back: "‹ બધા ઉદ્યોગો",
  s_shape: "હાલ ચિત્ર કેવું છે",
  role_cost: "ખર્ચ", role_sell: "વેચાણ બાજુ", role_context: "સંદર્ભ",
  s_costs: "ખર્ચ", s_sellside: "વેચાણ બાજુ",
  s_unofficial: "બિનસત્તાવાર ફીડ", s_official: "સત્તાવાર",
  s_drivers_h: "પરિબળો", s_drivers_sub: "સ્થિતિ = છેલ્લા 3 મહિનાનો ફેરફાર, તે પરિબળના સામાન્ય 3-મહિના ફેરફાર સામે (નિકાસ ડેટા: 3 મહિના, ગયા વર્ષના એ જ 3 મહિના સામે).",
  s_ranges_h: "મુખ્ય ભાવ: 1 મહિનાની સંભવિત રેન્જ", s_ranges_sub: "આજના ભાવની આસપાસ, અપેક્ષિત વધઘટ પરથી પહોળાઈ, ઇતિહાસ સામે ચકાસેલ.",
  s_unknown_h: "અજ્ઞાત, અને કેમ", s_rules_h: "ખર્ચ સામે વેચાણ બાજુનો નિયમ",
  s_link: "{p} સાથે માપેલ સંબંધ: {s}, r {r} ({n} મહિના)",
  s_link_insuff: "{p} સાથે સંબંધ માપવા પૂરતો સમાન ઇતિહાસ નથી ({n} મહિના).",
  s_link_none_series: "આ ઉદ્યોગ માટે મફત સત્તાવાર વેચાણ ભાવ શ્રેણી નથી, એટલે સંબંધ માપ્યો નથી.",
  s_short: "ટૂંકો ઇતિહાસ: ડેટા {d}થી.",
  s_spliced: "અમે જોડેલી શ્રેણી: 2011-12 બેઝ સૂચકાંકને {n} સમાન મહિનાના આધારે 2022-23 બેઝમાં ફેરવ્યો (માસિક ફેરફારનો કોરિલેશન {c}).",
  s_new_only: "માત્ર 2022-23 બેઝ શ્રેણી, {d}થી.",
  calib_few: "માત્ર લગભગ {n} અલગ મહિના ચકાસ્યા, રેન્જની પ્રામાણિકતા કહેવા માટે ઓછા.",
  s_guj_h: "સમગ્ર ગુજરાત", s_guj_sub: "ભરોસાપાત્ર મફત સત્તાવાર ફીડ હોય ત્યારે જ બતાવાશે.",
  s_method_h: "ઉદ્યોગ વિભાગની રીત, સ્ત્રોત અને મર્યાદાઓ",
  s_old: "છેલ્લો સત્તાવાર આંકડો {d}નો છે; આ ડેટા મોડો આવે છે.",
  s_usdinr_note: "ઉપર = રૂપિયો નબળો",
  b_squeeze: "માર્જિન દબાણ (તીવ્ર)", b_pressure: "માર્જિન દબાણ", b_passthrough: "ખર્ચ આગળ પસાર", b_supportive: "ટેકારૂપ", b_balanced: "સંતુલિત",
  b_softening: "માંગ નરમ", b_relief_strong: "માર્જિનમાં રાહત", b_relief: "માર્જિનમાં રાહત", b_weak_cheap: "સસ્તો કાચો માલ, નરમ ભાવ", b_unknown: "ખર્ચ બાજુ અજ્ઞાત",
  bs_squeeze: "ખર્ચ વધી રહ્યો છે અને વેચાણ બાજુ નબળી પડી રહી છે: માર્જિન પર તીવ્ર દબાણ.",
  bs_pressure: "ખર્ચ વધી રહ્યો છે અને વેચાણ બાજુ સ્થિર છે: માર્જિન પર દબાણ.",
  bs_passthrough: "ખર્ચ અને વેચાણ બાજુ બંને વધી રહ્યાં છે, એટલે વધેલો ખર્ચ આગળ પસાર થાય છે.",
  bs_supportive: "ખર્ચ સ્થિર છે અને વેચાણ બાજુ મજબૂત થઈ રહી છે: ટેકારૂપ.",
  bs_balanced: "ખર્ચ અને વેચાણ બાજુ બંને સ્થિર છે: સંતુલિત.",
  bs_softening: "ખર્ચ સ્થિર છે પણ વેચાણ બાજુ નરમ પડી રહી છે.",
  bs_relief_strong: "ખર્ચ ઘટી રહ્યો છે અને વેચાણ બાજુ મજબૂત થઈ રહી છે: માર્જિનમાં રાહત.",
  bs_relief: "ખર્ચ ઘટી રહ્યો છે અને વેચાણ બાજુ સ્થિર છે: માર્જિનમાં રાહત.",
  bs_weak_cheap: "ખર્ચ અને વેચાણ બાજુ બંને ઘટી રહ્યાં છે: સસ્તો કાચો માલ, નરમ ભાવ.",
  bs_unknown: "ખર્ચ બાજુ અજ્ઞાત છે (રફ હીરાના ભાવ પેઇડ ડેટા છે); વેચાણ બાજુ {s} છે.",
  st_rising_l: "મજબૂત", st_easing_l: "નબળી", st_steady_l: "સ્થિર", st_unknown_l: "અજ્ઞાત",
  mv_rising: "વધી રહ્યાં: {x}.", mv_easing: "ઘટી રહ્યાં: {x}.", mv_none: "કોઈ મુખ્ય પરિબળ સામાન્ય કરતાં વધુ હલતું નથી.",
  s_rule_text: "ખર્ચ અને વેચાણ બાજુ, બંનેને તે જૂથનાં મુખ્ય (કાર્ડ પરનાં) પરિબળો પરથી ગણાય છે: વધી રહ્યું = +1, સ્થિર = 0, ઘટી રહ્યું = −1. સરેરાશ ≥ +0.34 → વધી રહ્યું, ≤ −0.34 → ઘટી રહ્યું, બાકી સ્થિર. સંદર્ભ પરિબળો (USD/INR, સોનું) બતાવ્યાં છે પણ ગણ્યાં નથી.",
});
const SN = {
 textiles:{en:["Man-made fibre textiles","Surat weaving and processing"],gu:["માનવસર્જિત ફાઇબર ટેક્સટાઇલ","સુરત વીવિંગ અને પ્રોસેસિંગ"]},
 diamonds:{en:["Diamonds: natural and lab-grown","Surat cutting and polishing"],gu:["હીરા: કુદરતી અને લેબ-ગ્રોન","સુરત કટિંગ અને પોલિશિંગ"]},
 chemicals:{en:["Chemicals and dyes","Vapi, Ankleshwar, Dahej"],gu:["કેમિકલ્સ અને ડાઇઝ","વાપી, અંકલેશ્વર, દહેજ"]},
 steel:{en:["Steel and engineering","Hazira"],gu:["સ્ટીલ અને એન્જિનિયરિંગ","હજીરા"]},
 plastics:{en:["Plastics and petrochemicals","Hazira, Dahej"],gu:["પ્લાસ્ટિક અને પેટ્રોકેમિકલ્સ","હજીરા, દહેજ"]},
};
const SPN = {textiles:{en:"Indian fabric prices (WPI)",gu:"ભારતીય કાપડ ભાવ (WPI)"}, chemicals:{en:"Indian basic chemical prices (WPI)",gu:"ભારતીય બેઝિક કેમિકલ ભાવ (WPI)"},
 steel:{en:"Indian iron & steel prices (WPI)",gu:"ભારતીય લોખંડ-સ્ટીલ ભાવ (WPI)"}, plastics:{en:"Indian polymer prices (WPI)",gu:"ભારતીય પોલિમર ભાવ (WPI)"}};
const DNG = { // Gujarati driver names (English comes from the data file)
 yarn:"માનવસર્જિત ફાઇબર અને યાર્ન ભાવ (WPI)", pta:"PTA (પોલિએસ્ટર કાચો માલ)", meg:"MEG (પોલિએસ્ટર કાચો માલ)", cotton:"કપાસ (Cotlook A સૂચકાંક)",
 fabric:"કાપડ ભાવ, ભારત (WPI વીવિંગ)", crude:"ક્રૂડ ઓઇલ (બ્રેન્ટ)", pulp:"વુડ પલ્પ (વિસ્કોસ કાચા માલનો સંકેત)", usdinr:"USD/INR",
 cpd:"ભારતની કટ-પોલિશ્ડ હીરા નિકાસ", lgd:"ભારતની પોલિશ્ડ લેબ-ગ્રોન હીરા નિકાસ", ussent:"અમેરિકી ગ્રાહક વિશ્વાસ", gold:"સોનું (રૂપિયામાં)",
 benzene:"બેન્ઝીન (ડાઇ અને ઇન્ટરમીડિયેટ કાચો માલ)", methanol:"મિથેનોલ (સોલ્વન્ટ અને કાચો માલ)", chemwpi:"બેઝિક કેમિકલ ભાવ, ભારત (WPI)", china:"ચીનની ફેક્ટરી માંગ (કોપર સંકેત)",
 ironore:"આયર્ન ઓર (CFR ચીન)", cokcoal:"કોકિંગ કોલ (ડાલિયન)", hrc:"હોટ-રોલ્ડ કોઇલ, ચીન", steelwpi:"લોખંડ-સ્ટીલ ભાવ, ભારત (WPI)", rebar:"રીબાર, ચીન (બાંધકામ માંગ)", ironore_d:"આયર્ન ઓર (ડાલિયન, દૈનિક)",
 lldpe:"પોલિઇથિલીન (LLDPE), ચીન", pp:"પોલિપ્રોપિલીન (PP), ચીન", pvc:"PVC, ચીન", plasticwpi:"પોલિમર ભાવ, ભારત (WPI)",
};
const UNKG = {
 "Surat yarn and fabric selling prices":["સુરત યાર્ન અને કાપડના વેચાણ ભાવ","ગ્રેડ મુજબના સ્થાનિક ભાવ કોઈ સત્તાવાર સ્ત્રોત મફત પ્રકાશિત કરતું નથી."],
 "India textile & apparel exports":["ભારતની ટેક્સટાઇલ અને એપેરલ નિકાસ","વાણિજ્ય મંત્રાલયનું TradeStat ઇન્ટરેક્ટિવ પોર્ટલ છે, ભરોસાથી વાંચી શકાય તેવું મફત ડેટા ફીડ નથી."],
 "Rough and polished diamond price indices":["રફ અને પોલિશ્ડ હીરાના ભાવ સૂચકાંક","ઉદ્યોગના ભાવ સૂચકાંક (જેમ કે Rapaport, IDEX) પેઇડ છે, એટલે ખર્ચ બાજુ અજ્ઞાત છે."],
 "US jewellery-store sales":["અમેરિકામાં જ્વેલરી સ્ટોર વેચાણ","FRED પરની મફત US Census શ્રેણી 2021માં બંધ થઈ."],
 "Naphtha price":["નેફ્થા ભાવ","મફત સત્તાવાર નેફ્થા શ્રેણી નથી; નજીકના સંકેત તરીકે ક્રૂડ વાપર્યું છે."],
 "Dye and dye-intermediate prices":["ડાઇ અને ડાઇ-ઇન્ટરમીડિયેટ ભાવ","કોઈ સત્તાવાર સ્ત્રોત મફત પ્રકાશિત કરતું નથી."],
 "India chemical exports":["ભારતની કેમિકલ નિકાસ","વાણિજ્ય મંત્રાલયના TradeStat પાસે ભરોસાથી વાંચી શકાય તેવું મફત ડેટા ફીડ નથી."],
 "Indian HRC and rebar market prices":["ભારતમાં HRC અને રીબારના બજાર ભાવ","દૈનિક ભારતીય સ્ટીલ ભાવ પેઇડ સેવાઓ પ્રકાશિત કરે છે, મફત સત્તાવાર સ્ત્રોત નહીં."],
 "Coking coal, official benchmark":["કોકિંગ કોલ, સત્તાવાર બેન્ચમાર્ક","World Bank / IMF થર્મલ કોલ પ્રકાશિત કરે છે, કોકિંગ કોલ નહીં; તેના બદલે ડાલિયન ફ્યુચર્સ (બિનસત્તાવાર)."],
 "Indian polymer list prices":["ભારતીય પોલિમર લિસ્ટ ભાવ","ઉત્પાદકોની ભાવ યાદી મફત સત્તાવાર ડેટા શ્રેણી તરીકે પ્રકાશિત થતી નથી; ચીન ફ્યુચર્સ અને ભારતનો WPI વાપર્યા છે."],
 "Gujarat power demand":["ગુજરાતની વીજ માંગ","SLDC ગુજરાત દૈનિક રિપોર્ટ વેબ પેજ/PDF તરીકે આપે છે, સ્થિર ડેટા ફીડ નથી; હજુ જોડ્યું નથી."],
 "Gujarat GST collections":["ગુજરાત GST વસૂલાત","દર મહિને GST કાઉન્સિલ / CBIC ના PDFમાં; હજુ જોડ્યું નથી."],
 "Hazira / Dahej port cargo":["હજીરા / દહેજ બંદર કાર્ગો","ગુજરાત મેરીટાઇમ બોર્ડ PDF તરીકે મોડેથી પ્રકાશિત કરે છે; હજુ જોડ્યું નથી."],
};
let SDATA = null;
const dName = d => LANG === "gu" ? (DNG[d.id] || d.name) : d.name;
const roleTag = r => `<span class="role ${r}">${t("role_" + r)}</span>`;
const unkText = u => LANG === "gu" && UNKG[u.item] ? UNKG[u.item] : [u.item, u.why];

function sectorLine(s) {
  const k = s.balance || "unknown";
  const head = k === "unknown" ? t("bs_unknown", {s: t("st_" + (s.sell_state || "unknown") + "_l")}) : t("bs_" + k);
  const card = s.drivers.filter(d => d.card && d.value != null);
  const up = card.filter(d => d.state === "rising").map(dName), dn = card.filter(d => d.state === "easing").map(dName);
  const mv = [up.length ? t("mv_rising", {x: joinList(up)}) : "", dn.length ? t("mv_easing", {x: joinList(dn)}) : ""].filter(Boolean).join(" ") || t("mv_none");
  return [head, mv];
}
const sval = d => d.value == null ? t("unknown_v") : nf(d.value, d.dec ?? 2);
function drow(d) {
  return `<div class="drow">
    <div class="dn">${esc(dName(d))}<small>${roleTag(d.role)}${d.official ? "" : ` · ${t("s_unofficial")}`}${d.id === "usdinr" ? " · " + t("s_usdinr_note") : ""}</small></div>
    <div class="dsp">${sparkSVG(d.spark, d.state)}</div>
    <div class="dv">${sval(d)}<small>${esc(d.unit)} · ${fdate(d.as_of)}</small></div>
    <div class="dc">${chip(d.state || "unknown")}</div></div>`;
}
function scard(s) {
  const [nm, where] = (SN[s.id] || {})[LANG] || [s.name, s.where];
  const [head, mv] = sectorLine(s);
  return `<article class="card scard tone-${s.tone}">
    <a class="shead" href="#sector-${s.id}"><div><div class="pname">${esc(nm)}</div><div class="ptag">${esc(where)}</div></div>
      <span class="bal ${s.tone}">${esc(t("b_" + (s.balance || "unknown")))}</span></a>
    <div class="sline"><b>${t("s_shape")}:</b> ${esc(head)} <span>${esc(mv)}</span></div>
    <div class="cs"><span>${t("s_costs")} ${chip(s.cost_state)}</span><span>${t("s_sellside")} ${chip(s.sell_state)}</span></div>
    <div class="drows">${s.drivers.filter(d => d.card).map(drow).join("")}</div>
    <div class="dir">${t("no_dir")}</div>
    <a class="open" href="#sector-${s.id}">${t("s_open")} ›</a>
  </article>`;
}
function calibHTML(c) {
  if (!c || !c.all) return "";
  const a = c.all, h = a.h90;
  const verdict = a.n_indep < 24 ? t("calib_few", {n: a.n_indep}) : (h >= 85 && h <= 95 ? t("calib_good") : h < 85 ? t("calib_narrow") : t("calib_wide"));
  return `<div class="calib">${donut(a.h90)}<div>${t("calib_line", {y1: a.start.slice(0, 4), y2: a.end.slice(0, 4), h90: nf(a.h90, 0), h68: nf(a.h68, 0)})} ${esc(verdict)} <span style="color:var(--ink3)">${a.n_indep >= 24 ? t("calib_n", {n: a.n_indep}) : ""}${c.last5y ? " " + t("calib_5y", {h90: nf(c.last5y.h90, 0), h68: nf(c.last5y.h68, 0)}) : ""}</span></div></div>`;
}
function rcard(r) {
  const nm = LANG === "gu" ? (DNG[r.id] || r.name) : r.name, g = r.range, dec = r.dec ?? 2;
  if (r.value == null || !g) return `<article class="card pcard"><div class="pname">${esc(nm)}</div><div class="fval unk">${t("unknown_v")}</div></article>`;
  const swing = g.swing === "wider" ? t("swing_wider", {p: g.sigma_rank_5y}) : g.swing === "narrower" ? t("swing_narrower") : t("swing_normal");
  return `<article class="card pcard">
    <div class="phead"><div><div class="pname">${esc(nm)}</div><div class="ptag">${r.official ? t("s_official") : t("s_unofficial")}${r.short_history ? " · " + t("s_short", {d: fdate(r.short_history)}) : ""}</div></div>
      <div class="pval">${nf(r.value, dec)}<small>${esc(r.unit)} · ${fdate(r.as_of)}</small></div></div>
    ${fanSVG({id: r.id, spark: r.spark, range: g, dec})}
    <div class="ranges">
      <div class="rbox"><div class="k"><i style="background:var(--band68)"></i>${t("r68")}</div><div class="v">${nf(g.p68[0], dec)} – ${nf(g.p68[1], dec)}</div></div>
      <div class="rbox"><div class="k"><i style="background:var(--band90)"></i>${t("r90")}</div><div class="v">${nf(g.p90[0], dec)} – ${nf(g.p90[1], dec)}</div></div></div>
    <div class="dir">${t("no_dir")}</div>
    ${calibHTML(r.calib)}
    <details class="more"><summary>${t("vol_src")} ›</summary><p>${g.implied ? t("implied") : t("historical")}. ${esc(g.method)} ${esc(swing)}</p></details>
  </article>`;
}
function dcard(d, s) {
  const pn = SPN[s.id] ? SPN[s.id][LANG] : null;
  let link = "";
  if (d.link && pn) link = d.link.strength === "insufficient" ? t("s_link_insuff", {p: pn, n: d.link.n})
      : t("s_link", {p: pn, s: t("str_" + d.link.strength), r: (d.link.r > 0 ? "+" : "") + nf(d.link.r, 2), n: d.link.n});
  const sn = d.series_note ? (d.series_note.spliced ? t("s_spliced", {n: d.series_note.overlap_months, c: nf(d.series_note.overlap_corr, 2)}) : t("s_new_only", {d: fdate(d.series_note.start)})) : "";
  const ch = d.chg3m != null ? `${t("three_m")}: ${d.chg3m > 0 ? "+" : ""}${nf(d.chg3m, 1)} ${d.chg_unit === "pts" ? "pts" : (d.chg_unit || "%")}` : "";
  return `<article class="card fcard">
    <div class="fhead"><div class="fname">${esc(dName(d))}</div>${chip(d.state || "unknown")}</div>
    <div class="tags">${roleTag(d.role)}<span class="otag ${d.official ? "off" : "unoff"}">${d.official ? t("s_official") : t("s_unofficial")}</span>${d.id === "usdinr" ? `<span class="otag">${t("s_usdinr_note")}</span>` : ""}</div>
    ${d.value == null ? `<div class="fval unk">${t("unknown_v")}</div>` : `<div class="fval">${sval(d)}<small>${esc(d.unit)}</small></div>`}
    ${sparkSVG(d.spark, d.state)}
    ${link ? `<p class="fexp">${esc(link)}</p>` : ""}
    ${sn ? `<p class="fexp sm">${esc(sn)}</p>` : ""}
    ${d.short_history ? `<p class="fexp sm">${esc(t("s_short", {d: fdate(d.short_history)}))}</p>` : ""}
    ${d.stale ? `<div class="stale">${t("stale")}</div>` : ""}${d.state_note && d.as_of ? `<div class="src">${t("s_old", {d: fdate(d.as_of)})}</div>` : ""}
    <div class="src">${ch ? esc(ch) + " · " : ""}<a href="${esc(d.url)}" target="_blank" rel="noopener" title="${esc(d.source)}">${t("source")}</a>${d.as_of ? ` · ${t("as_of")} ${fdate(d.as_of)}` : ""}<br>${esc(d.source)}</div>
  </article>`;
}
function rulesTable() {
  const rows = [["rising","easing","squeeze"],["rising","steady","pressure"],["rising","rising","passthrough"],["steady","rising","supportive"],["steady","steady","balanced"],
    ["steady","easing","softening"],["easing","rising","relief_strong"],["easing","steady","relief"],["easing","easing","weak_cheap"]];
  return `<p>${esc(t("s_rule_text"))}</p><div class="tbl-wrap"><table class="rtbl"><tr><th>${t("s_costs")}</th><th>${t("s_sellside")}</th><th></th></tr>${rows.map(([c, s, b]) => `<tr><td>${chip(c)}</td><td>${chip(s)}</td><td>${esc(t("b_" + b))}</td></tr>`).join("")}</table></div>`;
}
function sectorsMethod() {
  const errs = Object.entries(SDATA.errors || {}).map(([k, v]) => `<li>${esc(k)}: could not refresh (${esc(v)})</li>`).join("");
  return `<p>Method notes are in English only.</p>
  <h4>What this section is</h4><p>For each industry we track a few drivers fixed in advance on economic grounds: raw-material costs, selling-side prices (India's official Wholesale Price Index sub-groups and China exchange prices for the same products) and demand (export data). They describe the environment the industry works in. They are not Surat or Gujarat local prices and not any firm's results.</p>
  <h4>Driver state</h4><p>Same rule as Global forces: the last 3 months' change (63 trading days for daily data) divided by the standard deviation of all 3-month changes over the last 10 years (or the available history). Above +0.5 Rising, below −0.5 Easing, else Steady. Export values (GJEPC) are seasonal, so for them we compare the latest 3 months with the same 3 months a year earlier: above +5% Rising, below −5% Easing.</p>
  <h4>Cost vs selling side</h4>${rulesTable()}
  <h4>Measured links</h4><p>Where an official Indian price series for the sector exists (WPI sub-group), each driver's monthly change is correlated with that series over the last 60 complete months (at least 30 required): |r| ≥ 0.5 strong, 0.3–0.5 moderate, 0.2–0.3 weak, below 0.2 no clear link. Correlation is not proof of cause. Diamonds have no free official price series, so no links are measured there.</p>
  <h4>WPI series</h4><p>WPI from the Office of the Economic Adviser via MoSPI's eSankhyiki API. The current base (2022-23) starts April 2023. Where the old base (2011-12) has the same sub-group and the two moved together closely in their overlap (monthly-change correlation at least 0.7), we join them by rescaling the old index with the average ratio over the overlap months; otherwise we use only the new series. Steel uses only the new series (the old base groups steel differently) and the weaving index only the new series (overlap correlation too low).</p>
  <h4>Likely ranges</h4><p>Same method and back-test as Global forces: centred on today's price, width from the last 63 trading days' volatility (options-implied for gold and crude), checked on every past day against the price 21 trading days later. Prices from exchange futures are rolling main contracts (unofficial Sina Finance feed), so roll days add noise. When fewer than 24 separate months could be tested, we say the result is too thin to judge.</p>
  <h4>Direction</h4><p>No up/down call is shown for any sector. None has passed an out-of-sample back-test.</p>
  <h4>Diamonds data</h4><p>GJEPC monthly export reports (public PDFs). We read the stated month value and the same month a year earlier; the later-quoted (reconciled) figure wins. GJEPC blocks many cloud servers, so parsed reports are cached and new reports may arrive a few days late.</p>
  ${errs ? `<h4>Refresh problems today</h4><ul>${errs}</ul>` : ""}
  <p>Code and data: <a href="https://github.com/cakashoza-cmyk/macro-core" target="_blank" rel="noopener">github.com/cakashoza-cmyk/macro-core</a></p>`;
}
function renderSectorList(v) {
  v.innerHTML = `<section class="hero"><p class="eyebrow">${t("s_eyebrow")}</p><h1>${t("s_title")}</h1><p class="lede">${t("s_lede")}</p>
     <p class="meta">${t("s_updated", {t: SDATA.generated_ist})}</p></section>
   <div class="notice card">${t("s_notice")}</div>
   <section><div class="sec-head"><h2>${t("s_cards_h")}</h2><p>${t("s_cards_sub")}</p></div>
     <div class="grid sectors">${SDATA.sectors.map(scard).join("")}</div></section>
   <section><div class="sec-head"><h2>${t("s_guj_h")}</h2><p>${t("s_guj_sub")}</p></div>
     <div class="guj">${SDATA.gujarat.map(g => { const [a, b] = unkText({item: g.name, why: g.why}); return `<div class="card gitem"><div class="fhead"><div class="fname">${esc(a)}</div>${chip("unknown")}</div><p class="fexp sm">${esc(b)}</p></div>`; }).join("")}</div></section>
   <section class="card method"><details><summary>${t("s_method_h")}</summary><div>${sectorsMethod()}</div></details></section>`;
}
function renderSectorDetail(v, s) {
  const [nm, where] = (SN[s.id] || {})[LANG] || [s.name, s.where];
  const [head, mv] = sectorLine(s);
  const pn = SPN[s.id] ? SPN[s.id][LANG] : null;
  v.innerHTML = `<section class="hero"><p class="eyebrow"><a href="#sectors">${t("s_back")}</a></p><h1>${esc(nm)}</h1><p class="lede">${esc(where)}</p>
     <p class="meta">${t("s_updated", {t: SDATA.generated_ist})}</p></section>
   <section class="shape card"><h3>${t("s_shape")}</h3><p class="sum">${esc(head)}</p><p class="sum2">${esc(mv)}</p>
     <div class="cs big"><span>${t("s_costs")} ${chip(s.cost_state)}</span><span>${t("s_sellside")} ${chip(s.sell_state)}</span><span class="bal ${s.tone}">${esc(t("b_" + (s.balance || "unknown")))}</span></div>
     <p class="note">${t("s_notice")} ${t("no_dir")}</p></section>
   <section><div class="sec-head"><h2>${t("s_drivers_h")}</h2><p>${t("s_drivers_sub")}</p></div>
     ${pn ? "" : `<p class="fexp" style="margin:-4px 0 12px">${t("s_link_none_series")}</p>`}
     <div class="grid forces">${s.drivers.map(d => dcard(d, s)).join("")}</div></section>
   <section><div class="sec-head"><h2>${t("s_ranges_h")}</h2><p>${t("s_ranges_sub")}</p></div>
     <div class="grid products">${s.ranges.map(rcard).join("")}</div></section>
   <section><div class="sec-head"><h2>${t("s_unknown_h")}</h2></div>
     <div class="guj">${s.unknown.map(u => { const [a, b] = unkText(u); return `<div class="card gitem"><div class="fhead"><div class="fname">${esc(a)}</div>${chip("unknown")}</div><p class="fexp sm">${esc(b)}</p></div>`; }).join("")}</div></section>
   <section class="card method"><details><summary>${t("s_rules_h")}</summary><div>${rulesTable()}</div></details></section>
   <p><a href="#sectors">${t("s_back")}</a></p>`;
}
let LAST_VIEW = null;
function route() {
  const h = location.hash || "";
  const isS = h === "#sectors" || h.startsWith("#sector-");
  const isP = h === "#parity" || h.startsWith("#par-");
  const isC = h === "#credit" || h.startsWith("#cr-");
  const isG = !isS && !isP && !isC;
  $("#view-global").hidden = !isG; $("#view-sectors").hidden = !isS;
  const vp = $("#view-parity"); if (vp) vp.hidden = !isP;
  const vc = $("#view-credit"); if (vc) vc.hidden = !isC;
  [["#tab-global", isG], ["#tab-sectors", isS], ["#tab-parity", isP], ["#tab-credit", isC]].forEach(([id, on]) => { const el = $(id); if (el) { el.classList.toggle("on", on); el.setAttribute("aria-selected", String(on)); } });
  try { window.renderSectorsView(); } catch (e) { console.error(e); }
  try { if (window.renderParityView) window.renderParityView(); } catch (e) { console.error(e); }
  try { if (window.renderCreditView) window.renderCreditView(); } catch (e) { console.error(e); }
  const view = isG ? "global" : isP ? "parity" : isC ? "credit" : h;
  if (view !== LAST_VIEW) {
    if (isG && h.startsWith("#p-") && document.getElementById(h.slice(1))) document.getElementById(h.slice(1)).scrollIntoView();
    else if (LAST_VIEW !== null) window.scrollTo(0, 0);
    LAST_VIEW = view;
  }
}
window.renderSectorsView = function () {
  const v = $("#view-sectors"); if (!v || v.hidden) return;
  if (!SDATA) { v.innerHTML = `<section class="hero"><p class="meta">…</p></section>`; return; }
  const h = location.hash || "";
  const s = h.startsWith("#sector-") ? SDATA.sectors.find(x => x.id === h.slice(8)) : null;
  if (s) renderSectorDetail(v, s); else renderSectorList(v);
};
window.addEventListener("hashchange", route);
renderStatic(); route();
fetch("data/sectors.json?v=" + Date.now()).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(d => { SDATA = d; window.renderSectorsView(); })
  .catch(e => { const v = $("#view-sectors"); if (v) v.innerHTML = `<section class="hero"><p class="sum">Sector data could not be loaded (${esc(e.message)}). Please refresh.</p></section>`; });
