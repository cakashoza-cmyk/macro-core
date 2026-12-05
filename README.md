# Macro Core

A simple, visual view of the few global forces that move gold, USD/INR, crude oil and polyester-yarn costs (PTA), with honest 1-month likely ranges that are back-tested for calibration. English + Gujarati (Gujarati is a draft awaiting proofreading). Educational only; no buy/sell calls, no targets, no direction forecasts.

- `scripts/fetch.py` pulls free public data (FRED: Fed broad dollar, EIA Brent, UST 10y, CBOE VIX/GVZ/OVX, BLS CPI, IMF copper, OECD India 10y; OECD India CPI; ECB USD/INR via Frankfurter; RBI homepage; COMEX gold and Zhengzhou PTA via the Sina public quote feed) and writes `data/core.json`.
- Force state: last 3-month change ÷ standard deviation of 3-month changes over 10 years; >+0.5 Rising, <−0.5 Easing, else Steady.
- Drivers: correlation of monthly changes over the last 60 complete months, among candidate forces fixed in advance.
- Ranges: implied vol (GVZ, OVX) where free, else 63-day historical vol; 68% and 90% log-normal bands, back-tested on every past day (21-trading-day horizon).
- Refresh: GitHub Actions daily at 06:47 IST. No keys, no backend, no AI-generated numbers. Gaps are shown as Unknown.
