"""Macro Core data refresh. Free public sources only, no keys, no LLM.
Writes data/core.json. Every number carries its source and date. Failures -> previous value marked stale, or Unknown."""
import csv, io, json, math, re, html, sys, time, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "core.json"
IST = timezone(timedelta(hours=5, minutes=30))
NOW = datetime.now(IST)
UA = {"User-Agent": "Mozilla/5.0 (Macro Core data refresh; github.com/cakashoza-cmyk/macro-core)"}
LOG = []


def log(m):
    print(m, flush=True); LOG.append(m)


def get(url, headers=None, timeout=60, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={**UA, **(headers or {})})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))


# ---------------------------------------------------------------- sources
def fred(sid):
    rows = list(csv.reader(io.StringIO(get(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}").decode())))
    s = pd.Series({pd.Timestamp(r[0]): float(r[1]) for r in rows[1:] if len(r) > 1 and r[1] not in (".", "")}).sort_index()
    if s.empty:
        raise ValueError("empty " + sid)
    return s


SINA_REF = {"Referer": "https://finance.sina.com.cn/"}


def sina_inner(sym):
    raw = get(f"https://stock2.finance.sina.com.cn/futures/api/jsonp.php/var%20_x=/InnerFuturesNewService.getDailyKLine?symbol={sym}", SINA_REF).decode()
    a = json.loads(raw[raw.index("(") + 1: raw.rindex(")")])
    return pd.Series({pd.Timestamp(r["d"]): float(r["c"]) for r in a}).sort_index()


def sina_global(sym):
    raw = get(f"https://stock2.finance.sina.com.cn/futures/api/jsonp.php/var%20_x=/GlobalFuturesService.getGlobalFuturesDailyKLine?symbol={sym}", SINA_REF).decode()
    a = json.loads(raw[raw.index("(") + 1: raw.rindex(")")])
    return pd.Series({pd.Timestamp(r["date"]): float(r["close"]) for r in a}).sort_index()


def ecb_inr():
    j = json.loads(get("https://api.frankfurter.dev/v1/2000-01-01..?base=USD&symbols=INR"))
    return pd.Series({pd.Timestamp(d): v["INR"] for d, v in j["rates"].items()}).sort_index()


def oecd_india_cpi():
    u = "https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,1.0/IND.M.N.CPI.PA._T.N.GY?startPeriod=2013-01&format=csv"
    rows = list(csv.DictReader(io.StringIO(get(u).decode())))
    s = pd.Series({pd.Period(r["TIME_PERIOD"], "M").to_timestamp(how="end").normalize(): float(r["OBS_VALUE"]) for r in rows if r["OBS_VALUE"]}).sort_index()
    return s


def bis_india_policy():
    u = "https://stats.bis.org/api/v2/data/dataflow/BIS/WS_CBPOL/1.0/D.IN?startPeriod=2012-01-01&format=csv"
    rows = list(csv.DictReader(io.StringIO(get(u).decode())))
    return pd.Series({pd.Timestamp(r["TIME_PERIOD"]): float(r["OBS_VALUE"]) for r in rows if r["OBS_VALUE"]}).sort_index()


def rbi_home():
    t = get("https://www.rbi.org.in/").decode("utf-8", "ignore")
    t = re.sub(r"<script.*?</script>|<style.*?</style>", " ", t, flags=re.S)
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t)))
    g = lambda p: (re.search(p, t).group(1) if re.search(p, t) else None)
    d = g(r"Call Rates : [0-9.]+% - [0-9.]+% \* \* as on ([A-Z][a-z]+ \d{1,2}, \d{4})")
    return dict(repo=float(g(r"Policy Repo Rate : ([0-9.]+)%")), sdf=float(g(r"Standing Deposit Facility Rate : ([0-9.]+)%")),
                call=g(r"Call Rates : ([0-9.]+% - [0-9.]+%)"),
                call_asof=datetime.strptime(d, "%B %d, %Y").strftime("%Y-%m-%d") if d else None)


# ---------------------------------------------------------------- helpers
def iso(ts):
    return pd.Timestamp(ts).strftime("%Y-%m-%d")


def spark(s, days=380, max_pts=120):
    s = s[s.index >= s.index[-1] - pd.Timedelta(days=days)].dropna()
    step = max(1, len(s) // max_pts)
    pts = s.iloc[::step]
    if pts.index[-1] != s.index[-1]:
        pts = pd.concat([pts, s.iloc[-1:]])
    return [[iso(i), round(float(v), 4)] for i, v in pts.items()]


def state_of(s, kind, monthly):
    """3-month change vs the spread of all 3-month changes over the last 10 years.
    kind 'pct' -> log change (%), 'lvl' -> level change. Rising if z>+0.5, Easing if z<-0.5, else Steady."""
    s = s.dropna()
    s = s[s.index >= s.index[-1] - pd.Timedelta(days=3700)]
    if monthly:
        m = s.resample("ME").last().dropna()
        ch = (np.log(m).diff(3) * 100) if kind == "pct" else m.diff(3)
    else:
        ch = (np.log(s).diff(63) * 100) if kind == "pct" else s.diff(63)
    ch = ch.dropna()
    if len(ch) < 24:
        return None
    sd = float(ch.std())
    last = float(ch.iloc[-1])
    z = last / sd if sd > 0 else 0.0
    st = "rising" if z > 0.5 else "easing" if z < -0.5 else "steady"
    return dict(state=st, chg3m=round(last, 2), chg_unit="%" if kind == "pct" else "pts", z=round(z, 2), sd=round(sd, 2))


def monthly_change(s, kind):
    m = s.dropna().resample("ME").last()
    return (np.log(m).diff() * 100) if kind == "pct" else m.diff()


# ---------------------------------------------------------------- build
def main():
    prev = json.loads(OUT.read_text()) if OUT.exists() else {}
    raw, errs = {}, {}

    def run(key, fn, *a):
        try:
            raw[key] = fn(*a)
            log(f"ok {key}")
        except Exception as e:
            errs[key] = f"{type(e).__name__}: {e}"[:200]
            log(f"FAIL {key}: {errs[key]}")

    for k, sid in dict(dxy="DTWEXBGS", brent="DCOILBRENTEU", us10y="DGS10", vix="VIXCLS", gvz="GVZCLS",
                       ovx="OVXCLS", uscpi_idx="CPIAUCSL", copper="PCOPPUSDM", in10y="INDIRLTLT01STM").items():
        run(k, fred, sid)
    run("gold_usd", sina_global, "GC")
    run("pta", sina_inner, "TA0")
    run("usdinr", ecb_inr)
    run("incpi", oecd_india_cpi)
    run("rbi", rbi_home)

    if "uscpi_idx" in raw:
        c = raw["uscpi_idx"]
        c.index = c.index + pd.offsets.MonthEnd(0)
        raw["uscpi"] = ((c / c.shift(12) - 1) * 100).dropna()
    if "gold_usd" in raw and "usdinr" in raw:
        idx = raw["gold_usd"].index
        inr = raw["usdinr"].reindex(idx.union(raw["usdinr"].index)).ffill().reindex(idx)
        # COMEX US$/troy oz x US$/INR -> Rs per 10 g (31.1035 g per troy oz). Excludes import duty and GST.
        raw["gold_inr"] = (raw["gold_usd"] * inr / 31.1035 * 10).dropna()
    if "copper" in raw:
        raw["copper"].index = raw["copper"].index + pd.offsets.MonthEnd(0)
    if "in10y" in raw:
        raw["in10y"].index = raw["in10y"].index + pd.offsets.MonthEnd(0)

    FRED = lambda sid: f"https://fred.stlouisfed.org/series/{sid}"
    F = [  # id, series key, kind, monthly, name, unit, source, url, group
        ("dollar", "dxy", "pct", False, "US dollar strength", "index", "US Federal Reserve broad dollar index via FRED (DTWEXBGS)", FRED("DTWEXBGS")),
        ("crude", "brent", "pct", False, "Crude oil (Brent)", "US$/barrel", "US EIA Brent spot via FRED (DCOILBRENTEU)", FRED("DCOILBRENTEU")),
        ("usrates", "us10y", "lvl", False, "US interest rates (10-year)", "% yield", "US Treasury 10-year yield via FRED (DGS10)", FRED("DGS10")),
        ("inrates", "in10y", "lvl", True, "India interest rates (10-year G-sec)", "% yield", "OECD long-term rate for India via FRED (INDIRLTLT01STM), monthly", FRED("INDIRLTLT01STM")),
        ("usinfl", "uscpi", "lvl", True, "US inflation", "% y/y", "US BLS CPI-U via FRED (CPIAUCSL); y/y computed", FRED("CPIAUCSL")),
        ("ininfl", "incpi", "lvl", True, "India inflation", "% y/y", "OECD Prices, India CPI % y/y (from MoSPI)", "https://data-explorer.oecd.org/"),
        ("china", "copper", "pct", True, "China demand (copper price proxy)", "US$/tonne", "IMF copper price via FRED (PCOPPUSDM), monthly. Proxy: China buys about half the world's copper", FRED("PCOPPUSDM")),
        ("risk", "vix", "lvl", False, "Global risk mood (VIX fear gauge)", "index", "CBOE VIX via FRED (VIXCLS)", FRED("VIXCLS")),
    ]
    prevf = {f["id"]: f for f in prev.get("forces", [])}
    forces = []
    for fid, key, kind, monthly, name, unit, src, url in F:
        if key in raw and len(raw[key]) > 30:
            s = raw[key].dropna()
            f = dict(id=fid, name=name, unit=unit, value=round(float(s.iloc[-1]), 2), as_of=iso(s.index[-1]),
                     source=src, url=url, monthly=monthly, spark=spark(s), stale=False, **(state_of(s, kind, monthly) or dict(state="unknown")))
            age = (pd.Timestamp(NOW.date()) - s.index[-1]).days
            f["age_days"] = age
            if age > (75 if monthly else 14):
                f["state_note"] = "Latest official figure is old; read with care."
        elif fid in prevf:
            f = dict(prevf[fid]); f["stale"] = True
        else:
            f = dict(id=fid, name=name, unit=unit, value=None, as_of=None, source=src, url=url, state="unknown", spark=[], stale=False)
        forces.append(f)
    # extra context on India rates force
    ir = next(f for f in forces if f["id"] == "inrates")
    if "rbi" in raw:
        ir["extra"] = [dict(label="RBI repo rate", value=raw["rbi"]["repo"], unit="%", as_of=NOW.strftime("%Y-%m-%d"),
                            source="RBI homepage, Current Rates (date = date read)", url="https://www.rbi.org.in/")]
    # India liquidity: no free, machine-readable official daily series we can rely on -> Unknown, with reference context
    liq = dict(id="inliq", name="India banking liquidity", unit="", value=None, as_of=None, state="unknown", spark=[],
               source="RBI publishes daily money-market operations as press releases; no stable free data feed we can parse reliably yet",
               url="https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx", stale=False)
    if "rbi" in raw and raw["rbi"].get("call"):
        r = raw["rbi"]
        liq["extra"] = [dict(label="Call money range (reference only)", value=r["call"], unit="", as_of=r["call_asof"],
                             source="RBI homepage, Money Market", url="https://www.rbi.org.in/"),
                        dict(label="Repo / SDF corridor", value=f"{r['sdf']:.2f}% – {r['repo']:.2f}%", unit="", as_of=NOW.strftime("%Y-%m-%d"),
                             source="RBI homepage, Policy Rates", url="https://www.rbi.org.in/")]
    forces.append(liq)

    # ---------------- products
    P = [  # id, key, name, unit, source, url
        ("gold", "gold_inr", "Gold in rupees", "₹ per 10 g", "COMEX gold futures (Sina public quote feed, unofficial) × USD/INR (ECB reference rate via Frankfurter). International price only: excludes import duty and GST, so Indian retail/IBJA rates are higher.", "https://finance.sina.com.cn/futures/quotes/GC.shtml"),
        ("usdinr", "usdinr", "US dollar in rupees (USD/INR)", "₹ per US$", "ECB reference rate via Frankfurter (daily)", "https://www.frankfurter.app/"),
        ("pta", "pta", "Polyester yarn cost chain: PTA", "CNY per tonne", "China PTA futures, Zhengzhou main contract (Sina public quote feed). Raw-material cost driver for polyester yarn, NOT the Surat yarn selling price.", "https://finance.sina.com.cn/futures/quotes/TA0.shtml"),
        ("crude", "brent", "Crude oil (Brent)", "US$/barrel", "US EIA Brent spot via FRED (DCOILBRENTEU)", FRED("DCOILBRENTEU")),
    ]
    fkind = {fid: (key, kind) for fid, key, kind, *_ in F}
    # Candidate forces per product are fixed in advance on economic grounds (not picked from the results),
    # and exclude forces that mostly react to the product itself (e.g. inflation and India yields react to oil).
    CANDIDATES = {"gold": ["dollar", "usrates", "risk", "usinfl", "china", "crude"],
                  "usdinr": ["dollar", "crude", "usrates", "inrates", "risk", "ininfl"],
                  "pta": ["crude", "china", "dollar", "risk"],
                  "crude": ["dollar", "china", "risk", "usrates"]}
    fname = {f["id"]: f["name"] for f in forces}
    fstate = {f["id"]: f for f in forces}
    prevp = {p["id"]: p for p in prev.get("products", [])}
    products = []
    for pid, key, name, unit, src, url in P:
        if key not in raw:
            if pid in prevp:
                p = dict(prevp[pid]); p["stale"] = True; products.append(p)
            else:
                products.append(dict(id=pid, name=name, unit=unit, value=None, source=src, url=url, drivers=[], range=None, calib=None))
            continue
        s = raw[key].dropna()
        p = dict(id=pid, name=name, unit=unit, value=round(float(s.iloc[-1]), 2), as_of=iso(s.index[-1]), source=src, url=url,
                 spark=spark(s, days=190, max_pts=130), stale=False)
        # drivers: correlation of monthly changes, last 60 complete months
        pm = monthly_change(s, "pct")
        end = (pd.Timestamp(NOW.date()) - pd.offsets.MonthEnd(1))
        drivers = []
        for fid in CANDIDATES[pid]:
            fkey, fk = fkind[fid]
            if fkey == key or fkey not in raw:
                continue
            fm = monthly_change(raw[fkey], fk)
            d = pd.concat([pm, fm], axis=1, keys=["p", "f"], sort=True).dropna()
            d = d[(d.index <= end)].iloc[-60:]
            if len(d) < 36:
                continue
            r = float(d["p"].corr(d["f"]))
            beta = float(np.polyfit(d["f"], d["p"], 1)[0])
            a = abs(r)
            strength = "strong" if a >= 0.5 else "moderate" if a >= 0.3 else "weak" if a >= 0.2 else "none"
            fs = fstate.get(fid, {})
            push = "none"
            if strength in ("strong", "moderate") and fs.get("state") in ("rising", "easing"):
                sgn = (1 if r > 0 else -1) * (1 if fs["state"] == "rising" else -1)
                push = "up" if sgn > 0 else "down"
            drivers.append(dict(force=fid, name=fname[fid], r=round(r, 2), beta=round(beta, 3), n=len(d), start=iso(d.index[0]), end=iso(d.index[-1]),
                                strength=strength, push=push, force_state=fs.get("state", "unknown")))
        drivers.sort(key=lambda x: -abs(x["r"]))
        p["drivers"] = drivers
        # ranges + calibration
        p["range"], p["calib"] = likely_range(pid, s, raw)
        products.append(p)

    out = dict(generated_ist=NOW.strftime("%Y-%m-%d %H:%M"), forces=forces, products=products, errors=errs,
               method_version=1)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1, allow_nan=False))
    log(f"wrote {OUT} ({len(errs)} source errors)")
    # South Gujarat sectors (separate file; a failure here never touches core.json)
    try:
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        import sectors
        sectors.build(sys.modules[__name__], raw, products, NOW)
    except Exception as e:
        import traceback; traceback.print_exc()
        log(f"FAIL sectors build: {type(e).__name__}: {e}")
    # Parity screen (separate file; a failure here never touches core.json or sectors.json)
    try:
        import parity
        parity.build(sys.modules[__name__], NOW)
    except Exception as e:
        import traceback; traceback.print_exc()
        log(f"FAIL parity build: {type(e).__name__}: {e}")
    # Credit risk tab (separate file; a failure here never touches core, sectors or parity)
    try:
        import credit_risk
        credit_risk.build(sys.modules[__name__], NOW)
    except Exception as e:
        import traceback; traceback.print_exc()
        log(f"FAIL credit risk build: {type(e).__name__}: {e}")


H = 21  # trading days ~ 1 month
Z68, Z90 = 0.9945, 1.6449


def band_hits(price, sig):
    """price, sig aligned daily series (sig = 1-month log sd known at t). Returns hit stats for t->t+H."""
    lr = np.log(price.shift(-H) / price)
    d = pd.concat([lr, sig], axis=1, keys=["r", "s"], sort=True).dropna()
    if len(d) < 250:
        return None
    def st(x):
        return dict(h68=round(float((x.r.abs() <= Z68 * x.s).mean()) * 100, 1),
                    h90=round(float((x.r.abs() <= Z90 * x.s).mean()) * 100, 1),
                    n=int(len(x)), n_indep=int(len(x) // H), start=iso(x.index[0]), end=iso(x.index[-1]))
    res = dict(all=st(d))
    r5 = d[d.index >= d.index[-1] - pd.Timedelta(days=5 * 365)]
    if len(r5) > 250:
        res["last5y"] = st(r5)
    return res


def likely_range(pid, s, raw):
    lr = np.log(s).diff()
    hv = lr.rolling(63).std() * math.sqrt(H)  # historical 1-month sd
    if pid == "gold" and "gvz" in raw and "usdinr" in raw:
        g = raw["gvz"].reindex(s.index.union(raw["gvz"].index)).ffill().reindex(s.index)
        sg = g / 100 * math.sqrt(H / 252)
        inr = raw["usdinr"].reindex(s.index.union(raw["usdinr"].index)).ffill().reindex(s.index)
        li = np.log(inr).diff()
        lg = np.log(raw["gold_usd"].reindex(s.index)).diff()
        si = li.rolling(63).std() * math.sqrt(H)
        rho = lg.rolling(252).corr(li)
        sig = np.sqrt(sg ** 2 + si ** 2 + 2 * rho * sg * si)
        method = ("Options-implied: CBOE Gold Volatility Index (GVZ, FRED GVZCLS) for the dollar gold price, combined with "
                  "USD/INR's last-3-month historical volatility and their 1-year correlation.")
        vol_src = dict(label="GVZ", value=round(float(raw["gvz"].iloc[-1]), 2), as_of=iso(raw["gvz"].index[-1]), url="https://fred.stlouisfed.org/series/GVZCLS")
    elif pid == "crude" and "ovx" in raw:
        o = raw["ovx"].reindex(s.index.union(raw["ovx"].index)).ffill().reindex(s.index)
        sig = o / 100 * math.sqrt(H / 252)
        method = "Options-implied: CBOE Crude Oil Volatility Index (OVX, FRED OVXCLS). OVX is measured on US (WTI) oil options and applied to Brent."
        vol_src = dict(label="OVX", value=round(float(raw["ovx"].iloc[-1]), 2), as_of=iso(raw["ovx"].index[-1]), url="https://fred.stlouisfed.org/series/OVXCLS")
    else:
        sig = hv
        method = "Historical: how much the price moved day to day over the last 3 months (63 trading days), scaled to one month. Not market-implied."
        if pid == "pta":
            method += " PTA is a rolling futures contract, so roll days add some noise."
        vol_src = None
    sig = sig.dropna()
    if sig.empty:
        return None, None
    sg, p0 = float(sig.iloc[-1]), float(s.iloc[-1])
    rng = dict(method=method, implied=vol_src is not None, vol_src=vol_src, sigma_pct=round(sg * 100, 2), from_value=round(p0, 2), from_date=iso(s.index[-1]),
               p68=[round(p0 * math.exp(-Z68 * sg), 2), round(p0 * math.exp(Z68 * sg), 2)],
               p90=[round(p0 * math.exp(-Z90 * sg), 2), round(p0 * math.exp(Z90 * sg), 2)],
               horizon="about 1 month (21 trading days)",
               direction="No reliable direction signal", direction_note="The range is centred on today's price. We have not found a back-tested up/down signal, so none is shown.")
    hist5 = sig[sig.index >= sig.index[-1] - pd.Timedelta(days=5 * 365)]
    rng["sigma_rank_5y"] = round(float((hist5 < sg).mean()) * 100)  # percentile of today's expected swing vs last 5 years
    rng["swing"] = "wider" if rng["sigma_rank_5y"] >= 75 else "narrower" if rng["sigma_rank_5y"] <= 25 else "normal"
    calib = band_hits(s, sig)
    return rng, calib


if __name__ == "__main__":
    main()
