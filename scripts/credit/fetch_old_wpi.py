"""One-time: frozen WPI 2011-12-base history (base ended Apr 2026) for the credit tab's splices. Writes data/credit_wpi_old.json."""
import sys, json
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import fetch as F, parity as P
WANT = {
 "hrc": ("1314000000", "mild steel - flat products", "hot rolled (hr) coils & sheets, including narrow strip"),
 "coal": ("1201000000", "non-coking coal", None),
 "power": ("1203000000", None, "electricity"),
 "pp": ("1310000000", None, None),
}
out = {}
for k, (g, sg, it) in WANT.items():
    if k == "pp":
        continue
    ser = {}
    for y in range(2012, 2027):
        rows = P.wpi_year(F, "2011-12", g, y)
        for x in rows:
            if x.get("index_value") in (None, ""): continue
            if (x.get("subgroup") or "").lower() != (sg or "") : continue
            if (x.get("item") or "").lower() != (it or ""): continue
            if x.get("sub_subgroup") is not None: continue
            ser[f"{int(x['year'])}-{P.MON[x['month']]:02d}"] = float(x["index_value"])
    out[k] = dict(group=g, subgroup=sg, item=it, series=dict(sorted(ser.items())))
    print(k, len(ser), min(ser) if ser else None, max(ser) if ser else None)
Path(__file__).resolve().parents[2].joinpath("data/credit_wpi_old.json").write_text(json.dumps(dict(note="WPI base 2011-12 (Office of the Economic Adviser via MoSPI API), frozen history used only to extend base-2022-23 series backwards by ratio splice.", items=out), indent=0))
