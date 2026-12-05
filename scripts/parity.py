"""Parity screen: finished-goods (FG) price vs primary raw-material (RM) price, per industry.
Free public sources only, no keys, no LLM. Writes data/parity.json.

Three kinds of row:
  price  - both legs are real prices in the same units -> a true FG/RM multiple (World Bank Pink Sheet; China exchange quotes).
  index  - only India WPI price indices exist -> FG index / RM index is a RELATIVE MARGIN TREND, read only against its own
           history (percentile, 3m / 12m change). It is NOT a price multiple, so the user-supplied thresholds do not apply.
  unknown- no free official data for at least one leg; we say what is missing.
Thresholds shown are the user's indicative quick-screen levels (AI-supplied, unverified). Status labels come from fixed rules."""
import json, re, io, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "parity.json"
CACHE = ROOT / "data" / "wpi_items.json"
MON = {m: i for i, m in enumerate(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], 1)}
WPI_URL = "https://esankhyiki.mospi.gov.in/"
WB_PAGE = "https://www.worldbank.org/en/research/commodity-markets"
WB_FALLBACK = "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx"
SINA_URL = "https://finance.sina.com.cn/futures/quotes/{}.shtml"
HIST_YEARS = 10
GCAL_TO_MMBTU = 3.96832  # 1 Gcal = 3.96832 MMBtu (unit conversion)

# ---------------------------------------------------------------- WPI item selectors
# (group_code, sub_group, item). item None -> the sub-group aggregate row. Names exactly as in the MoSPI API.
def W(g, sg, it=None):
    return (g, sg, it)

# ---------------------------------------------------------------- rows
def V_wpi(fg, rm, fg_old=None, rm_old=None, fg_name="", rm_name="", note=""):
    return dict(kind="wpi", fg=fg, rm=rm, fg_old=fg_old, rm_old=rm_old, fg_name=fg_name, rm_name=rm_name, note=note)

WPI_SRC = "Office of the Economic Adviser, Wholesale Price Index (base 2022-23; base 2011-12 for older months where joined), via MoSPI eSankhyiki API"
WB_SRC = "World Bank Commodity Price Data (Pink Sheet), monthly averages"
SINA_SRC = "Sina Finance public quote feed (unofficial), rolling main futures contract"

ROWS = [
 # ------------------------------------------------ NATURAL: metals, energy, agri
 dict(id="aluminium", cat="natural", name="Aluminium", rm_label="Alumina", fg_label="Aluminium ingot", thr=[5.0, 5.5],
      thr_note="Aluminium/Alumina ≥ 5.0–5.5x; power is a major secondary cost",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Precious And Other Non-Ferrous Metals", "Aluminium Semi-Finished Products (Ingots, Billets, And Wire Bars)"),
                   W("1314000000", "Manufacture Of Basic Precious And Other Non-Ferrous Metals", "Alumina/Aluminium Oxide"),
                   fg_name="WPI aluminium ingots, billets & wire bars", rm_name="WPI alumina")],
      missing="Alumina price in US$ or ₹ per tonne (published by paid services; the World Bank publishes aluminium but not alumina). Power cost is not included."),
 dict(id="copper", cat="natural", name="Copper rod", rm_label="Copper cathode", fg_label="Copper wire bars / rod", thr=[1.08, 1.12],
      thr_note="Rod/Scrap ≥ 1.08–1.12x",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Precious And Other Non-Ferrous Metals", "Copper Wire Bars"),
                   W("1314000000", "Manufacture Of Basic Precious And Other Non-Ferrous Metals", "Copper Cathodes And Sections Of Cathodes"),
                   fg_old=W("1314000000", "Manufacture of non-ferrous metals incl. precious metals", "Copper shapes - bars/rods/plates/strips"),
                   rm_old=W("1314000000", "Manufacture of non-ferrous metals incl. precious metals", "Copper metal/copper rings"),
                   fg_name="WPI copper wire bars", rm_name="WPI copper cathodes")],
      missing="Copper rod and scrap prices in ₹/t (LME and Indian rod premiums are paid data)."),
 dict(id="zinc", cat="natural", name="Zinc", rm_label="Zinc concentrate", fg_label="Zinc ingot", thr=[1.15, 1.20],
      thr_note="Zinc/Concentrate ≥ 1.15–1.20x",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Precious And Other Non-Ferrous Metals", "Non-Alloyed Zinc"),
                   W("1103000000", "Metallic Minerals", "Zinc Concentrate"),
                   fg_old=W("1314000000", "Manufacture of non-ferrous metals incl. precious metals", "Zinc metal/zinc blocks"),
                   rm_old=W("1103000000", "Metallic minerals", "Zinc concentrate"),
                   fg_name="WPI non-alloyed zinc", rm_name="WPI zinc concentrate")],
      missing="Zinc concentrate price and treatment charges (paid data). The World Bank zinc price is metal only."),
 dict(id="ferro", cat="natural", name="Ferro alloys", rm_label="Manganese ore", fg_label="Ferro-manganese / silico-manganese", thr=[2.0, 3.0],
      thr_note="Alloy/Ore ≥ 2.0–3.0x; power is key",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Iron And Steel", "Ferro-Manganese/Ferrosilico Manganese"),
                   W("1103000000", "Metallic Minerals", "Manganese Ore"),
                   fg_old=W("1314000000", "Inputs into steel making", "Ferromanganese"),
                   rm_old=W("1103000000", "Metallic minerals", "Manganese ore"),
                   fg_name="WPI ferro-manganese / silico-manganese", rm_name="WPI manganese ore")],
      missing="Manganese ore and ferro-alloy prices in ₹/t (MOIL notifies ore prices in PDFs; alloy prices are paid data). Power cost is not included."),
 dict(id="power", cat="natural", name="Thermal power", rm_label="Non-coking coal", fg_label="Thermal (coal) electricity", thr=None,
      thr_note="Use coal cost per kWh vs tariff; tariff must cover coal + fixed + debt",
      views=[V_wpi(W("1203000000", "Thermal Electricity", "Thermal Coal Electricity"),
                   W("1201000000", "Non-Coking Coal", None),
                   fg_name="WPI thermal coal electricity", rm_name="WPI non-coking coal")],
      missing="Coal landed cost per kWh and the applicable tariff (GERC/CERC orders are PDFs; exchange prices are not a free feed we can read reliably)."),
 dict(id="sugar", cat="natural", name="Sugar", rm_label="Sugarcane", fg_label="Sugar", thr=[10.0, 11.0],
      thr_note="Sugar/Cane ≥ 10–11x (per quintal basis; plus molasses/power credit)",
      views=[V_wpi(W("1301000000", "Manufacture Of Sugar", "Sugar Incl. Sugar Cube"),
                   W("1101000000", "Other Food Articles", "Sugarcane"),
                   fg_old=W("1301000000", "Manufacture of sugar, molasses & honey", "Sugar"),
                   rm_old=W("1101000000", "Other food articles", "Sugarcane"),
                   fg_name="WPI sugar", rm_name="WPI sugarcane")],
      norm=dict(kind="sugar"),
      missing="Ex-mill sugar price in ₹/quintal from an official free feed (trade sources only)."),
 dict(id="edible_oil", cat="natural", name="Edible oil (crushing)", rm_label="Oilseed", fg_label="Crude oil (edible)", thr=[2.2, 2.6],
      thr_note="Oil/Seed ≥ 2.2–2.6x after meal credit; unit-specific",
      views=[dict(kind="wb_crush"),
             V_wpi(W("1301000000", "Manufacture Of Vegetable And Animal Oils And Fats", "Groundnut Or Peanut Oil"),
                   W("1102000000", "Oil Seeds", "Groundnut Seed"),
                   fg_old=W("1301000000", "Manufacture of vegetable and animal oils and fats", "Groundnut oil"),
                   rm_old=W("1102000000", "Oil seeds", "Groundnut seed"),
                   fg_name="WPI groundnut oil (India)", rm_name="WPI groundnut seed (India)")],
      missing="Indian oil and seed prices in ₹/quintal from an official free feed (Agmarknet needs an API key and gives mandi seed prices only)."),
 dict(id="poultry", cat="natural", name="Poultry", rm_label="Poultry feed (maize + soymeal)", fg_label="Chicken", thr=[1.30, 1.40],
      thr_note="Chicken/Feed ≥ 1.30–1.40x",
      views=[V_wpi(W("1101000000", "Eggs, Meat & Fish", "Poultry Chicken"),
                   W("1301000000", "Manufacture Of Prepared Animal Feeds", "Husk/Grain-Based Animal, Poultry/Aquatic Feed"),
                   fg_name="WPI poultry chicken", rm_name="WPI grain-based animal & poultry feed")],
      missing="Broiler farm-gate price and feed price in ₹/kg (trade and association sources only)."),
 # ------------------------------------------------ MAN-MADE: steel, cement, fibres, chemicals, polymers, paper, paints
 dict(id="rerolling", cat="manmade", name="Steel re-rolling", rm_label="Billet", fg_label="Rebar (bars & rods)", thr=[1.15, 1.20],
      thr_note="Rebar/Billet ≥ 1.15–1.20x; below = under parity",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Iron And Steel", "Bars And Rods Of Mild Steel"),
                   W("1314000000", "Manufacture Of Basic Iron And Steel", "Mild Steel (Ms) Billets"),
                   fg_name="WPI bars & rods of mild steel", rm_name="WPI MS billets")],
      missing="Rebar and billet market prices in ₹/t (published by paid services such as BigMint)."),
 dict(id="hrc", cat="manmade", name="Steel: HRC", rm_label="Slab", fg_label="HR coil", thr=[1.08, 1.12],
      thr_note="HRC/Slab ≥ 1.08–1.12x",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Iron And Steel", "Hot Rolled Steel Coils/Sheets/Strips"),
                   W("1314000000", "Manufacture Of Basic Iron And Steel", "Mild Steel (Ms) Ingots"),
                   fg_name="WPI hot-rolled coils/sheets", rm_name="WPI MS ingots (slab proxy)",
                   note="The 2022-23 WPI has no mild-steel slab item, so MS ingots stand in as the semi-finished input.")],
      missing="Slab and HRC market prices in ₹/t (paid services)."),
 dict(id="sponge", cat="manmade", name="Sponge iron", rm_label="Iron ore (+ coal)", fg_label="Sponge iron / DRI", thr=[1.25, 1.35],
      thr_note="Use sponge iron/RM basket; unit-specific, typically ≥1.25–1.35x",
      views=[V_wpi(W("1314000000", "Manufacture Of Basic Iron And Steel", "Sponge Iron/Iron Pellets/Hot Briquette Iron"),
                   W("1103000000", "Metallic Minerals", "Iron Ore"),
                   fg_old=W("1314000000", "Inputs into steel making", "Sponge iron/direct reduced iron (dri)"),
                   rm_old=W("1103000000", "Metallic minerals", "Iron ore"),
                   fg_name="WPI sponge iron / pellets / HBI", rm_name="WPI iron ore",
                   note="Iron ore only: indices cannot be added into an ore + coal basket without plant-level weights.")],
      missing="Iron ore and non-coking coal landed prices in ₹/t, and the unit's ore and coal consumption per tonne, to build the k₁×ore + k₂×coal basket."),
 dict(id="cement", cat="manmade", name="Cement", rm_label="Clinker", fg_label="Cement (OPC)", thr=[1.35, 1.45],
      thr_note="Cement/Clinker ≥ 1.35–1.45x; also track coal separately",
      views=[V_wpi(W("1313000000", "Manufacture Of Cement, Lime And Plaster", "Ordinary Portland Cement (OPC)"),
                   W("1313000000", "Manufacture Of Cement, Lime And Plaster", "Cement Clinkers"),
                   fg_old=W("1313000000", "Manufacture of cement, lime and plaster", "Ordinary portland cement"),
                   rm_old=W("1313000000", "Manufacture of cement, lime and plaster", "Clinker"),
                   fg_name="WPI ordinary Portland cement", rm_name="WPI cement clinker")],
      missing="Clinker and cement prices in ₹/t (no official free price series)."),
 dict(id="spinning", cat="manmade", name="Cotton spinning", rm_label="Raw cotton", fg_label="Cotton yarn", thr=[1.25, 1.35],
      thr_note="Yarn/Cotton ≥ 1.25–1.35x",
      views=[V_wpi(W("1304000000", "Preparation And Spinning Of Textile Fibres", "Cotton Yarn Incl. Hosiery Yarn (Grey/Unbleached, Bleached, Dyed, Or Otherwise Processed)"),
                   W("1102000000", "Fibres", "Raw Cotton"),
                   fg_old=W("1304000000", "Preparation and spinning of textile fibres", "Cotton yarn"),
                   rm_old=W("1102000000", "Fibres", "Raw cotton"),
                   fg_name="WPI cotton yarn", rm_name="WPI raw cotton")],
      missing="Cotton (₹/candy) and count-wise yarn prices (₹/kg) from an official free feed."),
 dict(id="weaving", cat="manmade", name="Weaving (man-made fibre)", rm_label="Polyester yarn", fg_label="Synthetic woven fabric", thr=[1.20, 1.30],
      thr_note="Fabric/Yarn ≥ 1.20–1.30x",
      views=[V_wpi(W("1304000000", "Weaving Of Textiles", "Woven Fabrics Of Synthetic Staple/Man-Made Filament Yarn"),
                   W("1310000000", "Manufacture Of Man-Made Fibres", "Synthetic Polyster Yarn"),
                   fg_old=W("1304000000", "Weaving & finishing of textiles", "Synthetic fabric others"),
                   rm_old=W("1304000000", "Preparation and spinning of textile fibres", "Synthetic yarn"),
                   fg_name="WPI woven fabrics of synthetic / man-made filament yarn", rm_name="WPI synthetic polyester yarn"),
             V_wpi(W("1304000000", "Preparation And Spinning Of Textile Fibres", "Cotton Woven/ Knitted Fabrics"),
                   W("1304000000", "Preparation And Spinning Of Textile Fibres", "Cotton Yarn Incl. Hosiery Yarn (Grey/Unbleached, Bleached, Dyed, Or Otherwise Processed)"),
                   fg_old=W("1304000000", "Weaving & finishing of textiles", "Cotton woven cloth"),
                   rm_old=W("1304000000", "Preparation and spinning of textile fibres", "Cotton yarn"),
                   fg_name="WPI cotton woven/knitted fabrics", rm_name="WPI cotton yarn")],
      missing="Surat grey-fabric and yarn prices (₹/metre, ₹/kg): not published by any official free source."),
 dict(id="polymers", cat="manmade", name="Polymers", rm_label="Propylene (monomer)", fg_label="Polypropylene", thr=[1.10, 1.20],
      thr_note="Polymer/Monomer ≥ 1.10–1.20x",
      views=[dict(kind="sina", fg_sym="PP0", rm_sym="PL0", fg_name="Polypropylene futures, Dalian", rm_name="Propylene futures, Zhengzhou", unit="CNY/t"),
             V_wpi(W("1310000000", "Manufacture Of Plastics And Synthetic Rubber In Primary Forms", "Polypropylene Incl. Co-Polymer"),
                   W("1202000000", None, "Naphtha"),
                   fg_name="WPI polypropylene (India)", rm_name="WPI naphtha (India; feedstock, not monomer)")],
      missing="Indian propylene and PP prices in ₹/t (producer price lists are not an official free data series)."),
 dict(id="paper", cat="manmade", name="Paper", rm_label="Pulp", fg_label="Paper", thr=[1.40, 1.60],
      thr_note="Paper/Pulp ≥ 1.40–1.60x",
      views=[dict(kind="sina", fg_sym="OP0", rm_sym="SP0", fg_name="Offset printing paper futures, Shanghai", rm_name="Bleached softwood kraft pulp futures, Shanghai", unit="CNY/t",
                  thr_ok=False, thr_why="Offset paper is made mostly from hardwood pulp and fillers, so its price sits below softwood pulp: this ratio is not like-for-like and the 1.40–1.60x screen cannot be applied. Read it only against its own history.")],
      missing="Indian paper and pulp prices in ₹/t; the 2022-23 WPI has paper items but no pulp item."),
 dict(id="paints", cat="manmade", name="Paints", rm_label="TiO₂ + resin basket", fg_label="Paint", thr=[1.30, 1.50],
      thr_note="Paint/RM basket ≥ 1.30–1.50x",
      views=[dict(kind="unknown")],
      missing="Titanium dioxide and resin prices: neither is in the 2022-23 WPI or the World Bank Pink Sheet, and trade prices are paid data. Needed: TiO₂ ₹/kg, resin ₹/kg and the k₁/k₂ recipe weights."),
 dict(id="urea", cat="manmade", name="Urea", rm_label="Natural gas (LNG)", fg_label="Urea", thr=None,
      thr_note="Use gas break-even $/mmbtu; urea/gas ratio is not clean",
      views=[dict(kind="wb_urea")],
      norm=dict(kind="urea"),
      missing="India's pooled gas price (notified by PPAC in PDFs) and Indian urea is price-controlled, so this is a global (import-parity) view."),
 dict(id="caustic", cat="manmade", name="Caustic soda", rm_label="Salt (+ power)", fg_label="Caustic soda", thr=None,
      thr_note="Use caustic/salt multiple; usually high but power-sensitive",
      views=[V_wpi(W("1310000000", "Manufacture Of Basic Chemicals", "Caustic Soda (Sodium Hydroxide)"),
                   W("1301000000", "Manufacture Of Other Food Products", "Salt"),
                   fg_old=W("1310000000", "Manufacture of basic chemicals", "Caustic soda (sodium hydroxide)"),
                   rm_old=W("1301000000", "Manufacture of processed condiments & salt", "Salt"),
                   fg_name="WPI caustic soda", rm_name="WPI salt",
                   note="Power, the biggest cost in chlor-alkali, is not in this ratio.")],
      missing="Caustic soda, salt and industrial power prices per tonne / kWh (no official free price feed)."),
 dict(id="tiles", cat="manmade", name="Tiles / ceramics", rm_label="Natural gas", fg_label="Ceramic tiles", thr=None,
      thr_note="Use tiles/gas cost; unit-specific",
      views=[V_wpi(W("1313000000", "Manufacture Of Refractory Products", "Ceramic Tiles"),
                   W("1204000000", None, "Natural Gas"),
                   rm_old=W("1104000000", None, "Natural gas"),
                   fg_old=W("1313000000", "Manufacture of refractory products", "Ceramic tiles (vitrified tiles)"),
                   fg_name="WPI ceramic tiles", rm_name="WPI natural gas")],
      missing="Morbi tile prices (₹/box) and delivered gas price (₹/scm): not in an official free feed."),
 dict(id="bricks", cat="manmade", name="Bricks", rm_label="Coal", fg_label="Bricks", thr=None,
      thr_note="Bricks/Coal multiple; unit-specific",
      views=[V_wpi(W("1313000000", "Manufacture Of Clay Building Materials", "Bricks & Tiles ( Non Ceramic )"),
                   W("1201000000", "Non-Coking Coal", None),
                   fg_name="WPI bricks & tiles (non-ceramic)", rm_name="WPI non-coking coal")],
      missing="Local brick (₹/1,000) and coal (₹/t) prices: not in an official free feed."),
]

NORMS = {
 "urea": dict(value=5.5, unit="Gcal per tonne of urea",
              text="Department of Fertilizers target energy norm for Group I gas-based urea units under New Urea Policy-2015 (Group II 6.2, Group III 6.5 Gcal/t).",
              src="Lok Sabha unstarred question 4310, 28 Mar 2017 (Department of Fertilizers)", url="https://sansad.in/getFile/loksabhaquestions/annex/11/AU4310.pdf?source=pqals"),
 "crush": dict(oil=11 / 60, meal=44 / 60,
               text="One 60-lb bushel of soybeans yields about 11 lb of oil and 44 lb of meal (CME board-crush standard).",
               src="CME Group, Understanding Soybean Crush", url="https://www.cmegroup.com/education/courses/introduction-to-grains-and-oilseeds/understanding-soybean-crush.html"),
 "sugar": dict(frp=365.0, recovery=10.25, season="2026-27", msp=31.0,
               src="PIB, Cabinet approves FRP of Rs 365/qtl for sugar season 2026-27 (5 May 2026); sugar Minimum Selling Price Rs 31/kg (Sugar Price (Control) Order, unchanged since 2019)",
               url="https://pib.gov.in/newsite/archiveContent.aspx?relid=288558"),
}


# ---------------------------------------------------------------- sources
def wpi_year(F, base, group, year):
    def get(page):
        u = f"https://api.mospi.gov.in/api/wpi/getWpiRecords?base_year={base}&group_code={group}&year={year}&Format=JSON&limit=200&page={page}"
        for i in range(4):
            r = json.loads(F.get(u, timeout=90, tries=3))
            if "meta_data" in r or r.get("msg") == "No Data Found":
                return r
            time.sleep(3 * (i + 1))
        raise ValueError(f"WPI API bad reply {group} {year}: {str(r)[:120]}")
    r = get(1)
    rows = r.get("data") or []
    tp = (r.get("meta_data") or {}).get("totalPages", 1)
    if tp > 1:
        with ThreadPoolExecutor(4) as ex:
            for rr in ex.map(get, range(2, tp + 1)):
                rows += rr.get("data") or []
    return rows


def wpi_key(sel):
    g, sg, it = sel
    return f"{g}|{(sg or '').lower()}|{(it or '').lower()}"


def wpi_match(rows, base):
    """-> {key: {YYYY-MM: value}} for rows that are items, or sub-group aggregates (item and sub-sub-group empty)."""
    sg_f, ssg_f = ("sub_group", "sub_sub_group") if base == "2022-23" else ("subgroup", "sub_subgroup")
    out = {}
    for x in rows:
        v = x.get("index_value")
        it = x.get("item")
        if v in (None, "") or (x.get(sg_f) is None and it is None):
            continue  # group / major-group aggregate
        if it is None and x.get(ssg_f) is not None:
            continue  # sub-sub-group aggregate
        g = x.get("_g")
        k = f"{g}|{(x.get(sg_f) or '').lower()}|{(it or '').lower()}"
        out.setdefault(k, {})[f"{int(x['year'])}-{MON[x['month']]:02d}"] = float(v)
    return out


def refresh_wpi(F, now, errs):
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    want = {"2022-23": set(), "2011-12": set()}
    for R in ROWS:
        for v in R["views"]:
            if v.get("kind") != "wpi":
                continue
            want["2022-23"] |= {wpi_key(v["fg"]), wpi_key(v["rm"])}
            for s in (v.get("fg_old"), v.get("rm_old")):
                if s:
                    want["2011-12"].add(wpi_key(s))
    years = {"2022-23": [now.year - 1, now.year], "2011-12": []}  # the old base ended Apr 2026: frozen history, kept in the cache
    tried = cache.setdefault("_tried", {})
    for base, yrs in years.items():
        cb = cache.setdefault(base, {})
        tb = set(tried.get(base, []))
        groups = sorted({k.split("|")[0] for k in want[base]})
        for g in groups:
            new_keys = [k for k in want[base] if k.startswith(g + "|") and k not in cb and k not in tb]
            ylist = list(range(2012 if base == "2011-12" else 2023, now.year + 1)) if new_keys else yrs
            ok = True
            for y in ylist:
                try:
                    rows = wpi_year(F, base, g, y)
                    for x in rows:
                        x["_g"] = g
                    for k, ser in wpi_match(rows, base).items():
                        if k in want[base]:
                            cb.setdefault(k, {}).update(ser)
                except Exception as e:
                    ok = False
                    errs[f"wpi_{base}_{g}_{y}"] = f"{type(e).__name__}: {e}"[:160]
            if ok:
                tb |= set(new_keys)  # searched the full history once; do not search again if absent
        tried[base] = sorted(tb)
    cache["_meta"] = dict(updated=now.strftime("%Y-%m-%d %H:%M"), note="Selected WPI item indices; new base refreshed each run (current and previous year), old base kept as history.")
    CACHE.write_text(json.dumps(cache, indent=0, sort_keys=True))
    return cache


def to_series(d):
    if not d:
        return pd.Series(dtype=float)
    return pd.Series({pd.Period(k, "M").to_timestamp(how="end").normalize(): v for k, v in d.items()}).sort_index()


def wb_monthly(F, errs):
    url = WB_FALLBACK
    try:
        page = F.get(WB_PAGE, {"User-Agent": "Mozilla/5.0"}, timeout=45, tries=2).decode("utf-8", "ignore")
        m = re.findall(r'https://thedocs\.worldbank\.org[^"\']+CMO-Historical-Data-Monthly\.xlsx', page)
        if m:
            url = sorted(set(m))[-1]
    except Exception as e:
        errs["wb_page"] = f"{type(e).__name__}: {e}"[:160]
    df = pd.read_excel(io.BytesIO(F.get(url, timeout=120, tries=3)), "Monthly Prices", header=None)
    hdr = [str(h).strip() if isinstance(h, str) else h for h in df.iloc[4].tolist()]
    out = {}
    for i, h in enumerate(hdr):
        if not isinstance(h, str):
            continue
        vals = {}
        for j in range(6, len(df)):
            p, v = df.iat[j, 0], df.iat[j, i]
            if isinstance(p, str) and re.match(r"^\d{4}M\d{2}$", p) and isinstance(v, (int, float)) and np.isfinite(v):
                vals[pd.Period(p.replace("M", "-"), "M").to_timestamp(how="end").normalize()] = float(v)
        if vals:
            out[re.sub(r"\s+", " ", h.replace("*", "")).strip()] = pd.Series(vals).sort_index()
    return out, url


# ---------------------------------------------------------------- stats
def tail_years(s, years=HIST_YEARS):
    s = s.dropna()
    return s[s.index > s.index[-1] - pd.DateOffset(years=years)]


def stats(r, daily=False):
    h = tail_years(r)
    cur = float(h.iloc[-1])
    pct = float((h <= cur).mean() * 100)
    def chg(months):
        past = h[h.index <= h.index[-1] - pd.DateOffset(months=months)]
        if past.empty:
            return None
        return round((cur / float(past.iloc[-1]) - 1) * 100, 1)
    m = h.resample("ME").last().dropna() if daily else h
    return dict(value=round(cur, 4), as_of=h.index[-1].strftime("%Y-%m-%d"), pctl=round(pct), n=int(len(m)),
                hist_start=h.index[0].strftime("%Y-%m-%d"), months=int(len(m)),
                chg3m=chg(3), chg12m=chg(12), p20=round(float(h.quantile(0.2)), 4), p80=round(float(h.quantile(0.8)), 4),
                median=round(float(h.median()), 4))


def hist_pts(r, daily=False, max_pts=160):
    h = tail_years(r)
    last_d, last_v = h.index[-1], float(h.iloc[-1])
    if daily:
        h = h.resample("W").last().dropna()
        if len(h) and h.index[-1] > last_d:
            h = h[h.index <= last_d]
        if last_d not in h.index:
            h = pd.concat([h, pd.Series({last_d: last_v})])
    step = max(1, len(h) // max_pts)
    pts = h.iloc[::step]
    if pts.index[-1] != h.index[-1]:
        pts = pd.concat([pts, h.iloc[-1:]])
    return [[i.strftime("%Y-%m-%d"), round(float(v), 4)] for i, v in pts.items()]


def trend_status(pct, enough):
    if not enough:
        return "short"
    return "weak" if pct <= 20 else "strong" if pct >= 80 else "normal"


def price_status(m, thr, be):
    if be is not None and m < be:
        return "below_be"
    if thr:
        return "below_thr" if m < thr[0] else "near_thr" if m < thr[1] else "above_thr"
    if be is not None:
        return "above_be"
    return "no_thr"


def leg(name, src, url, s, unit, dec=1):
    return dict(name=name, source=src, url=url, value=round(float(s.iloc[-1]), dec if dec else 0), as_of=s.index[-1].strftime("%Y-%m-%d"), unit=unit)


# ---------------------------------------------------------------- view builders
def build_wpi_view(v, cache, notes):
    new, old = cache.get("2022-23", {}), cache.get("2011-12", {})
    fg, rm = to_series(new.get(wpi_key(v["fg"]))), to_series(new.get(wpi_key(v["rm"])))
    if fg.empty or rm.empty:
        miss = [n for n, s in ((v["fg_name"], fg), (v["rm_name"], rm)) if s.empty]
        return dict(kind="wpi", mode="unknown", fg_name=v["fg_name"], rm_name=v["rm_name"], why="No WPI data found for: " + ", ".join(miss))
    r_new = (fg / rm).dropna()
    r_new = r_new[np.isfinite(r_new)]
    joined = dict(spliced=False, start=r_new.index[0].strftime("%Y-%m-%d"))
    r = r_new
    if v.get("fg_old") and v.get("rm_old"):
        fo, ro = to_series(old.get(wpi_key(v["fg_old"]))), to_series(old.get(wpi_key(v["rm_old"])))
        if not fo.empty and not ro.empty:
            r_old = (fo / ro).dropna()
            ov = pd.concat([r_new, r_old], axis=1, keys=["n", "o"], sort=True).dropna()
            if len(ov) >= 12:
                c = float(ov["n"].corr(ov["o"]))
                if np.isfinite(c) and c >= 0.8:
                    k = float((ov["n"] / ov["o"]).mean())
                    early = r_old[r_old.index < r_new.index[0]] * k
                    r = pd.concat([early, r_new]).sort_index()
                    joined = dict(spliced=True, start=r.index[0].strftime("%Y-%m-%d"), overlap_months=int(len(ov)), overlap_corr=round(c, 2), new_from=r_new.index[0].strftime("%Y-%m-%d"))
                else:
                    joined["splice_rejected"] = dict(overlap_months=int(len(ov)), overlap_corr=round(c, 2) if np.isfinite(c) else None)
    st = stats(r)
    enough = st["months"] >= 36
    return dict(kind="wpi", mode="index", fg=leg(v["fg_name"], WPI_SRC, WPI_URL, fg, "index (2022-23 = 100)"),
                rm=leg(v["rm_name"], WPI_SRC, WPI_URL, rm, "index (2022-23 = 100)"),
                unit="index ratio (2022-23 = 1.00)", dec=3, **st, hist=hist_pts(r), joined=joined, note=v.get("note", ""),
                status=trend_status(st["pctl"], enough), short=not enough)


def build_price_view(kind, R, wb, wb_url, sina):
    thr = R.get("thr")
    if kind == "wb_crush":
        need = ["Soybeans", "Soybean oil", "Soybean meal"]
        if not all(n in wb for n in need):
            return dict(kind=kind, mode="unknown", why="World Bank soybean series not available today")
        seed, oil, meal = wb["Soybeans"], wb["Soybean oil"], wb["Soybean meal"]
        N = NORMS["crush"]
        df = pd.concat([seed, oil, meal], axis=1, keys=["s", "o", "m"], sort=True).dropna()
        r = df.o / df.s
        be = (1 - N["meal"] * df.m / df.s) / N["oil"]  # oil/seed multiple at which oil + meal value just pays for the seed
        st = stats(r)
        cur_be = round(float(be.iloc[-1]), 3)
        return dict(kind=kind, mode="price", geo="Global (World Bank benchmarks)",
                    fg=leg("Soybean oil", WB_SRC, WB_PAGE, oil, "US$/t", 0), rm=leg("Soybeans", WB_SRC, WB_PAGE, seed, "US$/t", 0),
                    extra=[leg("Soybean meal (by-product credit)", WB_SRC, WB_PAGE, meal, "US$/t", 0)],
                    unit="× (oil ÷ seed, US$/t ÷ US$/t)", dec=2, **st, hist=hist_pts(r), be=cur_be, be_hist=hist_pts(be),
                    be_text="Raw-material-only break-even after meal credit: oil ÷ seed must be at least (1 − 0.733 × meal ÷ seed) ÷ 0.183.",
                    norm=dict(text=N["text"], src=N["src"], url=N["url"]),
                    status=price_status(st["value"], thr, cur_be), thr_status=price_status(st["value"], thr, None),
                    trend=trend_status(st["pctl"], st["months"] >= 36), wb_url=wb_url,
                    caveat="Global benchmark prices (soybeans and meal: US/Argentina export quotes; oil: Dutch FOB). Indian groundnut/soy crushers face different local prices and duties. The pasted 2.2–2.6x screen's basis ('after meal credit') is unclear, so it is compared with the plain oil ÷ seed multiple.")
    if kind == "wb_urea":
        if not ("Urea" in wb and "Liquefied natural gas, Japan" in wb):
            return dict(kind=kind, mode="unknown", why="World Bank urea / LNG series not available today")
        urea, gas = wb["Urea"], wb["Liquefied natural gas, Japan"]
        N = NORMS["urea"]
        mm = N["value"] * GCAL_TO_MMBTU
        df = pd.concat([urea, gas], axis=1, keys=["u", "g"], sort=True).dropna()
        r = df.u / (df.g * mm)
        bk = df.u / mm
        st = stats(r)
        return dict(kind=kind, mode="price", geo="Global (World Bank benchmarks; Asian LNG)",
                    fg=leg("Urea (Middle East, bulk)", WB_SRC, WB_PAGE, urea, "US$/t", 1), rm=leg("LNG, Japan", WB_SRC, WB_PAGE, gas, "US$/mmbtu", 2),
                    extra=[dict(name="Gas break-even for urea (gas-only)", value=round(float(bk.iloc[-1]), 2), unit="US$/mmbtu", as_of=st["as_of"],
                                source=f"Urea price ÷ {mm:.2f} mmbtu per tonne ({N['value']} Gcal/t × {GCAL_TO_MMBTU})", url=N["url"])],
                    unit=f"× (urea ÷ gas cost per tonne at {N['value']} Gcal/t)", dec=2, **st, hist=hist_pts(r), be=1.0, be_hist=None,
                    be_text=f"At 1.00× the urea price only just pays for the gas ({N['value']} Gcal ≈ {mm:.1f} mmbtu per tonne), before any other cost.",
                    norm=dict(text=N["text"], src=N["src"], url=N["url"]),
                    status=price_status(st["value"], None, 1.0), thr_status="no_thr",
                    trend=trend_status(st["pctl"], st["months"] >= 36), wb_url=wb_url,
                    caveat="Global import-parity view. Indian urea MRP is fixed by the government and gas is pooled, so domestic plant margins are set by subsidy rules, not by this ratio.")
    if kind == "sina":
        fs, rs = sina.get(R["views"][0]["fg_sym"]), sina.get(R["views"][0]["rm_sym"])
        V = R["views"][0]
        if fs is None or rs is None:
            return dict(kind=kind, mode="unknown", fg_name=V["fg_name"], rm_name=V["rm_name"], why="Exchange quotes not available today")
        df = pd.concat([fs, rs], axis=1, keys=["f", "r"], sort=True).dropna()
        r = df.f / df.r
        st = stats(r, daily=True)
        enough = st["months"] >= 36
        use_thr = thr if V.get("thr_ok", True) else None
        return dict(kind=kind, mode="price", geo="China (exchange futures)", thr_ok=V.get("thr_ok", True), thr_why=V.get("thr_why"),
                    fg=leg(V["fg_name"], SINA_SRC, SINA_URL.format(V["fg_sym"]), fs, V["unit"], 0),
                    rm=leg(V["rm_name"], SINA_SRC, SINA_URL.format(V["rm_sym"]), rs, V["unit"], 0),
                    unit="× (CNY/t ÷ CNY/t)", dec=2, **st, hist=hist_pts(r, daily=True), be=None,
                    status=price_status(st["value"], use_thr, None), thr_status=price_status(st["value"], use_thr, None),
                    trend=trend_status(st["pctl"], enough), short=not enough, official=False,
                    caveat="China exchange futures (rolling main contracts, unofficial feed): a global reference, not Indian prices. Short history, so the percentile is only indicative.")
    return dict(kind=kind, mode="unknown")


# ---------------------------------------------------------------- build
def build(F, now):
    prev = json.loads(OUT.read_text()) if OUT.exists() else {}
    prev_rows = {r["id"]: r for r in prev.get("rows", [])}
    errs, notes = {}, {}
    cache = refresh_wpi(F, now, errs)
    wb, wb_url = {}, None
    try:
        wb, wb_url = wb_monthly(F, errs)
        F.log(f"ok parity:worldbank ({len(wb)} series)")
    except Exception as e:
        errs["worldbank"] = f"{type(e).__name__}: {e}"[:160]
    sina = {}
    for sym in ("PP0", "PL0", "OP0", "SP0"):
        try:
            sina[sym] = F.sina_inner(sym)
        except Exception as e:
            errs["sina_" + sym] = f"{type(e).__name__}: {e}"[:160]
    rows = []
    for R in ROWS:
        views = []
        for i, v in enumerate(R["views"]):
            try:
                if v["kind"] == "wpi":
                    vv = build_wpi_view(v, cache, notes)
                elif v["kind"] == "unknown":
                    vv = dict(kind="unknown", mode="unknown")
                else:
                    vv = build_price_view(v["kind"], R, wb, wb_url, sina)
            except Exception as e:
                errs[f"{R['id']}_{i}"] = f"{type(e).__name__}: {e}"[:160]
                vv = dict(kind=v["kind"], mode="unknown", why="Build error today")
            if vv.get("mode") == "unknown" and v["kind"] != "unknown":
                pv = (prev_rows.get(R["id"], {}).get("views") or [])
                if i < len(pv) and pv[i].get("mode") != "unknown":
                    vv = dict(pv[i]); vv["stale"] = True
            views.append(vv)
        row = {k: R[k] for k in ("id", "cat", "name", "rm_label", "fg_label", "thr", "thr_note", "missing")}
        row["views"] = views
        row["mode"] = views[0].get("mode", "unknown")
        if R.get("norm", {}).get("kind") == "sugar":
            N = NORMS["sugar"]
            be = 100 / N["recovery"]
            row["static_check"] = dict(
                frp=N["frp"], season=N["season"], recovery=N["recovery"], be=round(be, 2), msp=N["msp"],
                need=round(N["frp"] * be), msp_mult=round(N["msp"] * 100 / N["frp"], 2), src=N["src"], url=N["url"])
        rows.append(row)
    out = dict(generated_ist=now.strftime("%Y-%m-%d %H:%M"), rows=rows, errors=errs, method_version=1)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1, allow_nan=False))
    F.log(f"wrote {OUT} ({len(errs)} parity source errors)")


if __name__ == "__main__":
    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import fetch as F
    build(F, F.NOW)
