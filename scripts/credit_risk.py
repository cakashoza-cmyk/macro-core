"""Credit risk tab: fixed common variables x official industry exposure matrix. Writes data/credit.json.
Free public sources only, fixed rules, no LLM numbers. A screening aid; NOT validated against defaults.
Variable metrics (monthly, last 10 years): level; 3m and 12m change (% for prices, points for rates/growth);
z3 / z12 = latest change / std of that change over the last 10 years; acceleration = z3 now minus z3 three months ago;
vol ratio = std of last 6 monthly changes / std of monthly changes over 10 years.
State (fixed rule on max(|z3|,|z12|)): <0.75 Calm (Moving if vol ratio >= 1.5), <1.5 Moving, <2.5 Sharp, else Extreme.
Industry net pressure = sum over variables of exposure e (signed; + = a rise hurts; cost legs already x (1 - pass-through)) x zmix,
zmix = mean of available z3, z12, clipped to +-3. Reading: >= 0.25 High, >= 0.10 Building, else Low; Insufficient data if < 50% of |e| has data."""
import json, sys, time
from pathlib import Path
import numpy as np, pandas as pd

ROOT = Path(__file__).resolve().parent.parent
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "credit")); sys.path.insert(0, str(HERE))
import spec as SP
OUT = ROOT / "data" / "credit.json"
EXPO = ROOT / "data" / "exposure_matrix.json"
WPI_C = ROOT / "data" / "credit_wpi.json"
WPI_OLD = ROOT / "data" / "credit_wpi_old.json"
IIP_C = ROOT / "data" / "credit_iip.json"
HIGH, BUILD = 0.25, 0.10
ZCLIP = 3.0
MON = {m: i for i, m in enumerate(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], 1)}
SRC = {
 "wb": ("World Bank Commodity Price Data (Pink Sheet), monthly; converted to ₹ with FRED EXINUS", "https://www.worldbank.org/en/research/commodity-markets"),
 "wbbasket": ("World Bank Pink Sheet, equal-weight average of the members' 10-year-normalised ₹ prices", "https://www.worldbank.org/en/research/commodity-markets"),
 "wpi": ("Office of the Economic Adviser, WPI item index via MoSPI API (base 2022-23; base 2011-12 history joined by ratio where available)", "https://esankhyiki.mospi.gov.in/"),
 "bis": ("Bank for International Settlements, central bank policy rates (RBI repo)", "https://data.bis.org/topics/CBPOL"),
 "oecd_cpi": ("OECD, India CPI all items, % change y/y", "https://data-explorer.oecd.org/"),
 "iip": ("MoSPI, Index of Industrial Production (General), growth y/y; base 2011-12 to Mar 2024, base 2022-23 from Apr 2024", "https://esankhyiki.mospi.gov.in/macroindicators?product=iip"),
 "unknown": ("India Meteorological Department (not machine-readable)", "https://mausam.imd.gov.in/"),
}
FRED_NAME = {"EXINUS": "FRED EXINUS (Federal Reserve H.10, monthly)", "INDIRLTLT01STM": "FRED INDIRLTLT01STM (OECD, India 10-year government bond yield)",
             "XTEXVA01INM667S": "FRED XTEXVA01INM667S (OECD, India exports of goods, US$, seasonally adjusted)", "RSAFS": "FRED RSAFS (US Census, advance retail sales)",
             "PCU483111483111": "FRED PCU483111483111 (US BLS, PPI deep sea freight transportation)"}


def to_m(s):
    return s.dropna().sort_index().resample("ME").last().dropna()


def ser_from(d):
    return pd.Series({pd.Period(k, "M").to_timestamp(how="end").normalize(): v for k, v in d.items()}).sort_index() if d else pd.Series(dtype=float)


# ---------------------------------------------------------------- sources
def refresh_wpi(F, P, now, errs):
    cache = json.loads(WPI_C.read_text()) if WPI_C.exists() else {}
    keys = [v["wpi"] for v in SP.VARS if v["src"] == "wpi"]
    if not cache:  # seed from the parity cache (same API, same keys)
        try:
            W = json.loads((ROOT / "data" / "wpi_items.json").read_text())
            for k in keys:
                if k in W.get("2022-23", {}): cache[k] = dict(W["2022-23"][k])
            for v in SP.VARS:
                if v.get("old_wpi") and v["old_wpi"] in W.get("2011-12", {}): cache["old|" + v["old_wpi"]] = dict(W["2011-12"][v["old_wpi"]])
        except Exception as e:
            errs["wpi_seed"] = str(e)[:120]
    groups = sorted({k.split("|")[0] for k in keys})
    for g in groups:
        for y in (now.year - 1, now.year):
            try:
                rows = P.wpi_year(F, "2022-23", g, y)
                for x in rows: x["_g"] = g
                for k, s in P.wpi_match(rows, "2022-23").items():
                    if k in keys: cache.setdefault(k, {}).update(s)
            except Exception as e:
                errs[f"wpi_{g}_{y}"] = f"{type(e).__name__}: {e}"[:140]
    WPI_C.write_text(json.dumps(cache, indent=0, sort_keys=True))
    return cache


def wpi_series(v, cache, old_items):
    n = ser_from(cache.get(v["wpi"], {}))
    o = None
    if v.get("old") and v["old"] in old_items: o = ser_from(old_items[v["old"]]["series"])
    elif v.get("old_wpi") and ("old|" + v["old_wpi"]) in cache: o = ser_from(cache["old|" + v["old_wpi"]])
    note = "base 2022-23 only (from %s)" % (n.index[0].strftime("%b %Y") if len(n) else "?")
    if o is not None and len(n):
        ov = n.index.intersection(o.index)
        if len(ov) >= 6:
            f = float((n[ov] / o[ov]).mean())
            n = pd.concat([o[o.index < n.index[0]] * f, n]).sort_index()
            note = f"base 2011-12 history rescaled to base 2022-23 over {len(ov)} overlapping months"
    return n, note


def refresh_iip(F, now, errs):
    c = json.loads(IIP_C.read_text()) if IIP_C.exists() else {}
    def year(base, y):
        u = f"https://api.mospi.gov.in/api/iip/getIIPMonthly?base_year={base}&year={y}&Format=JSON&limit=200&type=General"
        r = json.loads(F.get(u, timeout=60, tries=3))
        return {f"{y}-{MON[x['month']]:02d}": float(x["growth_rate"]) for x in r.get("data", []) if x.get("category") == "General" and x.get("growth_rate") not in (None, "")}
    old = c.setdefault("2011-12", {}); new = c.setdefault("2022-23", {})
    if not old:
        for y in range(2013, 2025):
            try: old.update(year("2011-12", y))
            except Exception as e: errs[f"iip_old_{y}"] = str(e)[:100]
    for y in ([2024, 2025, now.year] if not new else [now.year - 1, now.year]):
        try: new.update(year("2022-23", y))
        except Exception as e: errs[f"iip_new_{y}"] = str(e)[:100]
    IIP_C.write_text(json.dumps(c, indent=0, sort_keys=True))
    o = {k: v for k, v in old.items() if k < "2024-04"}
    n = {k: v for k, v in new.items() if k >= "2024-04"}  # base 2022-23 'growth' in its first year is vs the base average, not y/y
    return ser_from({**o, **n})


# ---------------------------------------------------------------- metrics
def state_rule(z3, z12, vr):
    zs = [abs(z) for z in (z3, z12) if z is not None]
    if not zs: return "unknown"
    a = max(zs)
    if a >= 2.5: return "extreme"
    if a >= 1.5: return "sharp"
    if a >= 0.75 or (vr or 0) >= 1.5: return "moving"
    return "calm"


def metrics(s, kind):
    s = s.dropna()
    s = s[s.index > s.index[-1] - pd.DateOffset(years=11)]
    d = (lambda m: (s / s.shift(m) - 1) * 100) if kind == "pct" else (lambda m: s - s.shift(m))
    c1, c3, c12 = d(1), d(3), d(12)
    h3, h12 = c3.dropna().tail(120), c12.dropna().tail(120)
    z3 = float(c3.iloc[-1] / h3.std()) if len(h3) > 24 and np.isfinite(c3.iloc[-1]) else None
    z12 = float(c12.iloc[-1] / h12.std()) if len(h12) > 24 and np.isfinite(c12.iloc[-1]) else None
    z3p = float(c3.iloc[-4] / h3.std()) if len(h3) > 24 and len(c3.dropna()) > 4 and np.isfinite(c3.iloc[-4]) else None
    acc = (z3 - z3p) if z3 is not None and z3p is not None else None
    v6 = c1.dropna().tail(6).std(); vh = c1.dropna().tail(120).std()
    vr = float(v6 / vh) if vh and len(c1.dropna()) > 24 else None
    r = lambda x, n=2: None if x is None or not np.isfinite(x) else round(float(x), n)
    hist = s[s.index > s.index[-1] - pd.DateOffset(years=5)]
    return dict(as_of=s.index[-1].strftime("%Y-%m"), level=r(float(s.iloc[-1]), 2), chg3=r(float(c3.iloc[-1]), 2), chg12=r(float(c12.iloc[-1]), 2),
                z3=r(z3), z12=r(z12), accel=r(acc), vol_ratio=r(vr), months=int(len(s)), short=bool(len(h12) < 60),
                state=state_rule(r(z3), r(z12), r(vr)), hist=[[i.strftime("%Y-%m"), r(float(x), 3)] for i, x in hist.items()])


def zmix(m):
    zs = [m[k] for k in ("z3", "z12") if m.get(k) is not None]
    if not zs: return None
    return float(np.clip(np.mean(zs), -ZCLIP, ZCLIP))


# ---------------------------------------------------------------- build
def build(F, now):
    import parity as P
    prev = json.loads(OUT.read_text()) if OUT.exists() else {}
    prev_v = {v["id"]: v for v in prev.get("variables", [])}
    errs = {}
    X = json.loads(EXPO.read_text())
    try:
        wb, wb_url = P.wb_monthly(F, errs)
    except Exception as e:
        wb, wb_url = {}, None; errs["wb"] = f"{type(e).__name__}: {e}"[:160]
    fr = {}
    for sid in ["EXINUS", "INDIRLTLT01STM", "XTEXVA01INM667S", "RSAFS", "PCU483111483111"]:
        try: fr[sid] = to_m(F.fred(sid))
        except Exception as e: errs["fred_" + sid] = f"{type(e).__name__}: {e}"[:140]
    try: cache = refresh_wpi(F, P, now, errs)
    except Exception as e: cache = json.loads(WPI_C.read_text()) if WPI_C.exists() else {}; errs["wpi"] = str(e)[:140]
    old_items = json.loads(WPI_OLD.read_text())["items"] if WPI_OLD.exists() else {}
    fx = fr.get("EXINUS")

    def inr(name):
        s = wb[name]; f = fx.reindex(s.index).ffill() if fx is not None else None
        if f is None: raise ValueError("no USD/INR")
        return (s * f).dropna()

    variables = []
    for v in SP.VARS:
        rec = dict(id=v["id"], en=v["en"], gu=v["gu"], group=v["group"], kind=v.get("kind", "pct"))
        src, url = SRC.get(v["src"], ("", ""))
        note = None
        try:
            if v["src"] == "wb":
                s = inr(v["wb"])
            elif v["src"] == "wbbasket":
                parts = []
                for nm in v["wb"]:
                    x = inr(nm); x = x[x.index > x.index[-1] - pd.DateOffset(years=11)]
                    parts.append(x / x.mean() * 100)
                s = pd.concat(parts, axis=1).dropna().mean(axis=1)
                note = "equal-weight basket of " + ", ".join(v["wb"]) + " (each rescaled to its 11-year average = 100)"
            elif v["src"] == "wpi":
                s, note = wpi_series(v, cache, old_items)
            elif v["src"] == "fred":
                s = fr[v["fred"]]; src = FRED_NAME[v["fred"]]; url = f"https://fred.stlouisfed.org/series/{v['fred']}"
            elif v["src"] == "bis":
                s = to_m(F.bis_india_policy())
            elif v["src"] == "oecd_cpi":
                s = to_m(F.oecd_india_cpi())
            elif v["src"] == "iip":
                s = refresh_iip(F, now, errs)
                note = "y/y growth; base 2022-23's first year is excluded because its published growth is against the base-year average"
            else:
                rec.update(state="unknown", why=v.get("why"), source=src, url=url)
                variables.append(rec); continue
            if len(s) < 13: raise ValueError(f"only {len(s)} months")
            rec.update(metrics(s, rec["kind"]), source=src, url=url, note=note)
        except Exception as e:
            errs["var_" + v["id"]] = f"{type(e).__name__}: {e}"[:160]
            pv = prev_v.get(v["id"])
            if pv and pv.get("state") not in (None, "unknown"):
                rec = dict(pv); rec["stale"] = True
            else:
                rec.update(state="unknown", why="Source not available today", source=src, url=url)
        variables.append(rec)
    VM = {v["id"]: v for v in variables}

    cards = json.loads((HERE / "credit" / "risk_cards.json").read_text())
    fsr = json.loads((HERE / "credit" / "fsr_subsector.json").read_text())
    industries = []
    for iid, d in X["industries"].items():
        comps, unknown = [], []
        ch = {"margin": 0.0, "volume": 0.0, "debt": 0.0}
        wc = 0.0
        e_known = e_all = 0.0
        for vid, legs in d["exposures"].items():
            e = sum((l.get("e") or 0.0) for l in legs)
            if abs(e) < 1e-4: continue
            e_all += abs(e)
            m = VM.get(vid, {})
            z = zmix(m) if m.get("state") not in (None, "unknown") else None
            if z is None:
                unknown.append(dict(var=vid, e=round(e, 4))); continue
            e_known += abs(e)
            c = e * z
            for l in legs:
                ch[l["channel"]] += (l.get("e") or 0.0) * z
                if l["leg"] == "cost": wc += (l.get("w") or 0.0) * z
                if l["channel"] == "volume": wc += (l.get("e") or 0.0) * z
            comps.append(dict(var=vid, e=round(e, 4), z=round(z, 2), c=round(c, 4), legs=[{k: l[k] for k in l if k != "channel"} | {"ch": l["channel"]} for l in legs]))
        comps.sort(key=lambda x: -abs(x["c"]))
        net = sum(x["c"] for x in comps)
        cov = e_known / e_all if e_all else 0.0
        reading = "insufficient" if cov < 0.5 else "high" if net >= HIGH else "building" if net >= BUILD else "low"
        fk = SP.FSR_KEY.get(iid)
        g = None
        if fk:
            g = dict(key=fk, parent=iid in SP.FSR_PARENT, gnpa=[[k, v[fk]] for k, v in fsr["gnpa"].items() if fk in v])
        card = cards["cards"].get(iid, {})
        industries.append(dict(id=iid, en=card.get("name", iid), gu=SP.GU_IND.get(iid, card.get("name", iid)), net=round(net, 3), reading=reading, coverage=round(cov, 2),
                               channels={k: round(v, 3) for k, v in ch.items()} | {"wc": round(wc, 3)}, comps=comps, unknown=unknown,
                               expo=dict(sut_cols=d["sut_cols"], ic_share=d["ic_share"], tracked=d["tracked_cost_share"], untracked=d["untracked_cost_share"],
                                         excluded=d["excluded"], import_share=d["import_share"], export_share=d["export_share"], cfc_share=d["cfc_share"],
                                         no_cost=d["no_cost"], shared_col=d["shared_col"], pass_through=d["pass_through"], cost_detail=d["cost_detail"][:8]),
                               card=dict(buffer=card.get("buffer"), fail=card.get("fail"), q=card.get("q", []), ews=card.get("ews", []), fsr=card.get("fsr"), val=card.get("val")),
                               fsr=g))
    industries.sort(key=lambda x: (x["reading"] == "insufficient", -x["net"]))
    out = dict(generated_ist=now.strftime("%Y-%m-%d %H:%M"), thresholds=dict(high=HIGH, building=BUILD, zclip=ZCLIP), sut=X["sut"], conventions=X["conventions"],
               variables=variables, industries=industries, errors=errs, wb_url=wb_url, method_version=1,
               fsr_source=fsr["source"], std_ews=cards["std_ews"])
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1, allow_nan=False))
    F.log(f"wrote {OUT} ({len(errs)} credit source errors)")


if __name__ == "__main__":
    import fetch as F
    build(F, F.NOW)
