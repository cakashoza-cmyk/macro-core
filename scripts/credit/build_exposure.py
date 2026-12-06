"""Build data/exposure_matrix.json from MoSPI Supply-Use Table 2023-24 + the fixed spec. Run by hand when a new SUT is released.
Cost weight of variable v in industry i = sum over the SUT products mapped to v of (purchases of that product by i) / (output of i).
Imported-input share = sum_p use_pi * imports_p / (domestic output_p + imports_p) / output_i  (import-proportionality assumption).
Export share = sum_p (supply_pi / domestic output_p) * exports_p / output_i  (industry's share of each product's exports = its share of that product's output).
No LLM numbers: every number below is computed from the official table or is a documented [MODEL] convention from spec.py."""
import json, sys
from pathlib import Path
import pandas as pd, numpy as np
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import spec as SP
ROOT = HERE.parent.parent
XL = HERE / "src" / "SUT_2023-24.xlsx"
num = lambda x: pd.to_numeric(x, errors="coerce")
u = pd.read_excel(XL, "Use Table 2023-24", header=None)
s = pd.read_excel(XL, "Supply Table 2023-24", header=None)
IND_COLS = u.iloc[1, 2:69].tolist()
assert IND_COLS == s.iloc[1, 2:69].tolist()
PROD = {int(a): str(b).strip() for a, b in zip(u.iloc[2:157, 0], u.iloc[2:157, 1])}
U = u.iloc[2:157, 2:69].apply(num).fillna(0.0); U.index = range(1, 156); U.columns = IND_COLS
S = s.iloc[2:157, 2:69].apply(num).fillna(0.0); S.index = range(1, 156); S.columns = IND_COLS
OUT = num(s.iloc[160, 2:69]); OUT.index = IND_COLS
IC = num(u.iloc[160, 2:69]); IC.index = IND_COLS
CFC = num(u.iloc[165, 2:69]); CFC.index = IND_COLS
OS = num(u.iloc[167, 2:69]); OS.index = IND_COLS
scol = {str(h).strip(): i for i, h in enumerate(s.iloc[1].tolist())}
ucol = {str(h).strip(): i for i, h in enumerate(u.iloc[1].tolist())}
dom = num(s.iloc[2:157, scol["Supply at BP"]]).fillna(0.0).values
imp = num(s.iloc[2:157, scol["Imports after cif adj"] if "Imports after cif adj" in scol else scol["Imports"]]).fillna(0.0).values
exp_ = num(u.iloc[2:157, ucol["Export"]]).fillna(0.0).values
m_share = pd.Series(np.where(dom + imp > 0, imp / (dom + imp), 0.0), index=range(1, 156))
exp_s = pd.Series(exp_, index=range(1, 156)); dom_s = pd.Series(dom, index=range(1, 156))

prod2var = {}
for v in SP.VARS:
    for p, q in (v.get("products") or {}).items():
        assert p not in prod2var, p
        prod2var[p] = (v["id"], q)
VAR = {v["id"]: v for v in SP.VARS}

def r4(x): return None if x is None or not np.isfinite(x) else round(float(x), 4)

inds = {}
for iid, d in SP.IND.items():
    cols = d["cols"]
    out = float(OUT[cols].sum())
    use = U[cols].sum(axis=1)
    sup = S[cols].sum(axis=1)
    excl = set(d.get("excl", []))
    remap = d.get("remap", {})
    cost = {}
    detail = []
    if not d.get("no_cost"):
        for p, val in use.items():
            if val <= 0 or p in excl: continue
            if p in remap: vid, q = remap[p], "direct (industry-specific remap)"
            elif p in prod2var: vid, q = prod2var[p]
            else: continue
            w = val / out
            cost[vid] = cost.get(vid, 0.0) + w
            detail.append(dict(product=p, name=PROD[p], var=vid, share=r4(w), match=q))
    tracked = sum(cost.values())
    ic_share = float(IC[cols].sum()) / out
    excl_share = float(sum(use[p] for p in excl if p in use.index)) / out
    imp_share = float((use * m_share).sum()) / out
    with np.errstate(divide="ignore", invalid="ignore"):
        ex = (sup / dom_s.replace(0, np.nan) * exp_s).fillna(0.0)
    exp_share = min(1.0, float(ex.sum()) / out)
    pt_lvl, pt_basis, pt_src, pt_url = d["pt"]
    ptf = SP.PT_FACTOR[pt_lvl]
    # signed exposures e (+ = a rise in the variable hurts)
    E = {}
    for vid, w in cost.items():
        E.setdefault(vid, []).append(dict(leg="cost", w=r4(w), e=r4(w * (1 - ptf)), tag="[IO 2023-24]" + ("" if not d.get("remap") or vid != "gold" else " remapped"), channel="margin"))
    for vid, st in (d.get("rev") or {}).items():
        E.setdefault(vid, []).append(dict(leg="rev", strength=st, e=-SP.REV_STRENGTH[st], tag="[MODEL]", channel="margin"))
    if not d.get("no_cost"):
        fx_e = imp_share * (1 - ptf) - exp_share
        E.setdefault("usdinr", []).append(dict(leg="fx", import_share=r4(imp_share), export_share=r4(exp_share), e=r4(fx_e), tag="[IO 2023-24 derived]", channel="margin"))
    else:
        E.setdefault("usdinr", []).append(dict(leg="fx", import_share=None, export_share=r4(exp_share), e=r4(-exp_share), tag="[IO 2023-24 derived; input mix not applicable]", channel="margin"))
    st_x = "S" if exp_share >= 0.30 else "M" if exp_share >= 0.10 else "W" if exp_share >= 0.03 else None
    goods = all(IND_COLS.index(c) < 40 for c in cols)  # agriculture, mining, manufacturing columns only (merchandise exports)
    if st_x and goods:
        E.setdefault("exports", []).append(dict(leg="model", strength=st_x, e=-SP.STRENGTH[st_x], tag="[IO-derived strength]", channel="volume", basis=f"export share {exp_share:.1%}"))
    for vid, st in (d.get("model") or {}).items():
        E.setdefault(vid, []).append(dict(leg="model", strength=st, e=SP.MODEL_SIGN[vid] * SP.STRENGTH[st], tag="[MODEL]", channel=SP.CHANNEL[vid]))
    inds[iid] = dict(sut_cols=cols, output_cr=round(out), ic_share=r4(ic_share), tracked_cost_share=r4(tracked), untracked_cost_share=r4(ic_share - tracked - excl_share),
                     excluded=[dict(product=p, name=PROD[p], share=r4(use[p] / out)) for p in sorted(excl)], excluded_share=r4(excl_share),
                     import_share=r4(imp_share), export_share=r4(exp_share), cfc_share=r4(float(CFC[cols].sum()) / out), os_share=r4(float(OS[cols].sum()) / out),
                     no_cost=bool(d.get("no_cost")), shared_col=[k for k, dd in SP.IND.items() if k != iid and dd["cols"] == cols],
                     cost_detail=sorted(detail, key=lambda x: -x["share"]),
                     pass_through=dict(level=pt_lvl, factor=ptf, basis=pt_basis, source=pt_src, url=pt_url, tag="[EVIDENCE]" if pt_url else "[ASSUMPTION]"),
                     exposures=E)
res = dict(
    sut=SP.SUT, built_from=str(XL.name), conventions=dict(strength=SP.STRENGTH, rev_strength=SP.REV_STRENGTH, pass_through=SP.PT_FACTOR, model_sign=SP.MODEL_SIGN),
    method=["Cost weights [IO 2023-24]: purchases of the mapped SUT products ÷ industry output (both Rs crore, current prices). 'direct' = the variable is a price of that product; 'proxy' = the variable drives that product's price.",
            "FX [IO 2023-24 derived]: imported-input share (import-proportionality assumption) × (1 − pass-through) minus export share (industry's share of each product's exports assumed equal to its share of that product's domestic output).",
            "[MODEL]: sign fixed by economics, strength S/M/W mapped to fixed numbers; own-output price legs use a separate scale (share of revenue that tracks the price). Not estimated from data.",
            "Pass-through high/medium/low → 0.6/0.3/0.0 of a cost move passed to buyers ([MODEL] convention); level from cited evidence where available, else [ASSUMPTION]."],
    industries=inds)
(ROOT / "data" / "exposure_matrix.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
for k, v in inds.items():
    top = sorted(((vid, sum(x["e"] for x in xs)) for vid, xs in v["exposures"].items()), key=lambda t: -abs(t[1]))[:6]
    print(f"{k:18s} IC {v['ic_share']:.2f} tracked {v['tracked_cost_share']:.2f} imp {v['import_share']:.2f} exp {v['export_share']:.2f} | " + ", ".join(f"{a}:{b:+.3f}" for a, b in top))
