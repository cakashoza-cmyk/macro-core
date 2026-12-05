"use strict";
/* Parity screen view. All numbers come from data/parity.json (built by scripts/parity.py from public sources).
   Every sentence is assembled from fixed templates and fixed rules; no AI-written numbers. */
Object.assign(T.en, {
  tab_parity: "Parity screen",
  p_eyebrow: "Macro Core · Parity screen · educational",
  p_title: "Is the finished product paying for its raw material?",
  p_lede: "21 industries, each read as finished-goods price ÷ main raw-material price. Where both are real prices we show the multiple; where India publishes only price indices we show how the ratio stands against its own history.",
  p_updated: "Data refreshed {t} IST · every number shows its source and date",
  p_notice: "<b>The parity thresholds are indicative quick-screen levels supplied by the user (AI-generated, not verified).</b> Calibrate them to each unit's conversion cost, fixed cost and debt service. <b>Index rows are not price multiples</b>: India's WPI gives price indices, so their ratio only shows whether the margin trend is weak or strong against its own past; the thresholds do not apply to them.",
  p_shape: "How it's shaping up",
  p_sum_counts: "Of {n} industries: {p} have a live price multiple, {i} an India index trend and {u} {uis} Unknown.",
  p_sum_weak: "Weak against their own history: {x}.", p_sum_strong: "Strong against their own history: {x}.",
  p_sum_below: "Below the indicative screen or break-even: {x}.", p_sum_none_below: "No live price multiple is below its indicative screen or break-even.",
  p_sum_end: "Fixed rules on public data; not a forecast and not advice.",
  p_is1: "is", p_is2: "are",
  p_nat: "Natural: metals, energy, agri", p_nat_sub: "Raw materials from mines, fields and farms.",
  p_man: "Man-made: steel, cement, fibres, chemicals, polymers, paper", p_man_sub: "Processed and manufactured goods.",
  m_price: "Price multiple", m_index: "Index trend", m_unknown: "Unknown",
  s_above_thr: "Above indicative screen", s_near_thr: "Inside indicative band", s_below_thr: "Below indicative screen",
  s_below_be: "Below raw-material break-even", s_above_be: "Covers raw-material cost", s_no_thr: "No screen: read vs history",
  s_strong: "Strong vs own history", s_normal: "Normal vs own history", s_weak: "Weak vs own history", s_short: "Too little history",
  s_insufficient: "Insufficient data",
  p_rm: "Raw material", p_fg: "Finished good",
  p_pctl: "{p} percentile", p_pctl_of: "of its {span}",
  p_span10: "10-year history", p_span_since: "history since {d}",
  p_chg: "3 m {a} · 12 m {b}",
  p_thr: "Indicative quick-screen: {lo}–{hi}× (user-supplied, not verified; calibrate to each unit's conversion cost, fixed cost and debt service).",
  p_thr_rule: "Indicative rule (user-supplied, not verified): {r}.",
  p_thr_na_index: "Thresholds n/a: this is an index ratio, not a price multiple.",
  p_thr_na_basis: "Threshold n/a: {w}",
  p_be: "Raw-material-only break-even: {b}×",
  p_be_src: "Norm: {t}",
  p_ratio_unit: "index ratio (2022-23 = 1.00)",
  p_band_lbl: "screen (unverified)", p_be_lbl: "break-even", p_norm_lbl: "normal band (20th–80th pctl)",
  p_more: "Sources, method and gaps", p_alt: "Second view", p_missing: "Data needed for a true price multiple",
  p_unknown_head: "Insufficient data. Needed: {m}",
  p_spliced: "History joined by us: base 2011-12 ratio rescaled to base 2022-23 over {n} overlapping months (levels correlate {c}).",
  p_new_only: "Base 2022-23 only (from {d}); the old-base items did not track closely enough to join.",
  p_new_only2: "Base 2022-23 only, from {d}.",
  p_geo: "Geography: {g}",
  p_unofficial: "unofficial feed", p_stale: "Could not refresh today, showing the last good value",
  p_sugar: "Official check: at the {s} FRP of ₹{f}/qtl and {r}% basic recovery, ex-mill sugar must be at least ₹{need}/qtl ({be}× cane) just to pay for cane, before by-product credits. The Minimum Selling Price of ₹{msp}/kg is {mm}× cane: below that cane-only break-even. Ex-mill market price: Unknown (no official free feed).",
  tk_price: "{fg} is {m}× {rm}{thr}{be}. {pc}.",
  tk_thr_above: ": above the indicative {lo}–{hi}× screen", tk_thr_near: ": inside the indicative {lo}–{hi}× band", tk_thr_below: ": below the indicative {lo}–{hi}× screen",
  tk_be_above: "{j} above the {b}× raw-material-only break-even", tk_be_below: "{j} below the {b}× raw-material-only break-even",
  tk_pc: "At the {p} percentile of its own {span}",
  tk_index: "{fg} vs {rm}: the index ratio is at the {p} percentile of its {span}, {c} in 12 months. Relative margin trend: {lvl}. Index ratio, not a price multiple.",
  lvl_weak: "weak", lvl_normal: "normal", lvl_strong: "strong", lvl_short: "too little history to judge",
  p_method_h: "Parity method, sources and limits",
});
Object.assign(T.gu, {
  tab_parity: "પેરિટી સ્ક્રીન",
  p_eyebrow: "મેક્રો કોર · પેરિટી સ્ક્રીન · માત્ર સમજ માટે",
  p_title: "તૈયાર માલનો ભાવ કાચા માલનો ખર્ચ કાઢે છે?",
  p_lede: "21 ઉદ્યોગો, દરેક માટે તૈયાર માલનો ભાવ ÷ મુખ્ય કાચા માલનો ભાવ. બંને સાચા ભાવ હોય ત્યાં ગુણાંક બતાવ્યો છે; ભારત માત્ર ભાવ સૂચકાંક આપે ત્યાં ગુણોત્તર તેના પોતાના ઇતિહાસ સામે ક્યાં છે તે બતાવ્યું છે.",
  p_updated: "ડેટા અપડેટ: {t} IST · દરેક આંકડા સાથે સ્ત્રોત અને તારીખ",
  p_notice: "<b>પેરિટી થ્રેશોલ્ડ વપરાશકર્તાએ આપેલા સૂચક ઝડપી-સ્ક્રીન સ્તર છે (AI દ્વારા બનાવેલા, ચકાસાયેલા નથી).</b> દરેક યુનિટના કન્વર્ઝન ખર્ચ, ફિક્સ્ડ ખર્ચ અને દેવાની ચુકવણી મુજબ ગોઠવો. <b>ઇન્ડેક્સ પંક્તિઓ ભાવ ગુણાંક નથી</b>: ભારતનો WPI ભાવ સૂચકાંક આપે છે, એટલે તેમનો ગુણોત્તર માત્ર માર્જિનનો વલણ પોતાના ભૂતકાળ સામે નબળો છે કે મજબૂત તે બતાવે છે; થ્રેશોલ્ડ તેમને લાગુ પડતા નથી.",
  p_shape: "હાલ ચિત્ર કેવું છે",
  p_sum_counts: "{n} ઉદ્યોગોમાંથી: {p} માટે જીવંત ભાવ ગુણાંક, {i} માટે ભારતીય ઇન્ડેક્સ વલણ, અને {u} અજ્ઞાત.",
  p_sum_weak: "પોતાના ઇતિહાસ સામે નબળા: {x}.", p_sum_strong: "પોતાના ઇતિહાસ સામે મજબૂત: {x}.",
  p_sum_below: "સૂચક સ્ક્રીન કે બ્રેક-ઇવનથી નીચે: {x}.", p_sum_none_below: "કોઈ જીવંત ભાવ ગુણાંક તેની સૂચક સ્ક્રીન કે બ્રેક-ઇવનથી નીચે નથી.",
  p_sum_end: "જાહેર ડેટા પર નિશ્ચિત નિયમો; આગાહી નથી અને સલાહ નથી.",
  p_nat: "કુદરતી: ધાતુ, ઊર્જા, કૃષિ", p_nat_sub: "ખાણ, ખેતર અને ફાર્મમાંથી આવતો કાચો માલ.",
  p_man: "માનવસર્જિત: સ્ટીલ, સિમેન્ટ, ફાઇબર, કેમિકલ, પોલિમર, કાગળ", p_man_sub: "પ્રોસેસ અને ઉત્પાદિત માલ.",
  m_price: "ભાવ ગુણાંક", m_index: "ઇન્ડેક્સ વલણ", m_unknown: "અજ્ઞાત",
  s_above_thr: "સૂચક સ્ક્રીનથી ઉપર", s_near_thr: "સૂચક બેન્ડની અંદર", s_below_thr: "સૂચક સ્ક્રીનથી નીચે",
  s_below_be: "કાચા માલના બ્રેક-ઇવનથી નીચે", s_above_be: "કાચા માલનો ખર્ચ નીકળે છે", s_no_thr: "સ્ક્રીન નથી: ઇતિહાસ સામે વાંચો",
  s_strong: "પોતાના ઇતિહાસ સામે મજબૂત", s_normal: "પોતાના ઇતિહાસ સામે સામાન્ય", s_weak: "પોતાના ઇતિહાસ સામે નબળું", s_short: "ઇતિહાસ ઓછો",
  s_insufficient: "અપૂરતો ડેટા",
  p_rm: "કાચો માલ", p_fg: "તૈયાર માલ",
  p_pctl: "{p}મો પર્સેન્ટાઇલ", p_pctl_of: "{span} ઇતિહાસમાં",
  p_span10: "10 વર્ષના", p_span_since: "{d}થી",
  p_chg: "3 મ. {a} · 12 મ. {b}",
  p_thr: "સૂચક ઝડપી-સ્ક્રીન: {lo}–{hi}× (વપરાશકર્તાએ આપેલ, ચકાસાયેલ નથી; દરેક યુનિટના કન્વર્ઝન ખર્ચ, ફિક્સ્ડ ખર્ચ અને દેવાની ચુકવણી મુજબ ગોઠવો).",
  p_thr_rule: "સૂચક નિયમ (વપરાશકર્તાએ આપેલ, ચકાસાયેલ નથી): {r}.",
  p_thr_na_index: "થ્રેશોલ્ડ લાગુ નથી: આ ઇન્ડેક્સ ગુણોત્તર છે, ભાવ ગુણાંક નથી.",
  p_thr_na_basis: "થ્રેશોલ્ડ લાગુ નથી: {w}",
  p_be: "માત્ર કાચા માલનો બ્રેક-ઇવન: {b}×",
  p_be_src: "ધોરણ: {t}",
  p_ratio_unit: "ઇન્ડેક્સ ગુણોત્તર (2022-23 = 1.00)",
  p_band_lbl: "સ્ક્રીન (અચકાસાયેલ)", p_be_lbl: "બ્રેક-ઇવન", p_norm_lbl: "સામાન્ય પટ્ટો (20–80 પર્સેન્ટાઇલ)",
  p_more: "સ્ત્રોત, પદ્ધતિ અને ખૂટતો ડેટા", p_alt: "બીજો દૃષ્ટિકોણ", p_missing: "સાચા ભાવ ગુણાંક માટે જરૂરી ડેટા",
  p_unknown_head: "અપૂરતો ડેટા. જરૂરી: {m}",
  p_spliced: "ઇતિહાસ અમે જોડ્યો છે: બેઝ 2011-12 ગુણોત્તર {n} સામાન્ય મહિનામાં બેઝ 2022-23 મુજબ રીસ્કેલ કર્યો (સ્તરનો સહસંબંધ {c}).",
  p_new_only: "માત્ર બેઝ 2022-23 ({d}થી); જૂના બેઝની આઇટમ પૂરતી નજીકથી ચાલતી ન હતી એટલે જોડી નથી.",
  p_new_only2: "માત્ર બેઝ 2022-23, {d}થી.",
  p_geo: "ભૂગોળ: {g}",
  p_unofficial: "બિનસત્તાવાર ફીડ", p_stale: "આજે અપડેટ ન થયું, છેલ્લું સારું મૂલ્ય બતાવ્યું છે",
  p_sugar: "સત્તાવાર ચકાસણી: {s}ની FRP ₹{f}/ક્વિન્ટલ અને {r}% મૂળ રિકવરી પર, માત્ર શેરડીનો ખર્ચ કાઢવા એક્સ-મિલ ખાંડ ઓછામાં ઓછી ₹{need}/ક્વિન્ટલ ({be}× શેરડી) જોઈએ, બાય-પ્રોડક્ટ ક્રેડિટ પહેલાં. ખાંડની લઘુતમ વેચાણ કિંમત ₹{msp}/કિલો એટલે {mm}× શેરડી: આ બ્રેક-ઇવનથી નીચે. એક્સ-મિલ બજાર ભાવ: અજ્ઞાત (મફત સત્તાવાર ફીડ નથી).",
  tk_price: "{fg} = {m}× {rm}{thr}{be}. {pc}.",
  tk_thr_above: ": સૂચક {lo}–{hi}× સ્ક્રીનથી ઉપર", tk_thr_near: ": સૂચક {lo}–{hi}× બેન્ડની અંદર", tk_thr_below: ": સૂચક {lo}–{hi}× સ્ક્રીનથી નીચે",
  tk_be_above: "{j} {b}× કાચા માલના બ્રેક-ઇવનથી ઉપર", tk_be_below: "{j} {b}× કાચા માલના બ્રેક-ઇવનથી નીચે",
  tk_pc: "પોતાના {span} ઇતિહાસમાં {p}મો પર્સેન્ટાઇલ",
  tk_index: "{fg} સામે {rm}: ઇન્ડેક્સ ગુણોત્તર {span} ઇતિહાસમાં {p}મા પર્સેન્ટાઇલે, 12 મહિનામાં {c}. માર્જિન વલણ: {lvl}. ઇન્ડેક્સ ગુણોત્તર છે, ભાવ ગુણાંક નથી.",
  lvl_weak: "નબળું", lvl_normal: "સામાન્ય", lvl_strong: "મજબૂત", lvl_short: "નક્કી કરવા ઇતિહાસ ઓછો",
  p_method_h: "પેરિટી પદ્ધતિ, સ્ત્રોત અને મર્યાદા",
});
const PNG = { // Gujarati names: [industry, RM, FG]
  aluminium: ["એલ્યુમિનિયમ", "એલ્યુમિના", "એલ્યુમિનિયમ ઇન્ગોટ"], copper: ["કોપર રોડ", "કોપર કેથોડ", "કોપર વાયર બાર / રોડ"],
  zinc: ["ઝિંક", "ઝિંક કોન્સન્ટ્રેટ", "ઝિંક ઇન્ગોટ"], ferro: ["ફેરો એલોય", "મેંગેનીઝ ઓર", "ફેરો-મેંગેનીઝ / સિલિકો-મેંગેનીઝ"],
  power: ["થર્મલ પાવર", "નોન-કોકિંગ કોલસો", "થર્મલ (કોલસા) વીજળી"], sugar: ["ખાંડ", "શેરડી", "ખાંડ"],
  edible_oil: ["ખાદ્ય તેલ (પિલાણ)", "તેલીબિયાં", "ક્રૂડ ખાદ્ય તેલ"], poultry: ["પોલ્ટ્રી", "પોલ્ટ્રી ફીડ (મકાઈ + સોયામીલ)", "ચિકન"],
  rerolling: ["સ્ટીલ રી-રોલિંગ", "બિલેટ", "રીબાર (બાર અને રોડ)"], hrc: ["સ્ટીલ: HRC", "સ્લેબ", "HR કોઇલ"],
  sponge: ["સ્પોન્જ આયર્ન", "આયર્ન ઓર (+ કોલસો)", "સ્પોન્જ આયર્ન / DRI"], cement: ["સિમેન્ટ", "ક્લિંકર", "સિમેન્ટ (OPC)"],
  spinning: ["કોટન સ્પિનિંગ", "કાચો કપાસ", "કોટન યાર્ન"], weaving: ["વીવિંગ (માનવસર્જિત ફાઇબર)", "પોલિએસ્ટર યાર્ન", "સિન્થેટિક વણેલું કાપડ"],
  polymers: ["પોલિમર", "પ્રોપિલીન (મોનોમર)", "પોલિપ્રોપિલીન"], paper: ["કાગળ", "પલ્પ", "કાગળ"],
  paints: ["પેઇન્ટ", "TiO₂ + રેઝિન બાસ્કેટ", "પેઇન્ટ"], urea: ["યુરિયા", "નેચરલ ગેસ (LNG)", "યુરિયા"],
  caustic: ["કોસ્ટિક સોડા", "મીઠું (+ વીજળી)", "કોસ્ટિક સોડા"], tiles: ["ટાઇલ્સ / સિરામિક", "નેચરલ ગેસ", "સિરામિક ટાઇલ્સ"],
  bricks: ["ઈંટ", "કોલસો", "ઈંટ"],
};
let PDATA = null;
const pName = r => LANG === "gu" && PNG[r.id] ? PNG[r.id][0] : r.name;
const pRM = r => LANG === "gu" && PNG[r.id] ? PNG[r.id][1] : r.rm_label;
const pFG = r => LANG === "gu" && PNG[r.id] ? PNG[r.id][2] : r.fg_label;
const ordn = n => { if (LANG === "gu") return String(n); const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
const pct = (v) => v == null ? t("unknown_v") : (v > 0 ? "+" : "") + nf(v, 1) + "%";
const TONE = {above_thr: "good", above_be: "good", strong: "good", near_thr: "mid", no_thr: "mid", normal: "mid", below_thr: "bad", below_be: "bad", weak: "bad", short: "unk", insufficient: "unk"};
const pill = s => `<span class="bal ${TONE[s] === "good" ? "good" : TONE[s] === "bad" ? "bad" : ""} ${TONE[s] === "unk" ? "unk" : ""}">${esc(t("s_" + s))}</span>`;
function spanText(v) {
  if (!v || !v.hist_start) return "";
  return v.months >= 110 ? t("p_span10") : t("p_span_since", {d: fdate(v.hist_start)});
}
function mainStatus(v) { return !v || v.mode === "unknown" ? "insufficient" : v.mode === "index" ? v.status : v.status; }

function takeaway(r, v, alt) {
  if (!v || v.mode === "unknown") return t("p_unknown_head", {m: r.missing});
  const sp = spanText(v);
  const fgN = LANG === "gu" && !alt ? pFG(r) : v.fg.name, rmN = LANG === "gu" && !alt ? pRM(r) : v.rm.name;
  if (v.mode === "index") {
    return t("tk_index", {fg: fgN, rm: rmN, p: ordn(v.pctl), span: sp, c: pct(v.chg12m), lvl: t("lvl_" + v.status)});
  }
  let thr = "", be = "";
  const thrOk = r.thr && v.thr_ok !== false && v.thr_status && v.thr_status !== "no_thr";
  if (thrOk) thr = t("tk_thr_" + v.thr_status.replace("_thr", ""), {lo: nf(r.thr[0], 2), hi: nf(r.thr[1], 2)});
  if (v.be != null) be = t(v.value >= v.be ? "tk_be_above" : "tk_be_below", {b: nf(v.be, 2), j: thr ? (LANG === "gu" ? ", અને" : " and") : ":"});
  return t("tk_price", {fg: fgN, rm: rmN, m: nf(v.value, 2), thr, be, pc: t("tk_pc", {p: ordn(v.pctl), span: sp})});
}

function parChart(r, v) {
  const pts = v.hist || []; if (pts.length < 2) return "";
  const W = 360, H = 150, padL = 6, padR = 44, padT = 10, padB = 20;
  const ys = pts.map(p => p[1]);
  const band = v.mode === "price" && r.thr && v.thr_ok !== false ? r.thr : null;
  const beH = v.be_hist && v.be_hist.length > 1 ? v.be_hist : null;
  const extra = [];
  if (band) extra.push(band[0], band[1]);
  if (v.be != null && !beH) extra.push(v.be);
  if (beH) beH.forEach(p => extra.push(p[1]));
  if (v.mode === "index" || (v.mode === "price" && !band)) extra.push(v.p20, v.p80);
  let lo = Math.min(...ys, ...extra.filter(x => x != null)), hi = Math.max(...ys, ...extra.filter(x => x != null));
  const m = (hi - lo) * 0.08 || 0.05; lo -= m; hi += m;
  const t0 = new Date(pts[0][0]).getTime(), t1 = new Date(pts[pts.length - 1][0]).getTime();
  const x = d => padL + ((new Date(d).getTime() - t0) / Math.max(1, t1 - t0)) * (W - padL - padR);
  const y = vv => padT + (1 - (vv - lo) / (hi - lo)) * (H - padT - padB);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join("");
  let g = "";
  if (band) g += `<rect class="thr" x="${padL}" width="${W - padL - padR}" y="${y(band[1])}" height="${Math.max(1, y(band[0]) - y(band[1]))}"/>
      <text x="${W - padR + 4}" y="${y(band[1]) + 3}">${nf(band[1], 2)}</text><text x="${W - padR + 4}" y="${y(band[0]) + 9}">${nf(band[0], 2)}</text>`;
  else if (v.p20 != null) g += `<rect class="nb" x="${padL}" width="${W - padL - padR}" y="${y(v.p80)}" height="${Math.max(1, y(v.p20) - y(v.p80))}"/>`;
  if (beH) g += `<path class="be" d="${beH.map((p, i) => `${i ? "L" : "M"}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join("")}"/>`;
  else if (v.be != null) g += `<line class="be" x1="${padL}" x2="${W - padR}" y1="${y(v.be)}" y2="${y(v.be)}"/>`;
  const last = pts[pts.length - 1];
  return `<svg class="parchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="History of the ratio">
    ${g}<path class="px" d="${d}"/><circle class="now" cx="${x(last[0])}" cy="${y(last[1])}" r="3.4"/>
    <text class="lbl" x="${W - padR + 4}" y="${y(last[1]) + 4}">${nf(last[1], v.mode === "index" ? 3 : 2)}</text>
    <text x="${padL}" y="${H - 5}">${fdate(pts[0][0])}</text><text x="${W - padR}" y="${H - 5}" text-anchor="end">${fdate(last[0])}</text></svg>
    <div class="clegend">${band ? `<span><i class="k-thr"></i>${t("p_band_lbl")}</span>` : (v.p20 != null ? `<span><i class="k-nb"></i>${t("p_norm_lbl")}</span>` : "")}${v.be != null ? `<span><i class="k-be"></i>${t("p_be_lbl")}</span>` : ""}</div>`;
}

function gauge(p) {
  const v = Math.max(0, Math.min(100, p ?? 0));
  return `<div class="gauge" aria-label="percentile ${v}"><i style="left:20%"></i><i style="left:80%"></i><b style="left:${v}%"></b></div>`;
}

function legHTML(l) {
  if (!l) return "";
  const dec = l.unit && l.unit.startsWith("index") ? 1 : (l.value >= 100 ? 0 : 2);
  return `<div class="leg"><span class="lk">${esc(l.name)}</span><span class="lv">${nf(l.value, dec)} <small>${esc(l.unit)} · ${fdate(l.as_of)}</small></span></div>`;
}

function viewBlock(r, v, alt) {
  if (!v || v.mode === "unknown") return `<div class="pv unk-v"><div class="fval unk">${t("unknown_v")}</div></div>`;
  const isIdx = v.mode === "index";
  const rawU = isIdx ? t("p_ratio_unit") : (v.unit || "");
  const unitHasTimes = /^\s*×/.test(rawU);
  const val = isIdx ? nf(v.value, 3) : nf(v.value, 2) + (unitHasTimes ? "" : "×");
  const unit = esc(rawU);
  const st = mainStatus(v);
  const sec = !isIdx && v.trend ? `<span class="otag">${esc(t("s_" + v.trend))}</span>` : "";
  return `<div class="pv">
    ${alt ? `<div class="alt-h">${t("p_alt")}: ${esc(v.fg.name)} ÷ ${esc(v.rm.name)} ${pill(st)}</div>` : ""}
    <div class="pvtop"><div><div class="fval">${val}<small>${unit}</small></div>
      <div class="pct-line">${t("p_pctl", {p: ordn(v.pctl)})} ${t("p_pctl_of", {span: spanText(v)})} · ${esc(t("p_chg", {a: pct(v.chg3m), b: pct(v.chg12m)}))}</div>${gauge(v.pctl)}</div></div>
    ${parChart(r, v)}
    <div class="legs">${legHTML(v.fg)}${legHTML(v.rm)}${(v.extra || []).map(legHTML).join("")}</div>
    ${alt ? `<p class="fexp sm tk">${esc(takeaway(r, v, true))}</p>` : ""}
    ${v.stale ? `<div class="stale">${t("p_stale")}</div>` : ""}
  </div>`;
}

function srcHTML(r, v) {
  if (!v || v.mode === "unknown") return "";
  const parts = [];
  if (v.geo) parts.push(esc(t("p_geo", {g: v.geo})));
  [v.fg, v.rm, ...(v.extra || [])].forEach(l => { if (l) parts.push(`${esc(l.name)}: <a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.source)}</a>, ${t("as_of")} ${fdate(l.as_of)}`); });
  if (v.joined) parts.push(esc(v.joined.spliced ? t("p_spliced", {n: v.joined.overlap_months, c: nf(v.joined.overlap_corr, 2)}) : v.joined.splice_rejected ? t("p_new_only", {d: fdate(v.joined.start)}) : t("p_new_only2", {d: fdate(v.joined.start)})));
  if (v.note) parts.push(esc(v.note));
  if (v.be_text) parts.push(esc(v.be_text));
  if (v.norm) parts.push(`${esc(t("p_be_src", {t: v.norm.text}))} <a href="${esc(v.norm.url)}" target="_blank" rel="noopener">${esc(v.norm.src)}</a>`);
  if (v.caveat) parts.push(esc(v.caveat));
  if (v.official === false) parts.push(t("p_unofficial"));
  return parts.map(p => `<li>${p}</li>`).join("");
}

function pcardHTML(r) {
  const v = r.views[0], st = mainStatus(v);
  const thrLine = !v || v.mode === "unknown" ? (r.thr ? t("p_thr", {lo: nf(r.thr[0], 2), hi: nf(r.thr[1], 2)}) : t("p_thr_rule", {r: r.thr_note}))
    : v.mode === "index" ? t("p_thr_na_index") + " " + (r.thr ? t("p_thr", {lo: nf(r.thr[0], 2), hi: nf(r.thr[1], 2)}) : t("p_thr_rule", {r: r.thr_note}))
    : v.thr_ok === false ? t("p_thr_na_basis", {w: v.thr_why}) : (r.thr ? t("p_thr", {lo: nf(r.thr[0], 2), hi: nf(r.thr[1], 2)}) : t("p_thr_rule", {r: r.thr_note}));
  const sc = r.static_check;
  const sugar = sc ? `<p class="fexp sm sugar">${esc(t("p_sugar", {s: sc.season, f: nf(sc.frp, 0), r: nf(sc.recovery, 2), need: nf(sc.need, 0), be: nf(sc.be, 2), msp: nf(sc.msp, 0), mm: nf(sc.msp_mult, 2)}))} <a href="${esc(sc.url)}" target="_blank" rel="noopener">PIB</a></p>` : "";
  const alts = r.views.slice(1).map(a => viewBlock(r, a, true)).join("");
  const srcs = r.views.map(a => srcHTML(r, a)).join("");
  return `<article class="card parcard" id="par-${r.id}">
    <div class="phead"><div><div class="pname">${esc(pName(r))}</div>
      <div class="ptag">${esc(pRM(r))} → ${esc(pFG(r))}</div></div>
      <div class="pright"><span class="mtag ${v ? v.mode : "unknown"}">${t("m_" + (v ? v.mode : "unknown"))}</span>${pill(st)}</div></div>
    <p class="tk">${esc(takeaway(r, v))}</p>
    ${viewBlock(r, v, false)}
    <p class="thrline">${esc(thrLine)}</p>
    ${sugar}
    ${alts}
    <details class="more"><summary>${t("p_more")} ›</summary><ul class="srcl">${srcs}<li><b>${t("p_missing")}:</b> ${esc(r.missing)}</li></ul></details>
  </article>`;
}

function parShape() {
  const rows = PDATA.rows, n = rows.length;
  const P = rows.filter(r => r.mode === "price").length, I = rows.filter(r => r.mode === "index").length, U = n - P - I;
  const weak = [], strong = [], below = [];
  rows.forEach(r => r.views.forEach((v, i) => {
    if (!v || v.mode === "unknown") return;
    const lv = v.mode === "index" ? v.status : v.trend;
    const nm = pName(r) + (i ? ` (${LANG === "gu" ? "બીજો" : "alt"})` : "");
    if (lv === "weak") weak.push(nm); if (lv === "strong") strong.push(nm);
    if (v.mode === "price" && (v.status === "below_thr" || v.status === "below_be")) below.push(nm);
  }));
  return `<section class="shape card"><h3>${t("p_shape")}</h3>
    <p class="sum">${esc(t("p_sum_counts", {n, p: P, i: I, u: U, uis: U === 1 ? "is" : "are"}))}</p>
    <p class="sum2">${esc(below.length ? t("p_sum_below", {x: joinList(below)}) : t("p_sum_none_below"))}</p>
    <p class="sum2">${weak.length ? esc(t("p_sum_weak", {x: joinList(weak)})) : ""} ${strong.length ? esc(t("p_sum_strong", {x: joinList(strong)})) : ""}</p>
    <p class="note">${t("p_sum_end")}</p></section>`;
}

function parMethod() {
  const errs = Object.entries(PDATA.errors || {}).map(([k, v]) => `<li>${esc(k)}: could not refresh (${esc(v)})</li>`).join("");
  return `<p>Method notes are in English only.</p>
  <h4>What a row shows</h4><p>Parity multiple = finished-goods price ÷ primary raw-material price, as in the user's quick screen. We only call it a <b>price multiple</b> when both legs are real prices in the same units (World Bank Pink Sheet monthly averages; China exchange futures). Where only India's Wholesale Price Index exists, FG index ÷ RM index (each 2022-23 = 100) is shown as an <b>index ratio</b>: it tells you whether this margin is wide or narrow compared with its own past, not what the multiple is. Thresholds are never applied to index ratios.</p>
  <h4>Percentile and status rules (fixed)</h4><p>Percentile = share of the last 10 years of monthly values (or the available history) at or below today's value. Index rows: percentile ≤ 20 → Weak vs own history, ≥ 80 → Strong, otherwise Normal; fewer than 36 months → Too little history. Price rows: below the raw-material-only break-even → Below raw-material break-even; else below the low end of the indicative band → Below indicative screen; between the two ends → Inside indicative band; at or above the high end → Above indicative screen. 3 m and 12 m changes compare today's ratio with the value 3 and 12 months earlier.</p>
  <h4>Thresholds</h4><p>The x-multiples are the user's indicative quick-screen levels (AI-supplied, not verified). They ignore conversion cost, fixed cost, by-product credits and debt service, which differ by unit. Use them only as a first screen.</p>
  <h4>Break-even norms we could cite</h4><ul>
   <li>Edible oil (soy): one 60-lb bushel yields about 11 lb oil and 44 lb meal (CME Group board-crush standard). Oil ÷ seed break-even after meal credit = (1 − 0.733 × meal ÷ seed) ÷ 0.183, recomputed every month.</li>
   <li>Urea: 5.5 Gcal of gas per tonne (Department of Fertilizers target norm for Group I units, NUP-2015; Lok Sabha reply, 28 Mar 2017). 1 Gcal = 3.968 mmbtu, so about 21.8 mmbtu per tonne. At 1.00× urea only just pays for gas.</li>
   <li>Sugar: FRP ₹365/qtl at 10.25% basic recovery for 2026-27 (PIB, 5 May 2026), so cane alone needs sugar at about 9.76× the cane price per quintal. Shown as a fixed official check; the market ex-mill price is not in an official free feed.</li>
   <li>Other industries: no official consumption norm we could cite (for example alumina per tonne of aluminium varies by smelter), so break-even is Unknown and not shown.</li></ul>
  <h4>WPI series</h4><p>Office of the Economic Adviser WPI items via MoSPI's eSankhyiki API. Base 2022-23 starts April 2023. Where base 2011-12 has the same items and the two ratios moved together closely over their overlap (level correlation at least 0.8, at least 12 months), we join the older ratio by rescaling it with the average ratio over the overlap; otherwise only the new base is used (so the history is about 3½ years). WPI is monthly and provisional for the latest two months.</p>
  <h4>Limits</h4><ul><li>WPI items are all-India wholesale price indices, not Surat or Gujarat transaction prices.</li><li>World Bank prices are global benchmarks in US$; China futures are rolling main contracts from an unofficial public quote feed.</li><li>Multi-input baskets (sponge iron ore + coal, paints TiO₂ + resin, poultry maize + soymeal) need plant-level weights; where we cannot price every input, we use the primary input only or show Unknown.</li><li>Power, the main cost for aluminium, ferro alloys and caustic soda, is not inside these ratios.</li>${errs}</ul>
  <p>Code and data: <a href="https://github.com/cakashoza-cmyk/macro-core" target="_blank" rel="noopener">github.com/cakashoza-cmyk/macro-core</a></p>`;
}

window.renderParityView = function () {
  const v = $("#view-parity"); if (!v || v.hidden) return;
  if (!PDATA) { v.innerHTML = `<section class="hero"><p class="meta">…</p></section>`; return; }
  const nat = PDATA.rows.filter(r => r.cat === "natural"), man = PDATA.rows.filter(r => r.cat === "manmade");
  v.innerHTML = `<section class="hero"><p class="eyebrow">${t("p_eyebrow")}</p><h1>${t("p_title")}</h1><p class="lede">${t("p_lede")}</p>
     <p class="meta">${t("p_updated", {t: PDATA.generated_ist})}</p></section>
   <div class="notice card">${t("p_notice")}</div>
   ${parShape()}
   <section><div class="sec-head"><h2>${t("p_nat")}</h2><p>${t("p_nat_sub")}</p></div><div class="grid pargrid">${nat.map(pcardHTML).join("")}</div></section>
   <section><div class="sec-head"><h2>${t("p_man")}</h2><p>${t("p_man_sub")}</p></div><div class="grid pargrid">${man.map(pcardHTML).join("")}</div></section>
   <section class="card method"><details><summary>${t("p_method_h")}</summary><div>${parMethod()}</div></details></section>`;
  const h = location.hash || "";
  if (h.startsWith("#par-") && document.getElementById(h.slice(1)) && !window.__parScrolled) { document.getElementById(h.slice(1)).scrollIntoView(); window.__parScrolled = true; }
};
fetch("data/parity.json?v=" + Date.now()).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(d => { PDATA = d; window.renderParityView(); })
  .catch(e => { const v = $("#view-parity"); if (v) v.innerHTML = `<section class="hero"><p class="sum">Parity data could not be loaded (${esc(e.message)}). Please refresh.</p></section>`; });
