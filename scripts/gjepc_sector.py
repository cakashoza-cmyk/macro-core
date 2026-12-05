"""Parse GJEPC monthly 'Gem & Jewellery Exports-Imports' public reports (PDF text layer) for the month's
Cut & Polished Diamond (CPD) gross exports, rough diamond gross imports and polished lab-grown diamond (LGD) exports,
each with the same month a year earlier, as stated in the report. Nothing is OCR'd or guessed."""
import re

MON = {m: i for i, m in enumerate(["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"], 1)}
NUM = r"([\d,]+(?:\.\d+)?)"


def _ym(s):
    m = re.match(r"([A-Za-z]{3})[A-Za-z]*\.?,?\s*'?(\d{2,4})", s.strip())
    if not m or m.group(1).upper() not in MON:
        return None
    y = int(m.group(2)); y = y + 2000 if y < 100 else y
    return f"{y:04d}-{MON[m.group(1).upper()]:02d}"


def _f(s):
    return float(s.replace(",", ""))


def parse(text):
    t = re.sub(r"\*Trade figures are Provisional[^.]*\.", " ", text)
    t = re.sub(r"\s+", " ", t)
    out = {}
    # CPD exports, single month: "...gross export of Cut & Polished diamonds at US$ X million (...) in month of OCT 2026 ... as compared to US$ Y million"
    m = re.search(r"gross exports? of Cut (?:&|and) Polished diamonds at US\$\s*" + NUM + r"\s*million.{0,80}?in (?:the )?month of\s*([A-Za-z]+\.?\s*'?\d{2,4})"
                  r".{0,200}?(?:compared to|compared with|as against)\s*US\$\s*" + NUM + r"\s*million", t, re.I)
    if m:
        ym = _ym(m.group(2))
        if ym:
            out.update(month=ym, cpd_exp=_f(m.group(1)), cpd_exp_prev=_f(m.group(3)))
    m = re.search(r"Gross imports? of rough diamonds at US\$\s*" + NUM + r"\s*million.{0,80}?in (?:the month of )?([A-Za-z]+\.?\s*'?\d{2,4})\s*(?:have|has)"
                  r".{0,200}?(?:compared to|compared with|as against)\s*(?:the imports at\s*)?US\$\s*" + NUM + r"\s*million", t, re.I)
    if m:
        ym = _ym(m.group(2))
        if ym and ym == out.get("month", ym):
            out.update(month=ym, rough_imp=_f(m.group(1)), rough_imp_prev=_f(m.group(3)))
    m = re.search(r"export of (?:Polished |Worked )?Lab[- ]Grown Diamonds for the (?:period|month of|month)?\s*([A-Za-z]+\.?\s*'?\d{2,4})\s+at US\$\s*" + NUM +
                  r" million.{0,200}?(?:figure of|compared to|compared with|as against)\s*US\$\s*" + NUM + r" million", t, re.I)
    if m:
        ym = _ym(m.group(1))
        if ym and ym == out.get("month", ym):
            out.update(month=ym, lgd_exp=_f(m.group(2)), lgd_exp_prev=_f(m.group(3)))
    return out if out.get("month") else None
