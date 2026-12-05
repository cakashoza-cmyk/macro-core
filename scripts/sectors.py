"""South Gujarat sectors: cost and selling-side drivers for five local industries.
Free public sources only, no keys, no LLM. Writes data/sectors.json.
Every number carries its source and date. Failures -> previous value marked stale, or Unknown.
These are cost and demand DRIVERS, not local selling prices and not any firm's results."""
import json, re, io, subprocess, tempfile, time, urllib.parse, html
from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "sectors.json"
GJ_CACHE = ROOT / "data" / "gjepc_cache.json"
WPI_OLD = ROOT / "data" / "wpi_2011_12.json"
MON = {m: i for i, m in enumerate(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], 1)}

SINA = dict(meg="eg0", cotton_cn="CF0", pulp="sp0", ironore_dce="i0", hrc="hc0", rebar="rb0", cokcoal="jm0",
            lldpe="l0", pp="pp0", pvc="v0", benzene="BZ0", methanol="MA0")
FREDS = dict(cotton_a="PCOTTINDUSDM", ironore="PIORECRUSDM", umcsent="UMCSENT")
# MoSPI eSankhyiki WPI sub-groups (base 2022-23 from Apr 2023). splice=True: earlier months from base 2011-12 (same code), rescaled.
WPI = dict(wpi_mmf=("1310080000", True), wpi_weave=("1304020000", True), wpi_chem=("1310010000", True),
           wpi_plastic=("1310030000", True), wpi_steel=("1314010000", False))

SINA_URL = "https://finance.sina.com.cn/futures/quotes/{}.shtml"
FRED_URL = "https://fred.stlouisfed.org/series/{}"
WPI_URL = "https://esankhyiki.mospi.gov.in/"
GJ_URL = "https://gjepc.org/statistics.php"


# ---------------------------------------------------------------- sources
def wpi_fetch(F, code, base):
    rows, page = [], 1
    while True:
        u = (f"https://api.mospi.gov.in/api/wpi/getWpiRecords?base_year={base}&sub_group_code={code}&Format=JSON&limit=200&page={page}")
        r = json.loads(F.get(u, timeout=60))
        rows += r.get("data", []) or []
        tp = (r.get("meta_data") or {}).get("totalPages", 1)
        if page >= tp or page > 40:
            break
        page += 1
    sg, ssg = ("sub_group", "sub_sub_group") if base == "2022-23" else ("subgroup", "sub_subgroup")
    keep = [x for x in rows if x.get("item") is None and x.get(ssg) is None and x.get(sg) is not None and x.get("index_value") not in (None, "")]
    s = pd.Series({pd.Timestamp(int(x["year"]), MON[x["month"]], 1) + pd.offsets.MonthEnd(0): float(x["index_value"]) for x in keep}).sort_index()
    if s.empty:
        raise ValueError(f"no WPI rows {code} {base}")
    return s, (keep[0].get(sg) if keep else None)


def wpi_series(F, key, code, splice, notes):
    new, label = wpi_fetch(F, code, "2022-23")
    if not splice:
        notes[key] = dict(label=label, spliced=False, start=F.iso(new.index[0]))
        return new
    cache = json.loads(WPI_OLD.read_text()) if WPI_OLD.exists() else {}
    if code in cache:
        old = pd.Series({pd.Timestamp(k): v for k, v in cache[code].items()}).sort_index()
    else:
        old, _ = wpi_fetch(F, code, "2011-12")
        cache[code] = {F.iso(k): v for k, v in old.items()}
        WPI_OLD.write_text(json.dumps(cache, indent=0))
    ov = pd.concat([new, old], axis=1, keys=["n", "o"], sort=True).dropna()
    oc = float(ov.pct_change().corr().iloc[0, 1]) if len(ov) >= 12 else 0.0
    if len(ov) < 12 or not np.isfinite(oc) or oc < 0.7:
        # old and new baskets do not move together closely enough to join them honestly
        notes[key] = dict(label=label, spliced=False, start=F.iso(new.index[0]), splice_rejected=round(oc, 2) if np.isfinite(oc) else None)
        return new
    ratio = float((ov.n / ov.o).mean())
    early = old[old.index < new.index[0]] * ratio
    notes[key] = dict(label=label, spliced=True, start=F.iso(early.index[0]), overlap_months=int(len(ov)), ratio=round(ratio, 4),
                      overlap_corr=round(float(ov.pct_change().corr().iloc[0, 1]), 2), new_from=F.iso(new.index[0]))
    return pd.concat([early, new]).sort_index()


def gjepc_series(F, errs):
    """Monthly CPD exports, LGD exports (US$ mn) from GJEPC report PDFs. GJEPC blocks many cloud servers, so parsed
    reports are cached in data/gjepc_cache.json; new reports are also picked up from the public lgd repo's inbox/."""
    import gjepc_sector as G
    cache = json.loads(GJ_CACHE.read_text()) if GJ_CACHE.exists() else {}

    def pdf_text(data):
        with tempfile.NamedTemporaryFile(suffix=".pdf") as f:
            f.write(data); f.flush()
            return subprocess.run(["pdftotext", "-layout", f.name, "-"], capture_output=True, timeout=60).stdout.decode("utf-8", "ignore")
    B = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", "Referer": "https://gjepc.org/"}
    try:
        page = F.get(GJ_URL, B, timeout=45, tries=1).decode("utf-8", "ignore")
        links = sorted(set(html.unescape(l) for l in re.findall(r'href="(admin/StatisticsExport/[^"]+\.pdf)"', page, re.I)))
        for l in links:
            if l in cache:
                continue
            try:
                cache[l] = G.parse(pdf_text(F.get("https://gjepc.org/" + urllib.parse.quote(l), B, timeout=90, tries=2)))
            except Exception as e:
                print("gjepc pdf failed", l, e)
    except Exception as e:
        errs["gjepc_site"] = f"{type(e).__name__}: {e}"[:160] + " (GJEPC often blocks cloud servers; cached reports used)"
    try:
        lst = json.loads(F.get("https://api.github.com/repos/cakashoza-cmyk/lgd/contents/inbox", timeout=30, tries=2))
        for x in lst:
            k = "lgd-inbox/" + x["name"]
            if x["name"].lower().endswith(".pdf") and k not in cache:
                cache[k] = G.parse(pdf_text(F.get(x["download_url"], timeout=90, tries=2)))
    except Exception as e:
        errs["gjepc_inbox"] = f"{type(e).__name__}: {e}"[:160]
    GJ_CACHE.write_text(json.dumps(cache, indent=0, sort_keys=True))
    out = {}
    for fld in ("cpd_exp", "lgd_exp"):
        cur, prv = {}, {}
        for v in cache.values():
            if not v or fld not in v:
                continue
            cur[v["month"]] = v[fld]
            y, m = v["month"].split("-")
            prv[f"{int(y) - 1}-{m}"] = v[fld + "_prev"]
        vals = {**cur, **prv}  # the figure re-quoted a year later is the revised one, so it wins
        s = pd.Series({pd.Period(k, "M").to_timestamp(how="end").normalize(): float(v) for k, v in vals.items()}).sort_index()
        out[fld] = s
    return out


# ---------------------------------------------------------------- definitions
def D(id, key, kind, monthly, role, name, unit, src, url, official=True, card=True, dec=2):
    return dict(id=id, key=key, kind=kind, monthly=monthly, role=role, name=name, unit=unit, source=src, url=url, official=official, card=card, dec=dec)


SINA_NOTE = " (Sina Finance public quote feed, unofficial; rolling main contract)"
SECTORS = [
 dict(id="textiles", name="Man-made fibre textiles", where="Surat weaving and processing",
      price_key="wpi_weave", price_name="WPI weaving & finishing of textiles (India)",
      drivers=[
        D("yarn", "wpi_mmf", "pct", True, "cost", "Man-made fibre & yarn prices (WPI)", "index", "Office of the Economic Adviser WPI, 'Manufacture of man-made fibres', via MoSPI eSankhyiki API", WPI_URL, dec=1),
        D("pta", "pta", "pct", False, "cost", "PTA (polyester raw material)", "CNY/t", "Zhengzhou PTA futures" + SINA_NOTE, SINA_URL.format("TA0"), official=False, dec=0),
        D("meg", "meg", "pct", False, "cost", "MEG (polyester raw material)", "CNY/t", "Dalian MEG futures" + SINA_NOTE, SINA_URL.format("eg0"), official=False, dec=0),
        D("cotton", "cotton_a", "pct", True, "cost", "Cotton (Cotlook A index)", "US$/kg", "IMF primary commodity prices via FRED (PCOTTINDUSDM), monthly", FRED_URL.format("PCOTTINDUSDM"), dec=2),
        D("fabric", "wpi_weave", "pct", True, "sell", "Fabric prices, India (WPI weaving & finishing)", "index", "Office of the Economic Adviser WPI, 'Weaving & finishing of textiles', via MoSPI eSankhyiki API", WPI_URL, dec=1),
        D("crude", "brent", "pct", False, "cost", "Crude oil (Brent)", "US$/bbl", "US EIA Brent spot via FRED (DCOILBRENTEU)", FRED_URL.format("DCOILBRENTEU"), card=False, dec=1),
        D("pulp", "pulp", "pct", False, "cost", "Wood pulp (viscose input proxy)", "CNY/t", "Shanghai bleached softwood kraft pulp futures" + SINA_NOTE + ". Paper-grade pulp, only a rough proxy for viscose dissolving pulp", SINA_URL.format("sp0"), official=False, card=False, dec=0),
        D("usdinr", "usdinr", "pct", False, "context", "USD/INR", "₹/US$", "ECB reference rate via Frankfurter", "https://www.frankfurter.app/", card=False),
      ],
      ranges=["pta", "meg"],
      unknown=[("Surat yarn and fabric selling prices", "Grade-wise local rates are not published free by any official source."),
               ("India textile & apparel exports", "Ministry of Commerce TradeStat is an interactive portal with no stable free data feed we can read reliably.")]),
 dict(id="diamonds", name="Diamonds: natural and lab-grown", where="Surat cutting and polishing",
      price_key=None, price_name=None,
      drivers=[
        D("cpd", "cpd_exp", "yoy", True, "sell", "India cut & polished diamond exports", "US$ mn/month", "GJEPC monthly export reports (public PDFs; provisional)", GJ_URL, dec=0),
        D("lgd", "lgd_exp", "yoy", True, "sell", "India polished lab-grown diamond exports", "US$ mn/month", "GJEPC monthly export reports (public PDFs; provisional)", GJ_URL, dec=0),
        D("ussent", "umcsent", "lvl", True, "sell", "US consumer sentiment", "index", "University of Michigan via FRED (UMCSENT). The US is the largest buyer of polished diamonds", FRED_URL.format("UMCSENT"), dec=1),
        D("gold", "gold_inr", "pct", False, "context", "Gold in rupees", "₹/10 g", "COMEX gold (Sina, unofficial) × USD/INR (ECB). Related jewellery-demand signal", "https://finance.sina.com.cn/futures/quotes/GC.shtml", official=False, dec=0),
        D("usdinr", "usdinr", "pct", False, "context", "USD/INR", "₹/US$", "ECB reference rate via Frankfurter. Weaker rupee lifts rupee realisation on dollar exports", "https://www.frankfurter.app/"),
      ],
      ranges=["usdinr", "gold"],
      unknown=[("Rough and polished diamond price indices", "Industry price indices (e.g. Rapaport, IDEX) are paid, so the cost side is Unknown."),
               ("US jewellery-store sales", "The free US Census jewellery-store series on FRED stopped in 2021.")]),
 dict(id="chemicals", name="Chemicals and dyes", where="Vapi, Ankleshwar, Dahej",
      price_key="wpi_chem", price_name="WPI basic chemicals (India)",
      drivers=[
        D("crude", "brent", "pct", False, "cost", "Crude oil (Brent)", "US$/bbl", "US EIA Brent spot via FRED (DCOILBRENTEU)", FRED_URL.format("DCOILBRENTEU"), dec=1),
        D("benzene", "benzene", "pct", False, "cost", "Benzene (dye & intermediate feedstock)", "CNY/t", "Dalian pure benzene futures" + SINA_NOTE + ". Listed July 2025, so history is short", SINA_URL.format("BZ0"), official=False, dec=0),
        D("methanol", "methanol", "pct", False, "cost", "Methanol (solvent & feedstock)", "CNY/t", "Zhengzhou methanol futures" + SINA_NOTE, SINA_URL.format("MA0"), official=False, dec=0),
        D("chemwpi", "wpi_chem", "pct", True, "sell", "Basic chemical prices, India (WPI)", "index", "Office of the Economic Adviser WPI, 'Manufacture of basic chemicals', via MoSPI eSankhyiki API", WPI_URL, dec=1),
        D("china", "copper", "pct", True, "sell", "China factory demand (copper proxy)", "US$/t", "IMF copper price via FRED (PCOPPUSDM), monthly. China is the main competitor and buyer", FRED_URL.format("PCOPPUSDM"), dec=0),
        D("usdinr", "usdinr", "pct", False, "context", "USD/INR", "₹/US$", "ECB reference rate via Frankfurter", "https://www.frankfurter.app/", card=False),
      ],
      ranges=["crude", "methanol", "benzene"],
      unknown=[("Naphtha price", "No free official daily or monthly naphtha series; crude is used as the nearest proxy."),
               ("Dye and dye-intermediate prices", "Not published free by an official source."),
               ("India chemical exports", "Ministry of Commerce TradeStat has no stable free data feed we can read reliably.")]),
 dict(id="steel", name="Steel and engineering", where="Hazira",
      price_key="wpi_steel", price_name="WPI basic iron & steel (India)",
      drivers=[
        D("ironore", "ironore", "pct", True, "cost", "Iron ore (CFR China)", "US$/t", "IMF primary commodity prices via FRED (PIORECRUSDM), monthly", FRED_URL.format("PIORECRUSDM"), dec=1),
        D("cokcoal", "cokcoal", "pct", False, "cost", "Coking coal (Dalian)", "CNY/t", "Dalian coking coal futures" + SINA_NOTE, SINA_URL.format("jm0"), official=False, dec=0),
        D("hrc", "hrc", "pct", False, "sell", "Hot-rolled coil, China", "CNY/t", "Shanghai HRC futures" + SINA_NOTE, SINA_URL.format("hc0"), official=False, dec=0),
        D("steelwpi", "wpi_steel", "pct", True, "sell", "Iron & steel prices, India (WPI)", "index", "Office of the Economic Adviser WPI, 'Manufacture of basic iron and steel' (base 2022-23, from Apr 2023), via MoSPI eSankhyiki API", WPI_URL, dec=1),
        D("rebar", "rebar", "pct", False, "sell", "Rebar, China (construction demand)", "CNY/t", "Shanghai rebar futures" + SINA_NOTE, SINA_URL.format("rb0"), official=False, card=False, dec=0),
        D("ironore_d", "ironore_dce", "pct", False, "cost", "Iron ore (Dalian, daily)", "CNY/t", "Dalian iron ore futures" + SINA_NOTE, SINA_URL.format("i0"), official=False, card=False, dec=1),
        D("usdinr", "usdinr", "pct", False, "context", "USD/INR", "₹/US$", "ECB reference rate via Frankfurter", "https://www.frankfurter.app/", card=False),
      ],
      ranges=["ironore_d", "cokcoal", "hrc"],
      unknown=[("Indian HRC and rebar market prices", "Daily Indian steel prices are published by paid services (e.g. SteelMint/BigMint), not free official sources."),
               ("Coking coal, official benchmark", "The World Bank / IMF publish thermal coal, not coking coal; Dalian futures are used instead (unofficial).")]),
 dict(id="plastics", name="Plastics and petrochemicals", where="Hazira, Dahej",
      price_key="wpi_plastic", price_name="WPI plastics & synthetic rubber in primary form (India)",
      drivers=[
        D("crude", "brent", "pct", False, "cost", "Crude oil (Brent)", "US$/bbl", "US EIA Brent spot via FRED (DCOILBRENTEU)", FRED_URL.format("DCOILBRENTEU"), dec=1),
        D("lldpe", "lldpe", "pct", False, "sell", "Polyethylene (LLDPE), China", "CNY/t", "Dalian LLDPE futures" + SINA_NOTE, SINA_URL.format("l0"), official=False, dec=0),
        D("pp", "pp", "pct", False, "sell", "Polypropylene (PP), China", "CNY/t", "Dalian polypropylene futures" + SINA_NOTE, SINA_URL.format("pp0"), official=False, dec=0),
        D("pvc", "pvc", "pct", False, "sell", "PVC, China", "CNY/t", "Dalian PVC futures" + SINA_NOTE, SINA_URL.format("v0"), official=False, dec=0),
        D("plasticwpi", "wpi_plastic", "pct", True, "sell", "Polymer prices, India (WPI)", "index", "Office of the Economic Adviser WPI, 'Plastics & synthetic rubber in primary form', via MoSPI eSankhyiki API", WPI_URL, dec=1),
        D("usdinr", "usdinr", "pct", False, "context", "USD/INR", "₹/US$", "ECB reference rate via Frankfurter", "https://www.frankfurter.app/", card=False),
      ],
      ranges=["crude", "lldpe", "pp"],
      unknown=[("Naphtha price", "No free official naphtha series; crude is used as the nearest proxy."),
               ("Indian polymer list prices", "Producer price lists are not published as a free official data series; China futures and India's WPI are used instead.")]),
]

GUJ_STRIP = [
    dict(id="power", name="Gujarat power demand", why="SLDC Gujarat publishes daily reports as web pages/PDFs with no stable data feed; not wired in yet."),
    dict(id="gst", name="Gujarat GST collections", why="Published monthly inside GST Council / CBIC PDFs; not wired in yet."),
    dict(id="ports", name="Hazira / Dahej port cargo", why="Gujarat Maritime Board publishes traffic as PDFs with a lag; not wired in yet."),
]

STATE_SCORE = {"rising": 1, "steady": 0, "easing": -1}
BALANCE = {  # (cost, sell) -> (label key, tone)
    ("rising", "easing"): ("squeeze", "bad"), ("rising", "steady"): ("pressure", "bad"), ("rising", "rising"): ("passthrough", "neutral"),
    ("steady", "rising"): ("supportive", "good"), ("steady", "steady"): ("balanced", "neutral"), ("steady", "easing"): ("softening", "bad"),
    ("easing", "rising"): ("relief_strong", "good"), ("easing", "steady"): ("relief", "good"), ("easing", "easing"): ("weak_cheap", "neutral"),
}


def basket(states):
    k = [STATE_SCORE[s] for s in states if s in STATE_SCORE]
    if not k:
        return "unknown", None
    m = sum(k) / len(k)
    return ("rising" if m >= 0.34 else "easing" if m <= -0.34 else "steady"), round(m, 2)


def yoy_state(s):
    """3 months to the latest month vs the same 3 months a year earlier. Rising if > +5%, Easing if < -5%."""
    s = s.dropna()
    last = s.index[-1]
    cur = s[(s.index > last - pd.DateOffset(months=3)) & (s.index <= last)]
    prev = s[(s.index > last - pd.DateOffset(months=15)) & (s.index <= last - pd.DateOffset(months=12))]
    if len(cur) < 3 or len(prev) < 3:
        return None
    g = (cur.sum() / prev.sum() - 1) * 100
    return dict(state="rising" if g > 5 else "easing" if g < -5 else "steady", chg3m=round(float(g), 1), chg_unit="% y/y (3 months)")


# ---------------------------------------------------------------- build
def build(F, raw, core_products, now):
    prev = json.loads(OUT.read_text()) if OUT.exists() else {}
    errs, notes = {}, {}

    def run(key, fn, *a):
        try:
            raw[key] = fn(*a)
            F.log(f"ok sector:{key}")
        except Exception as e:
            errs[key] = f"{type(e).__name__}: {e}"[:200]
            F.log(f"FAIL sector:{key}: {errs[key]}")

    for k, sym in SINA.items():
        run(k, F.sina_inner, sym)
    t0 = time.time()
    for k, sid in FREDS.items():
        time.sleep(1.5)
        run(k, F.fred, sid)
    for k, (code, splice) in WPI.items():
        run(k, wpi_series, F, k, code, splice, notes)
    F.log(f"sector fetch: FRED+WPI {time.time() - t0:.0f}s")
    t0 = time.time()
    try:
        g = gjepc_series(F, errs)
        raw.update(g)
        F.log(f"ok sector:gjepc {time.time() - t0:.0f}s")
    except Exception as e:
        errs["gjepc"] = f"{type(e).__name__}: {e}"[:200]
    for k in ("cotton_a", "ironore", "umcsent"):
        if k in raw:
            raw[k].index = raw[k].index + pd.offsets.MonthEnd(0)

    prev_s = {s["id"]: s for s in prev.get("sectors", [])}
    cprod = {p["id"]: p for p in core_products}
    today = pd.Timestamp(now.date())
    sectors = []
    for S in SECTORS:
        ps = prev_s.get(S["id"], {})
        pdrv = {d["id"]: d for d in ps.get("drivers", [])}
        drivers = []
        for d in S["drivers"]:
            key = d["key"]
            base = {k: d[k] for k in ("id", "role", "name", "unit", "source", "url", "official", "card", "dec", "monthly")}
            if key in raw and len(raw[key].dropna()) >= 24:
                s = raw[key].dropna()
                st = yoy_state(s) if d["kind"] == "yoy" else F.state_of(s, d["kind"], d["monthly"])
                x = dict(base, value=round(float(s.iloc[-1]), 4), as_of=F.iso(s.index[-1]), spark=F.spark(s), stale=False,
                         **(st or dict(state="unknown")))
                age = (today - s.index[-1]).days
                x["age_days"] = int(age)
                if age > (100 if d["monthly"] else 14):
                    x["state_note"] = "old"
                if key in notes:
                    x["series_note"] = notes[key]
                if len(s) < 300 and not d["monthly"]:
                    x["short_history"] = F.iso(s.index[0])
            elif d["id"] in pdrv:
                x = dict(pdrv[d["id"]]); x["stale"] = True
            else:
                x = dict(base, value=None, as_of=None, state="unknown", spark=[], stale=False)
            drivers.append(x)
        # measured strength vs the sector's own price series (official WPI), last 60 complete months
        pk = S.get("price_key")
        end = today - pd.offsets.MonthEnd(1)
        if pk and pk in raw:
            pm = F.monthly_change(raw[pk], "pct")
            for x, d in zip(drivers, S["drivers"]):
                if d["key"] == pk or d["key"] not in raw:
                    continue
                fm = F.monthly_change(raw[d["key"]], "lvl" if d["kind"] == "lvl" else "pct")
                j = pd.concat([pm, fm], axis=1, keys=["p", "f"], sort=True).dropna()
                j = j[j.index <= end].iloc[-60:]
                if len(j) < 30:
                    x["link"] = dict(strength="insufficient", n=int(len(j)))
                    continue
                r = float(j["p"].corr(j["f"]))
                if not np.isfinite(r):
                    continue
                a = abs(r)
                x["link"] = dict(r=round(r, 2), n=int(len(j)), start=F.iso(j.index[0]), end=F.iso(j.index[-1]),
                                 strength="strong" if a >= 0.5 else "moderate" if a >= 0.3 else "weak" if a >= 0.2 else "none")
        cost, cscore = basket([x["state"] for x in drivers if x["role"] == "cost" and x["card"] and x.get("value") is not None])
        sell, sscore = basket([x["state"] for x in drivers if x["role"] == "sell" and x["card"] and x.get("value") is not None])
        if S["id"] == "diamonds":
            cost, cscore = "unknown", None  # rough diamond prices are paid data
        lab, tone = BALANCE.get((cost, sell), ("unknown", "neutral"))
        # ranges
        rngs = []
        for rid in S["ranges"]:
            d = next(dd for dd in S["drivers"] if dd["id"] == rid)
            key = d["key"]
            core_id = {"pta": "pta", "brent": "crude", "usdinr": "usdinr", "gold_inr": "gold"}.get(key)
            if core_id and core_id in cprod and cprod[core_id].get("range"):
                cp = cprod[core_id]
                rngs.append(dict(id=rid, name=d["name"], unit=d["unit"], dec=d["dec"], value=cp["value"], as_of=cp["as_of"],
                                 spark=cp.get("spark", []), range=cp["range"], calib=cp.get("calib"), from_core=True, official=d["official"]))
                continue
            if key not in raw:
                rngs.append(dict(id=rid, name=d["name"], unit=d["unit"], value=None, range=None, calib=None)); continue
            s = raw[key].dropna()
            try:
                rg, cb = F.likely_range(rid, s, raw)
            except Exception as e:
                rg, cb = None, None; errs["range_" + rid] = str(e)[:120]
            if rg:
                rg["method"] += " Rolling futures contract: roll days add some noise."
            rngs.append(dict(id=rid, name=d["name"], unit=d["unit"], dec=d["dec"], value=round(float(s.iloc[-1]), 2), as_of=F.iso(s.index[-1]),
                             spark=F.spark(s, days=190, max_pts=130), range=rg, calib=cb, official=d["official"],
                             short_history=F.iso(s.index[0]) if len(s) < 600 else None))
        sectors.append(dict(id=S["id"], name=S["name"], where=S["where"], price_name=S["price_name"],
                            cost_state=cost, cost_score=cscore, sell_state=sell, sell_score=sscore, balance=lab, tone=tone,
                            drivers=drivers, ranges=rngs, unknown=[dict(item=a, why=b) for a, b in S["unknown"]],
                            direction="No reliable direction signal"))
    out = dict(generated_ist=now.strftime("%Y-%m-%d %H:%M"), sectors=sectors, gujarat=GUJ_STRIP, errors=errs, method_version=1)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1, allow_nan=False))
    F.log(f"wrote {OUT} ({len(errs)} sector source errors)")
