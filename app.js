"use strict";
/* Macro Core front end. All numbers come from data/core.json (built by scripts/fetch.py from public sources).
   Text is assembled from fixed templates; no AI-written numbers. */
const T = {
 en: {
  eyebrow: "Macro Core · educational",
  title: "The few forces that move most prices, in one view",
  lede: "Gold, the dollar, crude and yarn costs all answer to the same handful of global forces. See which way each is moving, how strongly it has pushed each price, and the range prices usually stay within over a month.",
  updated: "Data refreshed {t} IST · every number shows its source and date",
  shape_h: "How it's shaping up",
  shape_note: "Built from fixed rules on the data below. It describes how the forces line up today. It is not a forecast and not advice.",
  forces_h: "Core forces", forces_sub: "State = the last 3 months' move compared with this force's own normal 3-month swing.",
  products_h: "What it means for prices", products_sub: "Measured links from 5 years of monthly data, plus a 1-month likely range checked against history.",
  rising: "Rising", easing: "Easing", steady: "Steady", unknown: "Unknown",
  leg_rising: "Rising: moved up more than usual in 3 months", leg_easing: "Easing: moved down more than usual", leg_steady: "Steady: within its normal swing",
  three_m: "3-month change", source: "Source", as_of: "as of", stale: "Could not refresh today, showing the last good value",
  old_data: "Latest official figure is from {d}; official data comes with a lag.",
  r68: "68% likely range", r90: "90% likely range", in1m: "in about 1 month",
  today: "Today", plus1m: "+1 month",
  calib_line: "Back-test {y1}–{y2}: our 90% ranges held <b>{h90}%</b> of the time and 68% ranges <b>{h68}%</b>.",
  calib_good: "Close to target, so the ranges have been honest.",
  calib_narrow: "A bit below target: real moves have sometimes been bigger than the range.",
  calib_wide: "Above target: the ranges have been a bit too wide.",
  calib_n: "About {n} separate months tested.",
  calib_5y: "Last 5 years: 90% held {h90}%, 68% held {h68}%.",
  no_dir: "No reliable direction signal. The range is centred on today's price.",
  drivers_h: "What has pushed it (last 5 years)", drivers_more: "How to read this",
  drivers_help: "Bar = how closely this price has moved with each force, month by month, over the last 5 years (correlation). Green, right side: they usually move the same way. Red, left side: they usually move opposite ways. \"Pushing now\" combines that link with the force's current state. A link is not proof of cause.",
  str_strong: "strong link", str_moderate: "moderate link", str_weak: "weak link", str_none: "no clear link",
  push_up: "▲ pushing up", push_down: "▼ pushing down", push_none: "not pushing",
  vol_src: "Range method", implied: "market-implied", historical: "historical",
  swing_wider: "Expected swing is wider than usual (higher than {p}% of the last 5 years).",
  swing_narrower: "Expected swing is narrower than usual.",
  swing_normal: "Expected swing is about normal for the last 5 years.",
  method_h: "Method, sources and limits",
  disclaimer: "Educational information only. Not investment, trading or business advice, and not a recommendation to buy or sell anything. Ranges describe how much prices have usually moved; they are not targets. Data can be delayed or wrong; check official sources before acting.",
  gu_note: "Gujarati text is a draft awaiting proofreading.",
  foot_small: "Built only from free public data (FRED / US Federal Reserve, US EIA, BLS, CBOE, OECD, IMF, ECB, RBI, MoSPI/Office of the Economic Adviser WPI, GJEPC, World Bank Pink Sheet, exchange quotes). No logins, no paid feeds, no AI-generated numbers. Gaps are shown as Unknown.",
  unknown_v: "Unknown",
  lean_up: "forces lean upward", lean_down: "forces lean downward", lean_mixed: "mixed push", lean_none: "no strong push",
  lean_up_inr: "forces lean upward (weaker rupee)", lean_down_inr: "forces lean downward (stronger rupee)",
  sum_states: "Right now {list}.",
  sum_join_and: " and ", sum_rising: "{x} {is} rising", sum_easing: "{x} {is} easing", sum_steady: "{x} {is} steady",
  is1: "is", is2: "are",
  sum_prod: "By the measured links: {list}.",
  sum_vol: "{x}'s expected 1-month swing is wider than usual.",
  sum_unknown: "India banking liquidity is Unknown (no reliable free feed yet).",
  sum_end: "This is how the forces line up, not a forecast.",
  tile_wide: "Swing wider than usual", tile_none: "No force pushing strongly right now",
 },
 gu: {
  eyebrow: "મેક્રો કોર · માત્ર સમજ માટે",
  title: "મોટા ભાગના ભાવ હલાવતાં થોડાં મુખ્ય પરિબળો, એક જ નજરે",
  lede: "સોનું, ડોલર, ક્રૂડ અને યાર્નનો ખર્ચ, બધું થોડાં જ વૈશ્વિક પરિબળો પર ચાલે છે. દરેક પરિબળ કઈ દિશામાં જાય છે, તેણે દરેક ભાવને કેટલો ધક્કો આપ્યો છે, અને એક મહિનામાં ભાવ સામાન્ય રીતે કઈ રેન્જમાં રહે છે તે જુઓ.",
  updated: "ડેટા અપડેટ: {t} IST · દરેક આંકડા સાથે સ્ત્રોત અને તારીખ",
  shape_h: "હાલ ચિત્ર કેવું છે",
  shape_note: "નીચેના ડેટા પર નક્કી નિયમોથી બનાવેલ. આજે પરિબળો કેવી રીતે ગોઠવાયાં છે તે બતાવે છે. આ આગાહી કે સલાહ નથી.",
  forces_h: "મુખ્ય પરિબળો", forces_sub: "સ્થિતિ = છેલ્લા 3 મહિનાનો ફેરફાર, તે પરિબળના સામાન્ય 3-મહિના ફેરફાર સામે.",
  products_h: "ભાવ પર શું અસર", products_sub: "5 વર્ષના માસિક ડેટામાંથી માપેલ સંબંધ, અને ઇતિહાસ સામે ચકાસેલ 1 મહિનાની સંભવિત રેન્જ.",
  rising: "વધી રહ્યું", easing: "ઘટી રહ્યું", steady: "સ્થિર", unknown: "અજ્ઞાત",
  leg_rising: "વધી રહ્યું: 3 મહિનામાં સામાન્ય કરતાં વધુ વધ્યું", leg_easing: "ઘટી રહ્યું: સામાન્ય કરતાં વધુ ઘટ્યું", leg_steady: "સ્થિર: સામાન્ય રેન્જમાં",
  three_m: "3 મહિનાનો ફેરફાર", source: "સ્ત્રોત", as_of: "તારીખ", stale: "આજે અપડેટ ન થયું, છેલ્લો સાચો આંકડો બતાવ્યો છે",
  old_data: "છેલ્લો સત્તાવાર આંકડો {d}નો છે; સત્તાવાર ડેટા મોડો આવે છે.",
  r68: "68% સંભવિત રેન્જ", r90: "90% સંભવિત રેન્જ", in1m: "લગભગ 1 મહિનામાં",
  today: "આજે", plus1m: "+1 મહિનો",
  calib_line: "બેક-ટેસ્ટ {y1}–{y2}: અમારી 90% રેન્જ <b>{h90}%</b> વખત સાચી પડી અને 68% રેન્જ <b>{h68}%</b> વખત.",
  calib_good: "લક્ષ્યની નજીક, એટલે રેન્જ પ્રામાણિક રહી છે.",
  calib_narrow: "લક્ષ્યથી થોડું ઓછું: ક્યારેક ભાવ રેન્જ કરતાં વધુ હલ્યા છે.",
  calib_wide: "લક્ષ્યથી વધુ: રેન્જ થોડી વધારે પહોળી રહી છે.",
  calib_n: "લગભગ {n} અલગ મહિના ચકાસ્યા.",
  calib_5y: "છેલ્લાં 5 વર્ષ: 90% રેન્જ {h90}%, 68% રેન્જ {h68}% સાચી.",
  no_dir: "દિશાનો કોઈ ભરોસાપાત્ર સંકેત નથી. રેન્જ આજના ભાવની આસપાસ છે.",
  drivers_h: "કોણે ધક્કો આપ્યો (છેલ્લાં 5 વર્ષ)", drivers_more: "આ કેવી રીતે વાંચવું",
  drivers_help: "પટ્ટી = છેલ્લાં 5 વર્ષમાં, મહિને-મહિને આ ભાવ દરેક પરિબળ સાથે કેટલો સાથે ચાલ્યો (કોરિલેશન). લીલી, જમણી બાજુ: સામાન્ય રીતે એક જ દિશામાં. લાલ, ડાબી બાજુ: સામાન્ય રીતે ઊલટી દિશામાં. \"હાલ ધક્કો\" એ સંબંધ અને પરિબળની હાલની સ્થિતિ જોડીને છે. સંબંધ એટલે કારણ સાબિત નથી.",
  str_strong: "મજબૂત સંબંધ", str_moderate: "મધ્યમ સંબંધ", str_weak: "નબળો સંબંધ", str_none: "સ્પષ્ટ સંબંધ નથી",
  push_up: "▲ ઉપર ધક્કો", push_down: "▼ નીચે ધક્કો", push_none: "ધક્કો નથી",
  vol_src: "રેન્જની રીત", implied: "માર્કેટ-આધારિત", historical: "ઐતિહાસિક",
  swing_wider: "અપેક્ષિત વધઘટ સામાન્ય કરતાં વધુ છે (છેલ્લાં 5 વર્ષના {p}% સમય કરતાં વધુ).",
  swing_narrower: "અપેક્ષિત વધઘટ સામાન્ય કરતાં ઓછી છે.",
  swing_normal: "અપેક્ષિત વધઘટ છેલ્લાં 5 વર્ષ મુજબ સામાન્ય છે.",
  method_h: "રીત, સ્ત્રોત અને મર્યાદાઓ",
  disclaimer: "માત્ર શૈક્ષણિક માહિતી. રોકાણ, ટ્રેડિંગ કે ધંધાની સલાહ નથી, અને કંઈ ખરીદવા કે વેચવાની ભલામણ નથી. રેન્જ બતાવે છે કે ભાવ સામાન્ય રીતે કેટલા હલ્યા છે; તે ટાર્ગેટ નથી. ડેટા મોડો કે ખોટો હોઈ શકે; નિર્ણય પહેલાં સત્તાવાર સ્ત્રોત તપાસો.",
  gu_note: "ગુજરાતી લખાણ ડ્રાફ્ટ છે, પ્રૂફરીડિંગ બાકી છે.",
  foot_small: "માત્ર મફત જાહેર ડેટા પરથી બનાવેલ (FRED / US Federal Reserve, US EIA, BLS, CBOE, OECD, IMF, ECB, RBI, MoSPI WPI, GJEPC, World Bank Pink Sheet, એક્સચેન્જ ભાવ). કોઈ લોગિન નહીં, પેઇડ ફીડ નહીં, AI-બનાવેલા આંકડા નહીં. ખૂટતો ડેટા 'અજ્ઞાત' તરીકે બતાવ્યો છે.",
  unknown_v: "અજ્ઞાત",
  lean_up: "પરિબળો ઉપર તરફ", lean_down: "પરિબળો નીચે તરફ", lean_mixed: "મિશ્ર ધક્કો", lean_none: "મજબૂત ધક્કો નથી",
  lean_up_inr: "પરિબળો ઉપર તરફ (રૂપિયો નબળો)", lean_down_inr: "પરિબળો નીચે તરફ (રૂપિયો મજબૂત)",
  sum_states: "હાલ {list}.",
  sum_join_and: " અને ", sum_rising: "{x} વધી રહ્યાં છે", sum_easing: "{x} ઘટી રહ્યાં છે", sum_steady: "{x} સ્થિર છે",
  is1: "", is2: "",
  sum_prod: "માપેલ સંબંધ મુજબ: {list}.",
  sum_vol: "{x}ની અપેક્ષિત 1-મહિના વધઘટ સામાન્ય કરતાં વધુ છે.",
  sum_unknown: "ભારતની બેન્કિંગ લિક્વિડિટી અજ્ઞાત છે (હજુ ભરોસાપાત્ર મફત ફીડ નથી).",
  sum_end: "આ પરિબળોની હાલની ગોઠવણી છે, આગાહી નથી.",
  tile_wide: "વધઘટ સામાન્ય કરતાં વધુ", tile_none: "હાલ કોઈ પરિબળ મજબૂત ધક્કો નથી આપતું",
 }
};
const FN = { // force display names + short names (for summary)
 dollar: {en:["US dollar strength","the dollar"], gu:["અમેરિકી ડોલરની મજબૂતી","ડોલર"]},
 crude: {en:["Crude oil (Brent)","crude oil"], gu:["ક્રૂડ ઓઇલ (બ્રેન્ટ)","ક્રૂડ ઓઇલ"]},
 usrates: {en:["US interest rates (10-yr)","US rates"], gu:["અમેરિકી વ્યાજ દર (10 વર્ષ)","અમેરિકી વ્યાજ દર"]},
 inrates: {en:["India interest rates (10-yr G-sec)","Indian rates"], gu:["ભારતીય વ્યાજ દર (10 વર્ષ G-sec)","ભારતીય વ્યાજ દર"]},
 usinfl: {en:["US inflation","US inflation"], gu:["અમેરિકી મોંઘવારી","અમેરિકી મોંઘવારી"]},
 ininfl: {en:["India inflation","Indian inflation"], gu:["ભારતીય મોંઘવારી","ભારતીય મોંઘવારી"]},
 china: {en:["China demand (copper proxy)","copper (China demand)"], gu:["ચીનની માંગ (કોપર સંકેત)","કોપર (ચીનની માંગ)"]},
 risk: {en:["Global risk mood (VIX)","market fear (VIX)"], gu:["વૈશ્વિક જોખમ મૂડ (VIX)","બજારનો ડર (VIX)"]},
 inliq: {en:["India banking liquidity","India liquidity"], gu:["ભારતની બેન્કિંગ લિક્વિડિટી","ભારતની લિક્વિડિટી"]},
};
const FX = { // one-line meaning by state
 dollar:{en:{rising:"A stronger dollar usually weighs on the rupee and on gold's dollar price.",easing:"A softer dollar usually eases pressure on the rupee and supports gold.",steady:"The dollar is moving within its normal range."},
         gu:{rising:"મજબૂત ડોલર સામાન્ય રીતે રૂપિયા અને સોનાના ડોલર ભાવ પર દબાણ લાવે છે.",easing:"નરમ ડોલર સામાન્ય રીતે રૂપિયા પરનું દબાણ ઘટાડે છે અને સોનાને ટેકો આપે છે.",steady:"ડોલર તેની સામાન્ય રેન્જમાં ચાલે છે."}},
 crude:{en:{rising:"Costlier oil raises India's import bill and polyester raw-material costs.",easing:"Cheaper oil eases India's import bill and polyester raw-material costs.",steady:"Oil is moving within its normal range."},
        gu:{rising:"મોંઘું ક્રૂડ ભારતનું આયાત બિલ અને પોલિએસ્ટર કાચા માલનો ખર્ચ વધારે છે.",easing:"સસ્તું ક્રૂડ ભારતનું આયાત બિલ અને પોલિએસ્ટર કાચા માલનો ખર્ચ ઘટાડે છે.",steady:"ક્રૂડ તેની સામાન્ય રેન્જમાં ચાલે છે."}},
 usrates:{en:{rising:"Higher US yields pull money towards the dollar and away from gold and emerging markets.",easing:"Lower US yields tend to help gold and emerging-market currencies.",steady:"US yields are within their normal swing."},
          gu:{rising:"ઊંચા અમેરિકી યીલ્ડ પૈસા ડોલર તરફ ખેંચે છે, સોના અને ઊભરતાં બજારોથી દૂર.",easing:"નીચા અમેરિકી યીલ્ડ સામાન્ય રીતે સોના અને ઊભરતાં બજારોની કરન્સીને મદદ કરે છે.",steady:"અમેરિકી યીલ્ડ સામાન્ય રેન્જમાં છે."}},
 inrates:{en:{rising:"Higher Indian yields mean costlier loans over time; they can also draw foreign money into bonds.",easing:"Lower Indian yields mean cheaper credit over time.",steady:"Indian yields are within their normal swing."},
          gu:{rising:"ઊંચા ભારતીય યીલ્ડ એટલે સમય જતાં મોંઘી લોન; વિદેશી પૈસા બોન્ડમાં પણ આવી શકે.",easing:"નીચા ભારતીય યીલ્ડ એટલે સમય જતાં સસ્તી લોન.",steady:"ભારતીય યીલ્ડ સામાન્ય રેન્જમાં છે."}},
 usinfl:{en:{rising:"Rising US prices make Fed rate cuts less likely, which tends to keep the dollar firm.",easing:"Cooling US prices give the Fed room to cut rates.",steady:"US inflation is moving within its normal range."},
         gu:{rising:"અમેરિકામાં વધતા ભાવથી ફેડ દર ઘટાડે તેવી શક્યતા ઘટે છે, જે ડોલરને મજબૂત રાખે છે.",easing:"અમેરિકામાં ઠંડા પડતા ભાવથી ફેડને દર ઘટાડવાની જગ્યા મળે છે.",steady:"અમેરિકી મોંઘવારી સામાન્ય રેન્જમાં છે."}},
 ininfl:{en:{rising:"Rising Indian prices squeeze margins and keep the RBI cautious on rates.",easing:"Cooling Indian prices give the RBI room on rates.",steady:"Indian inflation is moving within its normal range."},
         gu:{rising:"ભારતમાં વધતા ભાવ માર્જિન દબાવે છે અને RBIને દર બાબતે સાવચેત રાખે છે.",easing:"ભારતમાં ઠંડા પડતા ભાવથી RBIને દર બાબતે જગ્યા મળે છે.",steady:"ભારતીય મોંઘવારી સામાન્ય રેન્જમાં છે."}},
 china:{en:{rising:"Firmer copper suggests healthier factory demand, much of it from China.",easing:"Softer copper suggests weaker factory demand, much of it from China.",steady:"Copper, a China-demand proxy, is within its normal swing."},
        gu:{rising:"મજબૂત કોપર ભાવ ફેક્ટરીઓની સારી માંગ સૂચવે છે, મોટો હિસ્સો ચીનનો.",easing:"નરમ કોપર ભાવ ફેક્ટરીઓની નબળી માંગ સૂચવે છે, મોટો હિસ્સો ચીનનો.",steady:"કોપર (ચીનની માંગનો સંકેત) સામાન્ય રેન્જમાં છે."}},
 risk:{en:{rising:"More fear in markets: money often runs to the dollar and gold.",easing:"Calmer markets: investors are taking more risk.",steady:"Market mood is about normal."},
       gu:{rising:"બજારમાં ડર વધ્યો: પૈસા ઘણીવાર ડોલર અને સોના તરફ જાય છે.",easing:"બજાર શાંત: રોકાણકારો વધુ જોખમ લે છે.",steady:"બજારનો મૂડ લગભગ સામાન્ય છે."}},
 inliq:{en:{unknown:"No free, reliable daily feed for this yet, so we show it as Unknown rather than guess."},
        gu:{unknown:"આ માટે હજુ મફત, ભરોસાપાત્ર દૈનિક ફીડ નથી, એટલે અનુમાન કરવાને બદલે 'અજ્ઞાત' બતાવ્યું છે."}},
};
const PN = {
 gold:{en:["Gold in rupees","International price × USD/INR. Excludes import duty and GST."],gu:["સોનું (રૂપિયામાં)","આંતરરાષ્ટ્રીય ભાવ × USD/INR. આયાત ડ્યૂટી અને GST સિવાય."]},
 usdinr:{en:["US dollar in rupees","USD/INR reference rate. Up = weaker rupee."],gu:["ડોલર સામે રૂપિયો","USD/INR રેફરન્સ રેટ. ઉપર = રૂપિયો નબળો."]},
 pta:{en:["Polyester yarn cost chain: PTA","Main raw material for polyester yarn. A cost driver, not the Surat yarn selling price."],gu:["પોલિએસ્ટર યાર્ન ખર્ચ: PTA","પોલિએસ્ટર યાર્નનો મુખ્ય કાચો માલ. ખર્ચનું પરિબળ, સુરતનો યાર્ન વેચાણ ભાવ નથી."]},
 crude:{en:["Crude oil (Brent)","Feeds fuel costs and the whole polyester chain."],gu:["ક્રૂડ ઓઇલ (બ્રેન્ટ)","ઇંધણ ખર્ચ અને આખી પોલિએસ્ટર ચેઇનને અસર કરે છે."]},
};
const UNIT = {gold:{en:"₹ per 10 g",gu:"₹ પ્રતિ 10 ગ્રામ"},usdinr:{en:"₹ per US$",gu:"₹ પ્રતિ US$"},pta:{en:"CNY per tonne",gu:"CNY પ્રતિ ટન"},crude:{en:"US$ per barrel",gu:"US$ પ્રતિ બેરલ"}};
const PDEC = {gold:0, usdinr:2, pta:0, crude:1};
const FDEC = {dollar:1, crude:1, usrates:2, inrates:2, usinfl:1, ininfl:1, china:0, risk:1};
const FUNIT = {dollar:"index", crude:"$/bbl", usrates:"%", inrates:"%", usinfl:"% y/y", ininfl:"% y/y", china:"$/t", risk:""};

let LANG = (document.documentElement.lang === "gu") ? "gu" : "en";
let DATA = null;
const $ = (s, el = document) => el.querySelector(s);
const t = (k, v = {}) => (T[LANG][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nf = (v, d) => (v == null || !isFinite(v)) ? t("unknown_v") : Number(v).toLocaleString("en-IN", {minimumFractionDigits: d, maximumFractionDigits: d});
const fdate = s => { if (!s) return t("unknown_v"); const d = new Date(s + "T00:00:00"); return d.toLocaleDateString(LANG === "gu" ? "gu-IN" : "en-GB", {day:"numeric", month:"short", year:"numeric"}); };
const joinList = arr => arr.length <= 1 ? (arr[0] || "") : arr.slice(0, -1).join(", ") + t("sum_join_and") + arr[arr.length - 1];
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;

const ICON = {
 rising: '<svg viewBox="0 0 12 12"><path d="M2 8.5 6 4l4 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 easing: '<svg viewBox="0 0 12 12"><path d="M2 3.5 6 8l4-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 steady: '<svg viewBox="0 0 12 12"><path d="M2 6h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
 unknown: '<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/></svg>',
};
const chip = st => `<span class="chip ${st}">${ICON[st] || ""}${t(st)}</span>`;
const stColor = st => `var(--${st === "rising" ? "rise" : st === "easing" ? "ease" : st === "steady" ? "steady" : "unk"})`;

function sparkSVG(pts, st) {
  if (!pts || pts.length < 2) return `<svg class="spark" viewBox="0 0 200 46"><line x1="0" y1="23" x2="200" y2="23" stroke="var(--line)" stroke-dasharray="3 4"/></svg>`;
  const ys = pts.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys), W = 200, H = 46, pad = 4;
  const x = i => (i / (pts.length - 1)) * W, y = v => hi === lo ? H / 2 : pad + (1 - (v - lo) / (hi - lo)) * (H - 2 * pad);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p[1]).toFixed(1)}`).join("");
  const c = stColor(st);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="1-year trend">
    <path class="ar" d="${d}L${W},${H}L0,${H}Z" fill="${c}"/><path class="ln" d="${d}" stroke="${c}" vector-effect="non-scaling-stroke"/>
    <circle cx="${x(pts.length - 1)}" cy="${y(ys[ys.length - 1])}" r="2.6" fill="${c}"/></svg>`;
}

function fanSVG(p) {
  const pts = p.spark || [], r = p.range; if (!r || pts.length < 2) return "";
  const W = 360, H = 170, padL = 6, padR = 52, padT = 12, padB = 22, histW = (W - padL - padR) * 0.68;
  const ys = pts.map(q => q[1]).concat([r.p90[0], r.p90[1]]);
  let lo = Math.min(...ys), hi = Math.max(...ys); const m = (hi - lo) * 0.06; lo -= m; hi += m;
  const y = v => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const xh = i => padL + (i / (pts.length - 1)) * histW;
  const x0 = padL + histW, x1 = W - padR;
  const d = pts.map((q, i) => `${i ? "L" : "M"}${xh(i).toFixed(1)},${y(q[1]).toFixed(1)}`).join("");
  const p0 = r.from_value, s = Math.log(r.p90[1] / p0) / 1.6449;
  const cone = z => { const up = [], dn = []; for (let k = 0; k <= 12; k++) { const f = k / 12, xx = x0 + f * (x1 - x0), sd = s * Math.sqrt(f); up.push(`${xx.toFixed(1)},${y(p0 * Math.exp(z * sd)).toFixed(1)}`); dn.unshift(`${xx.toFixed(1)},${y(p0 * Math.exp(-z * sd)).toFixed(1)}`); } return "M" + up.join("L") + "L" + dn.join("L") + "Z"; };
  const dec = p.dec ?? PDEC[p.id] ?? 2, g = [hi - m, (hi + lo) / 2, lo + m];
  const gl = g.map(v => `<line class="grid-l" x1="${padL}" x2="${x1}" y1="${y(v)}" y2="${y(v)}"/>`).join("");
  const lab = (v, cls = "") => `<text class="${cls}" x="${x1 + 5}" y="${y(v) + 3.5}">${nf(v, dec)}</text>`;
  return `<svg class="fan" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price over the last 6 months and likely 1-month range">
    ${gl}<path class="b90" d="${cone(1.6449)}"/><path class="b68" d="${cone(0.9945)}"/>
    <line x1="${x0}" x2="${x0}" y1="${padT}" y2="${H - padB}" stroke="var(--ink3)" stroke-dasharray="2 3" opacity=".6"/>
    <path class="px" d="${d}"/><circle class="now" cx="${x0}" cy="${y(p0)}" r="3.6"/>
    ${lab(r.p90[1])}${lab(r.p68[1], "lbl")}${lab(r.p68[0], "lbl")}${lab(r.p90[0])}
    <text x="${padL}" y="${H - 6}">${fdate(pts[0][0])}</text>
    <text x="${x0}" y="${H - 6}" text-anchor="middle">${t("today")}</text>
    <text x="${x1}" y="${H - 6}" text-anchor="end">${t("plus1m")}</text></svg>`;
}

function donut(pct) {
  const R = 14, C = 2 * Math.PI * R, v = Math.max(0, Math.min(100, pct || 0));
  return `<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="${R}" fill="none" stroke="var(--line)" stroke-width="4"/>
   <circle cx="17" cy="17" r="${R}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-dasharray="${C * v / 100} ${C}" transform="rotate(-90 17 17)" stroke-linecap="round"/>
   <circle cx="17" cy="17" r="${R}" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="1.2 ${C}" stroke-dashoffset="${-C * 0.9}" transform="rotate(-90 17 17)" opacity=".7"/></svg>`;
}

function lean(p) {
  const strong = (p.drivers || []).filter(d => d.push !== "none");
  const up = strong.filter(d => d.push === "up").length, dn = strong.filter(d => d.push === "down").length;
  const sfx = p.id === "usdinr" ? "_inr" : "";
  if (!up && !dn) return t("lean_none");
  if (up && dn) return t("lean_mixed");
  return up ? t("lean_up" + sfx) : t("lean_down" + sfx);
}

const PAIRS = [["dollar"], ["crude"], ["usrates", "inrates", "rates_both"], ["usinfl", "ininfl", "infl_both"], ["china"], ["risk"]];
const BOTH = {rates_both: {en: "interest rates (US and India)", gu: "વ્યાજ દર (અમેરિકા અને ભારત)"}, infl_both: {en: "inflation (US and India)", gu: "મોંઘવારી (અમેરિકા અને ભારત)"}};
function renderShape() {
  const st = Object.fromEntries(DATA.forces.map(f => [f.id, f.state]));
  const groups = {rising: [], easing: [], steady: []};
  PAIRS.forEach(([a, b, both]) => {
    if (b && st[a] === st[b]) { groups[st[a]] && groups[st[a]].push(BOTH[both][LANG]); }
    else [a, b].filter(Boolean).forEach(k => groups[st[k]] && groups[st[k]].push(FN[k][LANG][1]));
  });
  const parts = ["rising", "easing", "steady"].filter(k => groups[k].length).map(k => t("sum_" + k, {x: joinList(groups[k]), is: groups[k].length > 1 ? t("is2") : t("is1")}).replace(/\s+/g, " ").trim());
  const head = cap(parts.join("; ")) + ".";
  const tiles = DATA.products.filter(p => p.value != null).map(p => {
    const why = (p.drivers || []).filter(d => d.push !== "none").map(d => `<span class="${d.push}">${esc(cap(FN[d.force][LANG][1]))} ${d.push === "up" ? "▲" : "▼"}</span>`).join(" · ");
    const sw = p.range && p.range.swing === "wider" ? `<div class="tw">${t("tile_wide")}</div>` : "";
    return `<a class="tile" href="#p-${p.id}"><div class="tn">${esc(PN[p.id][LANG][0])}</div><div class="tl">${esc(cap(lean(p)))}</div><div class="ty">${why || esc(t("tile_none"))}</div>${sw}</a>`;
  }).join("");
  $("#shape").innerHTML = `<h3>${t("shape_h")}</h3><p class="sum">${esc(head)}</p>
    <div class="tiles">${tiles}</div>
    <p class="note">${t("sum_unknown")} ${t("shape_note")}</p>`;
}

function renderForces() {
  $("#legend").innerHTML = ["rising", "easing", "steady"].map(k => `<span>${chip(k)} ${t("leg_" + k).split(":").slice(1).join(":")}</span>`).join("");
  $("#forces").innerHTML = DATA.forces.map(f => {
    const name = FN[f.id][LANG][0], ex = (FX[f.id][LANG][f.state]) || (FX[f.id][LANG].steady) || FX[f.id][LANG].unknown || "";
    const val = f.value == null ? `<div class="fval unk">${t("unknown_v")}</div>` : `<div class="fval">${nf(f.value, FDEC[f.id] ?? 2)}<small>${esc(FUNIT[f.id] || f.unit)}</small></div>`;
    const ch = f.chg3m != null ? `${t("three_m")}: ${f.chg3m > 0 ? "+" : ""}${nf(f.chg3m, 2)} ${f.chg_unit === "%" ? "%" : "pts"}` : "";
    const extra = (f.extra || []).map(e => `<div><b>${esc(e.label)}:</b> ${esc(typeof e.value === "number" ? nf(e.value, 2) + (e.unit || "") : e.value)} <span style="color:var(--ink3)">(${fdate(e.as_of)})</span></div>`).join("");
    const old = (f.state_note && f.as_of) ? `<div class="src">${t("old_data", {d: fdate(f.as_of)})}</div>` : "";
    return `<article class="card fcard">
      <div class="fhead"><div class="fname">${esc(name)}</div>${chip(f.state || "unknown")}</div>
      ${val}${sparkSVG(f.spark, f.state)}
      <p class="fexp">${esc(ex)}</p>
      ${extra ? `<div class="extra">${extra}</div>` : ""}
      ${f.stale ? `<div class="stale">${t("stale")}</div>` : ""}${old}
      <div class="src">${ch ? esc(ch) + " · " : ""}<a href="${esc(f.url)}" target="_blank" rel="noopener" title="${esc(f.source)}">${t("source")}</a>${f.as_of ? ` · ${t("as_of")} ${fdate(f.as_of)}` : ""}</div>
    </article>`;
  }).join("");
}

function renderProducts() {
  $("#products").innerHTML = DATA.products.map(p => {
    const [nm, tag] = PN[p.id][LANG], dec = PDEC[p.id] ?? 2, r = p.range, c = p.calib;
    if (p.value == null) return `<article class="card pcard"><div class="pname">${esc(nm)}</div><div class="fval unk">${t("unknown_v")}</div></article>`;
    let calib = "";
    if (c && c.all) {
      const a = c.all, h = a.h90, verdict = h >= 85 && h <= 95 ? t("calib_good") : h < 85 ? t("calib_narrow") : t("calib_wide");
      calib = `<div class="calib">${donut(a.h90)}<div>${t("calib_line", {y1: a.start.slice(0, 4), y2: a.end.slice(0, 4), h90: nf(a.h90, 0), h68: nf(a.h68, 0)})} ${esc(verdict)} <span style="color:var(--ink3)">${t("calib_n", {n: a.n_indep})}${c.last5y ? " " + t("calib_5y", {h90: nf(c.last5y.h90, 0), h68: nf(c.last5y.h68, 0)}) : ""}</span></div></div>`;
    }
    const top = (p.drivers || []).slice(0, 4).map(d => {
      const w = Math.min(50, Math.abs(d.r) * 50);
      return `<div class="n">${esc(FN[d.force][LANG][1] ? cap(FN[d.force][LANG][1]) : d.name)}<small>${t("str_" + d.strength)} · r ${d.r > 0 ? "+" : ""}${nf(d.r, 2)}</small></div>
        <div class="bar" title="r = ${d.r}"><i class="${d.r >= 0 ? "pos" : "neg"}" style="width:${w}%"></i></div>
        <div class="push ${d.push}">${t("push_" + d.push)}</div>`;
    }).join("");
    const swing = r ? (r.swing === "wider" ? t("swing_wider", {p: r.sigma_rank_5y}) : r.swing === "narrower" ? t("swing_narrower") : t("swing_normal")) : "";
    return `<article class="card pcard" id="p-${p.id}">
      <div class="phead"><div><div class="pname">${esc(nm)}</div><div class="ptag">${esc(tag)}</div></div>
        <div class="pval">${nf(p.value, dec)}<small>${esc(UNIT[p.id][LANG])} · ${fdate(p.as_of)}</small></div></div>
      ${fanSVG(p)}
      ${r ? `<div class="ranges">
        <div class="rbox"><div class="k"><i style="background:var(--band68)"></i>${t("r68")}</div><div class="v">${nf(r.p68[0], dec)} – ${nf(r.p68[1], dec)}</div></div>
        <div class="rbox"><div class="k"><i style="background:var(--band90)"></i>${t("r90")}</div><div class="v">${nf(r.p90[0], dec)} – ${nf(r.p90[1], dec)}</div></div></div>
        <div class="dir">${t("no_dir")}</div>` : `<div class="dir">${t("unknown_v")}</div>`}
      ${calib}
      <div class="dhead">${t("drivers_h")}</div>
      <div class="drv">${top}</div>
      <details class="more"><summary>${t("drivers_more")} ›</summary><p>${t("drivers_help")}</p>
        <p><b>${t("vol_src")}:</b> ${r ? (r.implied ? t("implied") : t("historical")) + ". " + esc(r.method) + (r.vol_src ? ` ${esc(r.vol_src.label)} ${nf(r.vol_src.value, 2)} (${fdate(r.vol_src.as_of)}).` : "") : ""} ${esc(swing)}</p>
        <p><b>${t("source")}:</b> <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.source)}</a></p></details>
    </article>`;
  }).join("");
}

function renderMethod() {
  const rows = DATA.products.filter(p => p.calib && p.calib.all).map(p => { const a = p.calib.all, b = p.calib.last5y || {};
    return `<tr><td>${esc(PN[p.id].en[0])}</td><td>${p.range.implied ? "Implied (" + esc(p.range.vol_src.label) + ")" : "Historical (63-day)"}</td><td>${a.start.slice(0, 7)} – ${a.end.slice(0, 7)}</td><td>${a.h68}%</td><td>${a.h90}%</td><td>${b.h68 ?? "–"}% / ${b.h90 ?? "–"}%</td><td>${a.n_indep}</td></tr>`; }).join("");
  const src = DATA.forces.map(f => `<tr><td>${esc(f.name)}</td><td>${f.value == null ? "Unknown" : esc(String(f.value))}</td><td>${f.as_of ? esc(f.as_of) : "–"}</td><td><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.source)}</a></td></tr>`).join("");
  const errs = Object.entries(DATA.errors || {}).map(([k, v]) => `<li>${esc(k)}: could not refresh (${esc(v)})</li>`).join("");
  $("#method").innerHTML = `
  <p>Method notes are in English only.</p>
  <h4>Force state (Rising / Easing / Steady)</h4>
  <p>For each force we take the change over the last 3 months (63 trading days for daily data, 3 months for monthly data): the percentage change for prices and the dollar index, the point change for yields, inflation and VIX. We divide it by the standard deviation of all 3-month changes over the last 10 years. Above +0.5 is <b>Rising</b>, below −0.5 is <b>Easing</b>, otherwise <b>Steady</b>. For VIX, Rising means more fear.</p>
  <h4>What pushes each price</h4>
  <p>Correlation (r) between the monthly % change of the price and the monthly change of each force over the last 60 complete months. |r| ≥ 0.5 strong, 0.3–0.5 moderate, 0.2–0.3 weak, below 0.2 no clear link. "Pushing up/down" is shown only for strong or moderate links when the force is Rising or Easing: the sign of r times the direction of the force. Correlation describes how things moved together. It does not prove cause, and links change over time.</p>
  <h4>1-month likely range and its back-test</h4>
  <p>The range is centred on the latest price, with no up/down tilt. Width = expected 1-month volatility (σ): options-implied where a free official index exists (GVZ for gold, OVX for crude), otherwise the last 63 trading days' realised volatility. 68% range = ±0.99σ, 90% range = ±1.64σ (log-normal). Back-test: on every past trading day we built the range with only the data known that day and checked whether the price 21 trading days later landed inside. Overlapping days are counted, so we also show the number of separate (non-overlapping) months.</p>
  <div class="tbl-wrap"><table><tr><th>Product</th><th>Volatility</th><th>Period</th><th>68% held</th><th>90% held</th><th>Last 5y (68/90)</th><th>Separate months</th></tr>${rows}</table></div>
  <h4>Direction</h4><p>No direction is shown. An up/down tilt would appear only if a rule passed an out-of-sample back-test; none has been added.</p>
  <h4>Sources (latest values)</h4>
  <div class="tbl-wrap"><table><tr><th>Force</th><th>Latest</th><th>Date</th><th>Source</th></tr>${src}</table></div>
  <h4>Known limits</h4>
  <ul><li>Gold in rupees is the international price converted at the ECB USD/INR reference rate. Indian market rates (IBJA, MCX) include import duty and GST, so they are higher.</li>
  <li>PTA is a China futures price (CNY/t, includes China VAT). It drives polyester yarn costs but is not the Surat yarn selling price, which is not published free.</li>
  <li>India 10-year yield, CPI and copper are monthly and arrive with a 1–2 month lag. US CPI is monthly.</li>
  <li>COMEX gold and PTA prices come from a public exchange-quote feed (Sina Finance), which is unofficial.</li>
  <li>India banking liquidity: Unknown until a reliable free data feed is wired in.</li>${errs}</ul>
  <p>Code and data: <a href="https://github.com/cakashoza-cmyk/macro-core" target="_blank" rel="noopener">github.com/cakashoza-cmyk/macro-core</a></p>`;
}

function renderStatic() {
  document.querySelectorAll("[data-i]").forEach(el => { el.innerHTML = t(el.dataset.i); });
  document.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.lang === LANG));
  if (DATA) $("#updated").textContent = t("updated", {t: DATA.generated_ist});
}
function renderAll() { renderStatic(); try { if (window.renderSectorsView) window.renderSectorsView(); } catch (e) { console.error(e); } try { if (window.renderParityView) window.renderParityView(); } catch (e) { console.error(e); } try { if (window.renderCreditView) window.renderCreditView(); } catch (e) { console.error(e); } if (!DATA) return; renderShape(); renderForces(); renderProducts(); renderMethod(); }

document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
  LANG = b.dataset.lang; document.documentElement.lang = LANG; try { localStorage.setItem("mc-lang", LANG); } catch (e) {} renderAll();
}));
$("#themeBtn").addEventListener("click", () => {
  const n = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = n; try { localStorage.setItem("mc-theme", n); } catch (e) {}
});
renderStatic();
fetch("data/core.json?v=" + Date.now()).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(d => { DATA = d; renderAll(); })
  .catch(e => { $("#shape").innerHTML = `<p class="sum">Data could not be loaded (${esc(e.message)}). Please refresh.</p>`; });
