"use strict";
/* Credit risk view. All numbers come from data/credit.json (built by scripts/credit_risk.py from public sources and
   data/exposure_matrix.json, built from MoSPI's Supply-Use Table 2023-24). Fixed templates and fixed rules; no AI-written numbers.
   A failure in this file must never break the other tabs: everything is wrapped in try/catch. */
(function () {
try {
Object.assign(T.en, {
  tab_credit: "Credit risk",
  c_eyebrow: "Macro Core · Credit risk · screening aid",
  c_title: "Where outside pressure is building on Indian industries",
  c_lede: "One fixed set of 24 common variables. Each industry is exposed to them through weights taken from the government's Supply-Use Table. Pick an industry to see only the variables that hit it, how they are moving and which way they push margins, volumes, working capital and debt service.",
  c_updated: "Data refreshed {t} IST · every number shows its source and date",
  c_notice: "<b>A screening aid, not a prediction.</b> The pressure reading is a fixed formula (exposure × how unusual the latest move is). It has <b>not</b> been validated against defaults: our check of RBI Financial Stability Report sector bad-loan ratios found no validated link between these variables and later NPAs. Use it to decide which questions to ask, not to grade a borrower. Cost weights tagged <b>[IO 2023-24]</b> come from MoSPI's Supply-Use Table; legs tagged <b>[MODEL]</b> are fixed signs and strengths from economics, not estimated.",
  c_shape: "How it's shaping up",
  c_sum_counts: "Of {n} industries: {h} High, {b} Building, {l} Low{u}.",
  c_sum_ins: ", {u} with insufficient data",
  c_sum_top: "Most outside pressure now: {x}.",
  c_sum_vars: "Variables moving most unusually: {x}.",
  c_sum_end: "Fixed rules on public data; a list of questions to ask, not a forecast and not advice.",
  c_vars_h: "The 24 common variables", c_vars_sub: "State = how unusual the latest 3- and 12-month moves are against the variable's own 10-year history.",
  c_list_h: "Pressure building", c_list_sub: "Industries sorted by net pressure. Tap one for its full view.",
  c_heat_h: "Industries × variables", c_heat_sub: "Each cell = exposure × current move. Warm = adds pressure, cool = eases it, blank = not exposed.",
  c_heat_legend_p: "adds pressure", c_heat_legend_e: "eases pressure", c_heat_legend_u: "variable Unknown",
  st_calm: "Calm", st_moving: "Moving", st_sharp: "Sharp", st_extreme: "Extreme", st_unknown: "Unknown",
  rd_high: "High", rd_building: "Building", rd_low: "Low", rd_insufficient: "Insufficient data",
  c_net: "Net pressure", c_cov: "data coverage {p}%",
  c_chg: "3 m {a} · 12 m {b}", c_z: "z 3 m {a} · 12 m {b}", c_acc: "accel {a}", c_vr: "volatility {a}× normal",
  c_short: "short history", c_stale: "could not refresh today; last good value",
  c_pick: "Pick an industry", c_back: "← All industries",
  c_ch_h: "Which way it pushes", c_ch_margin: "Margin", c_ch_volume: "Volume / demand", c_ch_wc: "Working capital need", c_ch_debt: "Debt service",
  c_ch_up: "more pressure", c_ch_down: "easing", c_ch_flat: "little change",
  c_ch_note: "Margin = cost, own-price and rupee legs; volume = demand legs; debt service = interest-rate legs; working capital = input-price moves before pass-through plus demand legs (dearer inputs and slower sales both tie up more cash).",
  c_rank_h: "Its variables, ranked by impact now", c_rank_sub: "Impact = exposure × current move (z, average of 3- and 12-month, capped at ±3).",
  c_col_var: "Variable", c_col_exp: "Exposure", c_col_move: "Move (z)", c_col_imp: "Impact", c_col_state: "State",
  c_leg_cost: "cost {w} of output", c_leg_rev: "own selling price ({s})", c_leg_fx: "imported inputs {m} · exports {x} of output", c_leg_model: "{s}", c_pt_adj: "after pass-through",
  c_rise_hurts: "a rise hurts", c_fall_hurts: "a fall hurts",
  c_unknown_vars: "Exposed but Unknown today: {x}.",
  c_basis_h: "Where the weights come from",
  c_basis_cols: "MoSPI Supply-Use Table 2023-24 industry column: {c}.",
  c_basis_ic: "Bought-in inputs are {ic} of output; the variables price {tr} of output; {un} of output is in inputs no common variable prices.",
  c_basis_excl: "Dropped for this sub-industry [MODEL filter]: {x}.",
  c_basis_trade: "Imported-input share {m}; export share {x} [IO 2023-24 derived].",
  c_basis_shared: "Shares the same SUT column as {x}, so its cost weights are the same national average and do not capture sub-industry differences.",
  c_basis_nocost: "The SUT column does not represent this industry's input mix, so no cost weights are used; only rupee, rates and demand legs apply.",
  c_basis_top: "Largest priced inputs (share of output)",
  c_pt: "Pass-through: {l}. {b}",
  pt_high: "high", pt_medium: "medium", pt_low: "low",
  c_card_h: "Credit questions", c_fail: "Failure point", c_buffer: "Buffer", c_q: "Five questions to ask the borrower", c_ews: "Warning signs in an existing account",
  c_fsr_h: "RBI sector bad-loan trend", c_fsr_parent: "Shown for the parent RBI sector ({k}); RBI does not publish this sub-industry.",
  c_fsr_none: "RBI's Financial Stability Report has no sector series for this industry.",
  c_fsr_val: "Our lead-lag check: {v}",
  c_fsr_unit: "GNPA ratio, %",
  c_card_lang: "",
  c_method_h: "Method, sources and limits",
  c_disc: "Screening aid for credit questions; not validated against defaults and not a prediction. Educational only; no buy/sell calls.",
});
Object.assign(T.gu, {
  tab_credit: "ક્રેડિટ જોખમ",
  c_eyebrow: "મેક્રો કોર · ક્રેડિટ જોખમ · સ્ક્રીનિંગ સાધન",
  c_title: "ભારતીય ઉદ્યોગો પર બહારનું દબાણ ક્યાં વધી રહ્યું છે",
  c_lede: "24 સામાન્ય ચલનો એક નિશ્ચિત સમૂહ. દરેક ઉદ્યોગ સરકારના સપ્લાય-યુઝ ટેબલમાંથી લીધેલા વજન દ્વારા તેમની અસર હેઠળ છે. ઉદ્યોગ પસંદ કરો અને માત્ર તેને લાગતા ચલ, તે કેવી રીતે હલી રહ્યા છે, અને માર્જિન, વોલ્યુમ, વર્કિંગ કેપિટલ અને દેવાની ચુકવણી પર કઈ દિશામાં દબાણ કરે છે તે જુઓ.",
  c_updated: "ડેટા અપડેટ: {t} IST · દરેક આંકડા સાથે સ્ત્રોત અને તારીખ",
  c_notice: "<b>આ સ્ક્રીનિંગ સાધન છે, આગાહી નથી.</b> દબાણનું વાંચન એક નિશ્ચિત સૂત્ર છે (એક્સપોઝર × તાજેતરની હલચલ કેટલી અસામાન્ય છે). તેને ડિફોલ્ટ સામે <b>ચકાસાયું નથી</b>: RBI ફાઇનાન્શિયલ સ્ટેબિલિટી રિપોર્ટના સેક્ટર NPA ગુણોત્તર સામેની અમારી તપાસમાં આ ચલ અને પછીના NPA વચ્ચે કોઈ પ્રમાણિત સંબંધ મળ્યો નથી. કયા પ્રશ્નો પૂછવા તે નક્કી કરવા વાપરો, ઉધારકર્તાને ગ્રેડ આપવા નહીં. <b>[IO 2023-24]</b> વજન MoSPI સપ્લાય-યુઝ ટેબલમાંથી છે; <b>[MODEL]</b> અર્થશાસ્ત્ર પરથી નિશ્ચિત દિશા અને તીવ્રતા છે, અંદાજિત નથી.",
  c_shape: "હાલ ચિત્ર કેવું છે",
  c_sum_counts: "{n} ઉદ્યોગોમાંથી: {h} ઊંચું, {b} વધી રહ્યું, {l} ઓછું{u}.",
  c_sum_ins: ", {u} માટે અપૂરતો ડેટા",
  c_sum_top: "હાલ સૌથી વધુ બહારનું દબાણ: {x}.",
  c_sum_vars: "સૌથી અસામાન્ય હલચલ ધરાવતા ચલ: {x}.",
  c_sum_end: "જાહેર ડેટા પર નિશ્ચિત નિયમો; પૂછવાના પ્રશ્નોની યાદી, આગાહી કે સલાહ નહીં.",
  c_vars_h: "24 સામાન્ય ચલ", c_vars_sub: "સ્થિતિ = છેલ્લા 3 અને 12 મહિનાની હલચલ ચલના પોતાના 10 વર્ષના ઇતિહાસ સામે કેટલી અસામાન્ય છે.",
  c_list_h: "દબાણ વધી રહ્યું છે", c_list_sub: "ચોખ્ખા દબાણ મુજબ ગોઠવેલા ઉદ્યોગો. સંપૂર્ણ દૃશ્ય માટે એક પર ટેપ કરો.",
  c_heat_h: "ઉદ્યોગ × ચલ", c_heat_sub: "દરેક ખાનું = એક્સપોઝર × હાલની હલચલ. ગરમ રંગ = દબાણ વધારે, ઠંડો = ઘટાડે, ખાલી = અસર નથી.",
  c_heat_legend_p: "દબાણ વધારે", c_heat_legend_e: "દબાણ ઘટાડે", c_heat_legend_u: "ચલ અજ્ઞાત",
  st_calm: "શાંત", st_moving: "હલચલ", st_sharp: "તીવ્ર", st_extreme: "અતિ તીવ્ર", st_unknown: "અજ્ઞાત",
  rd_high: "ઊંચું", rd_building: "વધી રહ્યું", rd_low: "ઓછું", rd_insufficient: "અપૂરતો ડેટા",
  c_net: "ચોખ્ખું દબાણ", c_cov: "ડેટા કવરેજ {p}%",
  c_chg: "3 મ {a} · 12 મ {b}", c_z: "z 3 મ {a} · 12 મ {b}", c_acc: "ગતિ ફેરફાર {a}", c_vr: "અસ્થિરતા સામાન્ય કરતાં {a}×",
  c_short: "ટૂંકો ઇતિહાસ", c_stale: "આજે અપડેટ ન થયું; છેલ્લું સારું મૂલ્ય",
  c_pick: "ઉદ્યોગ પસંદ કરો", c_back: "← બધા ઉદ્યોગો",
  c_ch_h: "કઈ દિશામાં દબાણ", c_ch_margin: "માર્જિન", c_ch_volume: "વોલ્યુમ / માંગ", c_ch_wc: "વર્કિંગ કેપિટલની જરૂર", c_ch_debt: "દેવાની ચુકવણી",
  c_ch_up: "વધુ દબાણ", c_ch_down: "રાહત", c_ch_flat: "ખાસ ફેરફાર નહીં",
  c_ch_note: "માર્જિન = ખર્ચ, પોતાના વેચાણ ભાવ અને રૂપિયાની અસર; વોલ્યુમ = માંગની અસર; દેવાની ચુકવણી = વ્યાજ દરની અસર; વર્કિંગ કેપિટલ = પાસ-થ્રુ પહેલાંની કાચા માલની ભાવ હલચલ વત્તા માંગની અસર.",
  c_rank_h: "તેના ચલ, હાલની અસર મુજબ", c_rank_sub: "અસર = એક્સપોઝર × હાલની હલચલ (z, 3 અને 12 મહિનાની સરેરાશ, ±3 સુધી મર્યાદિત).",
  c_col_var: "ચલ", c_col_exp: "એક્સપોઝર", c_col_move: "હલચલ (z)", c_col_imp: "અસર", c_col_state: "સ્થિતિ",
  c_leg_cost: "ખર્ચ: ઉત્પાદનના {w}", c_leg_rev: "પોતાનો વેચાણ ભાવ ({s})", c_leg_fx: "આયાતી ઇનપુટ {m} · નિકાસ {x} (ઉત્પાદનના)", c_leg_model: "{s}", c_pt_adj: "પાસ-થ્રુ પછી",
  c_rise_hurts: "વધારો નુકસાન કરે", c_fall_hurts: "ઘટાડો નુકસાન કરે",
  c_unknown_vars: "અસર છે પણ આજે અજ્ઞાત: {x}.",
  c_basis_h: "વજન ક્યાંથી આવે છે",
  c_basis_cols: "MoSPI સપ્લાય-યુઝ ટેબલ 2023-24 ઉદ્યોગ કૉલમ: {c}.",
  c_basis_ic: "ખરીદેલા ઇનપુટ ઉત્પાદનના {ic} છે; ચલ ઉત્પાદનના {tr} ને ભાવ આપે છે; ઉત્પાદનનો {un} એવા ઇનપુટમાં છે જેનો ભાવ કોઈ સામાન્ય ચલ આપતો નથી.",
  c_basis_excl: "આ પેટા-ઉદ્યોગ માટે બાદ કર્યું [MODEL ફિલ્ટર]: {x}.",
  c_basis_trade: "આયાતી ઇનપુટ હિસ્સો {m}; નિકાસ હિસ્સો {x} [IO 2023-24 પરથી].",
  c_basis_shared: "{x} જેવી જ SUT કૉલમ છે, એટલે ખર્ચ વજન એક જ રાષ્ટ્રીય સરેરાશ છે અને પેટા-ઉદ્યોગના તફાવત પકડતા નથી.",
  c_basis_nocost: "SUT કૉલમ આ ઉદ્યોગના ઇનપુટ મિશ્રણને રજૂ કરતી નથી, એટલે ખર્ચ વજન વાપર્યા નથી; માત્ર રૂપિયો, વ્યાજ દર અને માંગ લાગુ પડે છે.",
  c_basis_top: "સૌથી મોટા ભાવવાળા ઇનપુટ (ઉત્પાદનનો હિસ્સો)",
  c_pt: "પાસ-થ્રુ: {l}. {b}",
  pt_high: "ઊંચું", pt_medium: "મધ્યમ", pt_low: "ઓછું",
  c_card_h: "ક્રેડિટ પ્રશ્નો", c_fail: "નિષ્ફળતાનો મુદ્દો", c_buffer: "બફર", c_q: "ઉધારકર્તાને પૂછવાના પાંચ પ્રશ્નો", c_ews: "ચાલુ ખાતામાં ચેતવણીના સંકેતો",
  c_fsr_h: "RBI સેક્ટર NPA વલણ", c_fsr_parent: "મુખ્ય RBI સેક્ટર ({k}) માટે બતાવ્યું; RBI આ પેટા-ઉદ્યોગ માટે અલગ આંકડા આપતું નથી.",
  c_fsr_none: "RBI ફાઇનાન્શિયલ સ્ટેબિલિટી રિપોર્ટમાં આ ઉદ્યોગ માટે સેક્ટર શ્રેણી નથી.",
  c_fsr_val: "અમારી લીડ-લેગ તપાસ: {v}",
  c_fsr_unit: "GNPA ગુણોત્તર, %",
  c_card_lang: "ક્રેડિટ પ્રશ્નોનું લખાણ હાલ અંગ્રેજીમાં છે (ગુજરાતી બાકી).",
  c_method_h: "પદ્ધતિ, સ્ત્રોત અને મર્યાદાઓ",
  c_disc: "ક્રેડિટ પ્રશ્નો માટે સ્ક્રીનિંગ સાધન; ડિફોલ્ટ સામે ચકાસાયેલું નથી અને આગાહી નથી. માત્ર શૈક્ષણિક; ખરીદ/વેચાણની ભલામણ નથી.",
});
} catch (e) { console.error("credit strings", e); }

let CDATA = null;
const UNIT = {brent: "₹/bbl", natgas: "₹/mmbtu", ironore: "₹/dmt", gold: "₹/troy oz", edible_oil: "₹/t", coal: "WPI", power: "WPI", steel: "WPI", polyester: "WPI", polymers: "WPI",
  cotton: "WPI", cement: "WPI", nonferrous: "index", grains: "index", fertiliser: "index", usdinr: "₹ per US$", in10: "%", repo: "%", cpi: "% y/y", iip: "% y/y", exports: "US$ bn/month", usdemand: "US$ bn/month", freight: "PPI"};
const vname = v => v ? (LANG === "gu" ? v.gu : v.en) : "";
const iname = i => LANG === "gu" ? i.gu : i.en;
const sgn = (x, d = 2) => x == null || !isFinite(x) ? t("unknown_v") : (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(d);
const pctS = (x, kind) => x == null ? t("unknown_v") : sgn(x, kind === "pt" ? 2 : 1) + (kind === "pt" ? " pts" : "%");
const p0 = x => x == null ? t("unknown_v") : (x * 100).toFixed(x < 0.1 ? 1 : 0) + "%";
function levelText(v) {
  if (v.level == null) return t("unknown_v");
  let x = v.level, d = 2;
  if (v.id === "exports") x = x / 1e9; else if (v.id === "usdemand") x = x / 1e3;
  if (Math.abs(x) >= 1000) d = 0; else if (Math.abs(x) >= 100) d = 1;
  return Number(x).toLocaleString("en-IN", {minimumFractionDigits: d, maximumFractionDigits: d});
}
const stChip = st => `<span class="cr-st ${st || "unknown"}">${esc(t("st_" + (st || "unknown")))}</span>`;
const rdPill = r => `<span class="cr-rd ${r}">${esc(t("rd_" + r))}</span>`;
function spark(h) {
  if (!h || h.length < 3) return "";
  const ys = h.map(p => p[1]).filter(y => y != null); const mn = Math.min(...ys), mx = Math.max(...ys), W = 120, H = 30;
  const pts = h.filter(p => p[1] != null).map((p, i, a) => `${(i / (a.length - 1) * W).toFixed(1)},${(H - 2 - (mx > mn ? (p[1] - mn) / (mx - mn) : .5) * (H - 4)).toFixed(1)}`).join(" ");
  return `<svg class="cr-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
}
function varTile(v) {
  const unk = !v.state || v.state === "unknown";
  return `<div class="cr-var card ${v.state || "unknown"}"><div class="cr-vh"><div class="cr-vn">${esc(vname(v))}</div>${stChip(v.state)}</div>
   ${unk ? `<p class="cr-sm">${esc(v.why || t("unknown_v"))}</p>` : `<div class="cr-vl">${levelText(v)} <small>${esc(UNIT[v.id] || "")}</small></div>
   <div class="cr-sm">${esc(t("c_chg", {a: pctS(v.chg3, v.kind), b: pctS(v.chg12, v.kind)}))}</div>
   <div class="cr-sm cr-mut">${esc(t("c_z", {a: sgn(v.z3), b: sgn(v.z12)}))}${v.vol_ratio != null ? " · " + esc(t("c_vr", {a: v.vol_ratio.toFixed(1)})) : ""}${v.short ? " · " + t("c_short") : ""}</div>${spark(v.hist)}`}
   <div class="cr-src"><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.source || "")}</a>${v.as_of ? " · " + t("as_of") + " " + esc(v.as_of) : ""}${v.stale ? ` · <b>${t("c_stale")}</b>` : ""}</div></div>`;
}
const VM = () => Object.fromEntries(CDATA.variables.map(v => [v.id, v]));
function drivers(i, n = 2) {
  const M = VM();
  return i.comps.filter(c => c.c > 0).slice(0, n).map(c => vname(M[c.var])).join(", ");
}
function shape() {
  const I = CDATA.industries, cnt = r => I.filter(i => i.reading === r).length;
  const ins = cnt("insufficient");
  const top = I.filter(i => i.reading === "high" || i.reading === "building").slice(0, 5).map(i => `${iname(i)} (${drivers(i)})`);
  const vs = CDATA.variables.filter(v => v.state === "extreme" || v.state === "sharp").map(vname);
  return `<section class="shape card"><h2>${t("c_shape")}</h2><p class="sum">${esc(t("c_sum_counts", {n: I.length, h: cnt("high"), b: cnt("building"), l: cnt("low"), u: ins ? t("c_sum_ins", {u: ins}) : ""}))}
   ${top.length ? esc(t("c_sum_top", {x: top.join("; ")})) : ""} ${vs.length ? esc(t("c_sum_vars", {x: vs.join(", ")})) : ""}</p><p class="meta">${t("c_sum_end")}</p></section>`;
}
function bar(x, max = 0.6) {
  const w = Math.min(100, Math.abs(x) / max * 50);
  return `<span class="cr-bar"><span class="${x >= 0 ? "p" : "n"}" style="width:${w.toFixed(1)}%;${x >= 0 ? "left:50%" : `right:50%`}"></span></span>`;
}
function listRow(i) {
  return `<a class="cr-row card" href="#cr-${i.id}"><div class="cr-rn">${esc(iname(i))}<div class="cr-sm cr-mut">${esc(drivers(i, 3))}</div></div>
    <div class="cr-rv">${bar(i.net)}<span class="cr-num">${sgn(i.net)}</span>${rdPill(i.reading)}</div></a>`;
}
function heat() {
  const V = CDATA.variables, I = CDATA.industries;
  const head = `<tr><th class="cr-hi"></th>${V.map(v => `<th title="${esc(vname(v))}"><span>${esc(vname(v))}</span></th>`).join("")}</tr>`;
  const rows = I.map(i => {
    const cm = Object.fromEntries(i.comps.map(c => [c.var, c])); const um = new Set(i.unknown.map(u => u.var));
    return `<tr><th class="cr-hi"><a href="#cr-${i.id}">${esc(iname(i))}</a></th>${V.map(v => {
      const c = cm[v.id];
      if (um.has(v.id)) return `<td class="u" title="${esc(vname(v))}: ${t("unknown_v")}">?</td>`;
      if (!c) return `<td></td>`;
      const a = Math.min(1, Math.abs(c.c) / 0.25), col = c.c >= 0 ? "var(--rise)" : "var(--ease)";
      return `<td style="background:color-mix(in srgb, ${col} ${(a * 85 + 6).toFixed(0)}%, transparent)" title="${esc(vname(v))}: ${sgn(c.c, 3)}">${Math.abs(c.c) >= 0.05 ? sgn(c.c, 2).replace(/^\+/, "") : ""}</td>`;
    }).join("")}</tr>`;
  }).join("");
  return `<div class="cr-heat-wrap"><table class="cr-heat">${head}${rows}</table></div>
   <div class="cr-legend"><span><i style="background:var(--rise)"></i>${t("c_heat_legend_p")}</span><span><i style="background:var(--ease)"></i>${t("c_heat_legend_e")}</span><span><i class="u">?</i>${t("c_heat_legend_u")}</span></div>`;
}
function method() {
  const d = CDATA, th = d.thresholds, cv = d.conventions;
  const errs = Object.keys(d.errors || {}).length ? `<li>Source errors today: ${esc(Object.keys(d.errors).join(", "))}</li>` : "";
  return `<h4>What the tab does</h4><ul>
   <li>A fixed set of 24 common variables, each one official or free public series. A variable is never swapped for convenience; if its source fails it shows the last good value (marked) or Unknown.</li>
   <li>Variable metrics (monthly, 10 years): 3- and 12-month change as % (prices) or points (rates, growth); z = latest change ÷ standard deviation of that change over 10 years; acceleration = 3-month z now minus 3 months ago; volatility = std of last 6 monthly changes ÷ 10-year std. State by max(|z3|, |z12|): under 0.75 Calm (Moving if volatility ≥ 1.5× normal), under 1.5 Moving, under 2.5 Sharp, else Extreme.</li>
   <li>Exposure e (signed; + means a rise hurts). <b>Cost legs [IO 2023-24]</b>: purchases of the SUT products the variable prices ÷ industry output, from <a href="${esc(d.sut.url)}" target="_blank" rel="noopener">${esc(d.sut.title)}</a>, ${esc(d.sut.publisher)}, released ${esc(d.sut.released)}; multiplied by (1 − pass-through). <b>Rupee leg [IO-derived]</b>: imported-input share × (1 − pass-through) − export share, using the import-proportionality assumption and allocating each product's exports by output share. <b>[MODEL] legs</b>: fixed sign; strength S/M/W = ${cv.strength.S}/${cv.strength.M}/${cv.strength.W}; own selling-price legs S/M/W = ${cv.rev_strength.S}/${cv.rev_strength.M}/${cv.rev_strength.W} of revenue. Pass-through high/medium/low = ${cv.pass_through.high}/${cv.pass_through.medium}/${cv.pass_through.low} of a cost move passed on, from cited evidence where we have it, else labelled assumption.</li>
   <li>Net pressure = Σ e × zmix, zmix = mean of z3 and z12 capped at ±${th.zclip}. Reading: ≥ ${th.high} High, ≥ ${th.building} Building, else Low; Insufficient data if under half the exposure has data. These cut-offs are fixed conventions, <b>not calibrated</b> to any default outcome.</li>
   <li>Failure point, borrower questions and warning signs come from our industry risk map cards; RBI sector GNPA from Financial Stability Reports (${esc(d.fsr_source)}).</li></ul>
   <h4>Limits</h4><ul>
   <li>Not validated: RBI publishes sector bad-loan ratios only twice a year and since 2020 all sectors fell together; no variable here has a proven lead on NPAs.</li>
   <li>The SUT is national and two years old. Several industries share one SUT column (textiles; non-metallic minerals; chemicals incl. fertilisers; basic iron and steel), so their cost weights are averages.</li>
   <li><b>Calibration — MMF weaving.</b> A first-principles check of an own-account MMF weaving unit against the official national column “Manufacture of textiles + cotton ginning” shows that this column understates exposure to yarn prices. In the 2023-24 Supply-Use Table, synthetic yarn and synthetic textiles are only about 4.2% of that column's output, because the column also covers cotton spinning, ginning and other textile products. For a weaver who buys yarn and sells grey fabric, yarn is the main purchased input. The tab still uses the official national weight so figures stay comparable across industries; treat the MMF weaving polyester-yarn leg as a lower bound until a unit-level weight is adopted. Spreads (fabric vs yarn) are on the Parity tab, not in this common set.</li>
   <li>All-India and global prices, not Surat or Gujarat transaction prices. World Bank prices are global benchmarks converted to ₹; WPI items are wholesale indices. Spreads (selling price vs input) are deliberately not in the common set; see the Parity tab for those.</li>
   <li>Monsoon rainfall is Unknown: IMD does not publish a stable machine-readable series. GST and e-way bill data are not included (no stable official machine-readable feed).</li>${errs}</ul>
   <p>Code and data: <a href="https://github.com/cakashoza-cmyk/macro-core" target="_blank" rel="noopener">github.com/cakashoza-cmyk/macro-core</a> · <code>data/exposure_matrix.json</code>, <code>data/credit.json</code></p>`;
}
function legText(l) {
  if (l.leg === "cost") return `${t("c_leg_cost", {w: p0(l.w)})} <span class="cr-tag">${esc(l.tag)}</span>`;
  if (l.leg === "rev") return `${t("c_leg_rev", {s: l.strength})} <span class="cr-tag">[MODEL]</span>`;
  if (l.leg === "fx") return `${t("c_leg_fx", {m: p0(l.import_share), x: p0(l.export_share)})} <span class="cr-tag">${esc(l.tag)}</span>`;
  return `${l.strength}${l.basis ? " · " + esc(l.basis) : ""} · ${l.e > 0 ? t("c_rise_hurts") : t("c_fall_hurts")} <span class="cr-tag">${esc(l.tag)}</span>`;
}
function chTile(k, x) {
  const dir = x > 0.05 ? "up" : x < -0.05 ? "down" : "flat";
  const ic = dir === "up" ? "▲" : dir === "down" ? "▼" : "■";
  return `<div class="cr-ch ${dir}"><div class="cr-sm cr-mut">${t("c_ch_" + k)}</div><div class="cr-chv"><span>${ic}</span> ${esc(t("c_ch_" + dir))}</div><div class="cr-sm">${sgn(x)}</div></div>`;
}
function fsrChart(g) {
  const pts = g.gnpa; if (!pts.length) return "";
  const mx = Math.max(...pts.map(p => p[1])) * 1.1, W = 100 / pts.length;
  return `<div class="cr-fsr">${pts.map(p => `<div class="cr-fb" style="width:${W}%"><span class="cr-fv">${p[1].toFixed(1)}</span><span class="cr-fbar" style="height:${(p[1] / mx * 100).toFixed(0)}%"></span><span class="cr-fl">${esc(p[0])}</span></div>`).join("")}</div>`;
}
function detail(i) {
  const M = VM(), e = i.expo, pt = e.pass_through;
  const opts = CDATA.industries.slice().sort((a, b) => iname(a).localeCompare(iname(b))).map(x => `<option value="${x.id}"${x.id === i.id ? " selected" : ""}>${esc(iname(x))}</option>`).join("");
  const rows = i.comps.map(c => { const v = M[c.var];
    return `<tr><td><b>${esc(vname(v))}</b><div class="cr-sm cr-mut">${c.legs.map(legText).join("<br>")}</div></td><td class="r">${sgn(c.e, 3)}</td><td class="r">${sgn(c.z)}</td><td class="cr-impc">${bar(c.c, 0.4)}<span class="cr-num">${sgn(c.c, 3)}</span></td><td>${stChip(v && v.state)}</td></tr>`; }).join("");
  const unk = i.unknown.length ? `<p class="cr-sm">${esc(t("c_unknown_vars", {x: i.unknown.map(u => vname(M[u.var])).join(", ")}))}</p>` : "";
  const shared = e.shared_col && e.shared_col.length ? `<li>${esc(t("c_basis_shared", {x: e.shared_col.map(s => iname(CDATA.industries.find(z => z.id === s) || {en: s, gu: s})).join(", ")}))}</li>` : "";
  const top = e.cost_detail && e.cost_detail.length ? `<li>${t("c_basis_top")}: ${e.cost_detail.map(c => `${esc(c.name)} ${p0(c.share)} → ${esc(vname(M[c.var]))} (${esc(c.match)})`).join("; ")}</li>` : "";
  const fsr = i.fsr ? `${i.fsr.parent ? `<p class="cr-sm">${esc(t("c_fsr_parent", {k: i.fsr.key.replace(/_/g, " ")}))}</p>` : ""}${fsrChart(i.fsr)}<p class="cr-sm cr-mut">${t("c_fsr_unit")} · ${esc(CDATA.fsr_source)}</p>` : `<p class="cr-sm">${t("c_fsr_none")}</p>`;
  const card = i.card || {};
  const ews = (card.ews || []).map(x => `<li>${esc(x)}</li>`).join("");
  return `<section class="hero cr-dh"><p class="eyebrow">${t("c_eyebrow")}</p>
     <div class="cr-pick"><a href="#credit">${t("c_back")}</a><label><span class="cr-sm cr-mut">${t("c_pick")}</span><select id="crSel">${opts}</select></label></div>
     <h1>${esc(iname(i))}</h1>
     <div class="cr-dsum">${rdPill(i.reading)}<span class="cr-big">${t("c_net")} <b>${sgn(i.net)}</b></span><span class="cr-sm cr-mut">${esc(t("c_cov", {p: Math.round(i.coverage * 100)}))}</span></div>
     <p class="meta">${t("c_updated", {t: CDATA.generated_ist})}</p></section>
   <div class="notice card">${t("c_notice")}</div>
   <section><div class="sec-head"><h2>${t("c_ch_h")}</h2></div>
     <div class="cr-chs">${chTile("margin", i.channels.margin)}${chTile("volume", i.channels.volume)}${chTile("wc", i.channels.wc)}${chTile("debt", i.channels.debt)}</div>
     <p class="cr-sm cr-mut">${t("c_ch_note")}</p></section>
   <section><div class="sec-head"><h2>${t("c_rank_h")}</h2><p>${t("c_rank_sub")}</p></div>
     <div class="card cr-tblw"><table class="cr-tbl"><thead><tr><th>${t("c_col_var")}</th><th class="r">${t("c_col_exp")}</th><th class="r">${t("c_col_move")}</th><th>${t("c_col_imp")}</th><th>${t("c_col_state")}</th></tr></thead><tbody>${rows}</tbody></table></div>${unk}</section>
   <section class="cr-two">
     <div class="card cr-pad"><h3>${t("c_card_h")}</h3>${t("c_card_lang") ? `<p class="cr-sm cr-mut">${t("c_card_lang")}</p>` : ""}
       <h4>${t("c_fail")}</h4><p>${esc(card.fail || t("unknown_v"))}</p>
       <h4>${t("c_buffer")}</h4><p>${esc(card.buffer || t("unknown_v"))}</p>
       <h4>${t("c_q")}</h4><ol>${(card.q || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol>
       <h4>${t("c_ews")}</h4><ul>${ews}</ul></div>
     <div class="card cr-pad"><h3>${t("c_fsr_h")}</h3>${fsr}<p class="cr-sm">${esc(t("c_fsr_val", {v: card.val || t("unknown_v")}))}</p>
       <h3>${t("c_basis_h")}</h3><ul class="cr-sm">
       <li>${esc(t("c_basis_cols", {c: e.sut_cols.join(" + ")}))}</li>
       ${e.no_cost ? `<li>${esc(t("c_basis_nocost"))}</li>` : `<li>${esc(t("c_basis_ic", {ic: p0(e.ic_share), tr: p0(e.tracked), un: p0(e.untracked)}))}</li>`}
       ${e.excluded && e.excluded.length ? `<li>${esc(t("c_basis_excl", {x: e.excluded.map(x => `${x.name} ${p0(x.share)}`).join(", ")}))}</li>` : ""}
       <li>${esc(t("c_basis_trade", {m: e.import_share == null ? t("unknown_v") : p0(e.import_share), x: p0(e.export_share)}))}</li>
       ${shared}${top}
       <li>${esc(t("c_pt", {l: t("pt_" + pt.level), b: pt.basis}))} <span class="cr-tag">${esc(pt.tag)}</span>${pt.url ? ` <a href="${esc(pt.url)}" target="_blank" rel="noopener">${esc(pt.source)}</a>` : ""}</li></ul></div>
   </section>
   <p class="cr-sm cr-mut">${t("c_disc")}</p>
   <p><a href="#credit">${t("c_back")}</a></p>`;
}
function overview() {
  return `<section class="hero"><p class="eyebrow">${t("c_eyebrow")}</p><h1>${t("c_title")}</h1><p class="lede">${t("c_lede")}</p>
     <p class="meta">${t("c_updated", {t: CDATA.generated_ist})}</p></section>
   <div class="notice card">${t("c_notice")}</div>
   ${shape()}
   <section><div class="sec-head"><h2>${t("c_list_h")}</h2><p>${t("c_list_sub")}</p></div><div class="cr-list">${CDATA.industries.map(listRow).join("")}</div></section>
   <section><div class="sec-head"><h2>${t("c_heat_h")}</h2><p>${t("c_heat_sub")}</p></div>${heat()}</section>
   <section><div class="sec-head"><h2>${t("c_vars_h")}</h2><p>${t("c_vars_sub")}</p></div><div class="cr-vars">${CDATA.variables.map(varTile).join("")}</div></section>
   <section class="card method"><details><summary>${t("c_method_h")}</summary><div>${method()}</div></details></section>`;
}
window.renderCreditView = function () {
  const v = document.getElementById("view-credit"); if (!v || v.hidden) return;
  try {
    if (!CDATA) { v.innerHTML = `<section class="hero"><p class="meta">…</p></section>`; return; }
    const h = location.hash || "";
    const i = h.startsWith("#cr-") ? CDATA.industries.find(x => x.id === h.slice(4)) : null;
    v.innerHTML = i ? detail(i) : overview();
    const sel = document.getElementById("crSel");
    if (sel) sel.addEventListener("change", () => { location.hash = "#cr-" + sel.value; });
  } catch (e) {
    console.error(e);
    v.innerHTML = `<section class="hero"><p class="sum">Credit risk view could not be drawn (${esc(e.message)}). Other tabs are unaffected.</p></section>`;
  }
};
fetch("data/credit.json?v=" + Date.now()).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(d => { CDATA = d; window.renderCreditView(); })
  .catch(e => { const v = document.getElementById("view-credit"); if (v) v.innerHTML = `<section class="hero"><p class="sum">Credit risk data could not be loaded (${esc(e.message)}). Please refresh.</p></section>`; });
})();
