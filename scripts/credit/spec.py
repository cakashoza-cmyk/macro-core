"""Fixed specification for the Credit risk tab. Edited by hand only; no LLM numbers.
VARS: the fixed set of common variables (one official/free series each).
IND:  industries (from the industry risk map) -> MoSPI Supply-Use Table 2023-24 industry column(s), filters and [MODEL] exposures."""

SUT = dict(
    title="Supply and Use Tables 2023-24 (Use Table at purchasers' prices, current prices, Rs crore; 155 products x 67 industries)",
    publisher="National Accounts Division, Ministry of Statistics and Programme Implementation (MoSPI)",
    released="31 Aug 2026 (product-name correction for Sl. 43/44 published 20 Nov 2026)",
    url="https://www.mospi.gov.in/uploads/publications_reports/publications_reports1788173315135_8fb39764-d999-48c2-a479-67aee1e91051_Supply_Use_table_2023-24_(1).xlsx",
    page="https://www.mospi.gov.in/publications-reports/innerpage/847",
    note_url="https://www.mospi.gov.in/uploads/publications_reports/publications_reports1788173257610_f0d5f86d-0465-410e-85e8-f1c271803f26_Note_Supply_Use_Tables_2022-23,2023-24_(1).pdf",
)

# group: cost (commodity input; weight from SUT), macro (weight from SUT-derived shares or [MODEL])
# products: SUT product serial numbers whose purchases this variable prices; q: direct = the variable is a price of that product; proxy = it drives it
VARS = [
 dict(id="brent", en="Crude oil (Brent, ₹)", gu="ક્રૂડ ઓઇલ (બ્રેન્ટ, ₹)", group="cost", src="wb", wb="Crude oil, Brent", products={44: "direct", 85: "direct", 88: "proxy"}),
 dict(id="natgas", en="Natural gas / LNG (Asia, ₹)", gu="નેચરલ ગેસ / LNG (એશિયા, ₹)", group="cost", src="wb", wb="Liquefied natural gas, Japan", products={43: "proxy", 129: "proxy"}),
 dict(id="coal", en="Coal (India non-coking, WPI)", gu="કોલસો (ભારત નોન-કોકિંગ, WPI)", group="cost", src="wpi", wpi="1201000000|non-coking coal|", old="coal", products={42: "direct"}),
 dict(id="power", en="Electricity price (WPI)", gu="વીજળીનો ભાવ (WPI)", group="cost", src="wpi", wpi="1203000000|thermal electricity|thermal coal electricity", old="power", products={128: "direct"}),
 dict(id="ironore", en="Iron ore (₹)", gu="આયર્ન ઓર (₹)", group="cost", src="wb", wb="Iron ore, cfr spot", products={45: "direct"}),
 dict(id="steel", en="Steel (HR coil, WPI)", gu="સ્ટીલ (HR કોઇલ, WPI)", group="cost", src="wpi", wpi="1314000000|manufacture of basic iron and steel|hot rolled steel coils/sheets/strips", old="hrc", products={98: "direct", 99: "proxy", 100: "proxy"}),
 dict(id="nonferrous", en="Base metals (aluminium, copper, zinc; ₹)", gu="બેઝ મેટલ્સ (એલ્યુમિનિયમ, તાંબું, ઝીંક; ₹)", group="cost", src="wbbasket", wb=["Aluminum", "Copper", "Zinc"], products={101: "direct", 47: "proxy", 48: "proxy"}),
 dict(id="gold", en="Gold (₹)", gu="સોનું (₹)", group="cost", src="wb", wb="Gold", products={}),
 dict(id="polyester", en="Polyester yarn (WPI)", gu="પોલિએસ્ટર યાર્ન (WPI)", group="cost", src="wpi", wpi="1310000000|manufacture of man-made fibres|synthetic polyster yarn", old_wpi="1304000000|preparation and spinning of textile fibres|synthetic yarn", products={71: "direct"}),
 dict(id="polymers", en="Polymers (polypropylene, WPI)", gu="પોલિમર (પોલિપ્રોપિલિન, WPI)", group="cost", src="wpi", wpi="1310000000|manufacture of plastics and synthetic rubber in primary forms|polypropylene incl. co-polymer", products={94: "direct"}),
 dict(id="cotton", en="Cotton (raw, WPI)", gu="કપાસ (કાચો, WPI)", group="cost", src="wpi", wpi="1102000000|fibres|raw cotton", old_wpi="1102000000|fibres|raw cotton", products={10: "direct", 70: "proxy"}),
 dict(id="edible_oil", en="Edible oil (palm oil, ₹)", gu="ખાદ્ય તેલ (પામ તેલ, ₹)", group="cost", src="wb", wb="Palm oil", products={57: "direct", 7: "proxy", 8: "proxy", 9: "proxy"}),
 dict(id="grains", en="Grains (rice, wheat, maize; ₹)", gu="અનાજ (ચોખા, ઘઉં, મકાઈ; ₹)", group="cost", src="wbbasket", wb=["Rice, Thai 5%", "Wheat, US HRW", "Maize"], products={1: "proxy", 2: "proxy", 3: "proxy", 58: "proxy", 60: "proxy", 61: "proxy"}),
 dict(id="fertiliser", en="Fertiliser (urea, DAP; ₹)", gu="ખાતર (યુરિયા, DAP; ₹)", group="cost", src="wbbasket", wb=["Urea", "DAP"], products={89: "direct"}),
 dict(id="cement", en="Cement (OPC, WPI)", gu="સિમેન્ટ (OPC, WPI)", group="cost", src="wpi", wpi="1313000000|manufacture of cement, lime and plaster|ordinary portland cement (opc)", old_wpi="1313000000|manufacture of cement, lime and plaster|ordinary portland cement", products={96: "direct"}),
 dict(id="usdinr", en="Rupee per US dollar", gu="ડોલર સામે રૂપિયો", group="macro", src="fred", fred="EXINUS", kind="pct"),
 dict(id="in10", en="India 10-year G-sec yield", gu="ભારત 10 વર્ષ G-sec યીલ્ડ", group="macro", src="fred", fred="INDIRLTLT01STM", kind="pt"),
 dict(id="repo", en="RBI policy repo rate", gu="RBI રેપો રેટ", group="macro", src="bis", kind="pt"),
 dict(id="cpi", en="India CPI inflation (y/y)", gu="ભારત CPI મોંઘવારી (વાર્ષિક)", group="macro", src="oecd_cpi", kind="pt"),
 dict(id="iip", en="Industrial output growth (IIP, y/y)", gu="ઔદ્યોગિક ઉત્પાદન વૃદ્ધિ (IIP, વાર્ષિક)", group="macro", src="iip", kind="pt"),
 dict(id="exports", en="India merchandise exports (US$)", gu="ભારતની માલ નિકાસ (US$)", group="macro", src="fred", fred="XTEXVA01INM667S", kind="pct"),
 dict(id="usdemand", en="US retail sales (demand)", gu="અમેરિકી રિટેલ વેચાણ (માંગ)", group="macro", src="fred", fred="RSAFS", kind="pct"),
 dict(id="freight", en="Ocean freight (US deep-sea freight PPI)", gu="દરિયાઈ નૂર (US ડીપ-સી ફ્રેટ PPI)", group="macro", src="fred", fred="PCU483111483111", kind="pct"),
 dict(id="monsoon", en="Monsoon rainfall vs normal", gu="ચોમાસું: સામાન્ય સામે વરસાદ", group="macro", src="unknown", kind="pt",
      why="IMD publishes rainfall vs normal as maps, PDFs and dashboard images; no stable machine-readable official series was found, so this variable is Unknown rather than estimated."),
]

# [MODEL] strengths -> fixed numbers (documented convention, not estimated): share-of-revenue-equivalent per 1 standard-deviation move
STRENGTH = {"S": 0.15, "M": 0.08, "W": 0.03}
REV_STRENGTH = {"S": 0.6, "M": 0.3, "W": 0.1}   # own-output price: share of revenue that tracks this price ([MODEL])
PT_FACTOR = {"high": 0.6, "medium": 0.3, "low": 0.0}  # share of a cost move passed on to buyers ([MODEL] convention)

# cols: SUT industry column names (output-weighted if several). excl: SUT products dropped for this sub-industry ([MODEL] filter).
# remap: {product: var} overrides the product's default variable. no_cost: SUT column does not represent this industry's input mix.
# rev: own-output price exposure {var: strength}. model: {var: strength} for rates, demand, monsoon, freight, CPI (sign fixed by variable).
# pt: (level, basis, source, url)
A = "[ASSUMPTION]"
IND = {
 "cotton_spinning": dict(cols=["Manufacture of textiles + cotton ginning"], excl=[71, 94], model=dict(repo="W", usdemand="W", freight="W", monsoon="W"),
                         pt=("low", "Spinners are price-takers on yarn; yarn follows cotton with a lag when export demand is soft.", A, None)),
 "mmf_weaving": dict(cols=["Manufacture of textiles + cotton ginning"], excl=[10, 70], model=dict(repo="W", usdemand="W"),
                     pt=("low", "Weavers are price-takers on yarn (large PTA-POY producers set yarn prices) and weak on grey-fabric pricing.", A, None)),
 "gems_jewellery": dict(cols=["Other Manufacturing"], remap={101: "gold"}, rev=dict(gold="S"), model=dict(repo="W", usdemand="S"),
                        pt=("high", "Jewellery is priced off the day's gold rate, so gold moves pass to buyers; diamond prices do not.", A, None)),
 "chemicals_dyes": dict(cols=["Manufacture of chemical and chemical products except pharmaceuticals, medicinal and botanical products"], model=dict(iip="W", usdemand="W", freight="W"),
                        pt=("medium", "Specialty products reprice with a lag; commodity chemicals follow global spreads.", A, None)),
 "pharma": dict(cols=["Manufacture of pharmaceutical; medicinal chemicals and botanical products"], model=dict(usdemand="M"),
                pt=("low", "Scheduled formulations are price-controlled (NLEM/DPCO) and US generics face price erosion.", A, None)),
 "steel_integrated": dict(cols=["Manufacture of Basic Iron and Steel + Casting of iron and steel"], rev=dict(steel="S"), model=dict(in10="M", iip="M", freight="W"),
                          pt=("medium", "Flat-steel prices follow import parity and domestic demand, not cost.", A, None)),
 "steel_rerollers": dict(cols=["Manufacture of Basic Iron and Steel + Casting of iron and steel"], excl=[45], rev=dict(steel="M"), model=dict(iip="M", repo="W"),
                         pt=("low", "Re-rollers buy billets and sell long products in a fragmented market; rebar does not always keep pace with billet. HR coil (the tracked steel price) is a flat product, so it only proxies their selling price.", A, None)),
 "non_ferrous": dict(cols=["Manufacture of basic precious and non-ferrous metals + Casting of non-ferrous metals"], rev=dict(nonferrous="S"), model=dict(iip="W"),
                     pt=("high", "Products are priced off LME-linked benchmarks.", A, None)),
 "engineering_auto": dict(cols=["Manufacture of Transport", "Manufacture of machinery and equipments n.e.c."], model=dict(iip="M", repo="W", usdemand="W", monsoon="W", cpi="W"),
                          pt=("medium", "OEM supply contracts often carry periodic commodity-linked price revisions, with a lag.", A, None)),
 "cement": dict(cols=["Manufacture of other non-metallic mineral products"], rev=dict(cement="S"), model=dict(iip="M", in10="W"),
                pt=("medium", "Regional pricing power varies; fuel cost spikes are passed on partly and with a lag.", A, None)),
 "construction_infra": dict(cols=["Construction"], model=dict(in10="M", repo="W"),
                            pt=("medium", "Many public contracts carry price-variation clauses for steel, cement and fuel; fixed-price private contracts do not.", A, None)),
 "real_estate": dict(cols=["Construction"], model=dict(in10="S", repo="M", cpi="W"),
                     pt=("low", "Developers sell at market prices; building-cost rises cut margins on already-sold stock. Cost weights use the SUT Construction column because developers' building costs are recorded there.", A, None)),
 "power_thermal": dict(cols=["Electricity"], rev=dict(power="S"), model=dict(in10="S", iip="W"),
                       pt=("high", "Fuel and power-purchase cost changes pass through to consumer tariffs monthly under Rule 14, Electricity (Amendment) Rules 2022 (automatic FPPAS). Generators on long-term PPAs recover fuel as energy charge.", "Ministry of Power, Electricity (Amendment) Rules 2022, G.S.R. 911(E), 29 Dec 2022; CEA note on FPPAS", "https://cea.nic.in/api/dashboardReports/view-pdf/en/8096acc6-b4d0-4859-af6a-68e011036607")),
 "power_renewable": dict(cols=["Electricity"], no_cost=True, model=dict(in10="S", repo="W"),
                         pt=("low", "Fixed long-term PPA tariffs; costs are mostly up-front capex and debt service.", A, None)),
 "fertilisers": dict(cols=["Manufacture of chemical and chemical products except pharmaceuticals, medicinal and botanical products"], rev=dict(fertiliser="W"), model=dict(monsoon="M", freight="W"),
                     pt=("high", "Urea MRP is fixed by government and subsidy covers the gap to cost (New Urea Policy 2015); P&K under Nutrient Based Subsidy. Input-cost moves fall mainly on the subsidy, but delayed subsidy payments stretch working capital.", "Department of Fertilizers (Government of India), urea pricing and NBS policy", "https://www.fert.nic.in/")),
 "sugar": dict(cols=["Manufacture of other food products"], model=dict(monsoon="M", repo="W"),
               pt=("low", "Cane price (FRP) is fixed by government; the sugar Minimum Selling Price has been ₹31/kg since 2019.", "PIB, FRP 2026-27; Sugar Price (Control) Order", "https://pib.gov.in/newsite/archiveContent.aspx?relid=288558")),
 "edible_oil": dict(cols=["Production, processing and preservation of meat, fish, fruit, vegetables, oils and fats"], rev=dict(edible_oil="S"), model=dict(monsoon="W", freight="W", repo="W"),
                    pt=("medium", "Refined oil prices track imported crude oil prices; inventory losses hit when global prices fall.", A, None)),
 "food_processing": dict(cols=["Manufacture of grain mill products, etc. and animal feeds", "Manufacture of other food products"], model=dict(cpi="W", monsoon="W"),
                         pt=("medium", "Branded players reprice; unbranded processors compete on price.", A, None)),
 "rice_agri": dict(cols=["Manufacture of grain mill products, etc. and animal feeds"], rev=dict(grains="S"), model=dict(monsoon="S", freight="M", repo="W"),
                   pt=("low", "Paddy cost is set by MSP; export prices are set globally; export curbs can cut sales overnight.", A, None)),
 "paper": dict(cols=["Manufacture of paper and paper products"], model=dict(iip="W"),
               pt=("medium", "Paper prices follow imports and pulp cycles.", A, None)),
 "plastics": dict(cols=["Manufacture of rubber & plastic products"], model=dict(iip="W", repo="W"),
                  pt=("medium", "Processors reprice with polymer prices with a lag; small processors absorb more.", A, None)),
 "ceramics_tiles": dict(cols=["Manufacture of other non-metallic mineral products"], model=dict(freight="M", in10="W"),
                        pt=("low", "Fragmented cluster with overcapacity; gas cost rises are hard to pass on.", A, None)),
 "poultry_feed": dict(cols=["Livestock"], model=dict(monsoon="W", cpi="W"),
                      pt=("low", "Farm-gate chicken prices swing with supply; feed cost cannot be passed on quickly.", A, None)),
 "hotels": dict(cols=["Hotels & Restaurant"], model=dict(in10="M", cpi="W", repo="W"),
                pt=("medium", "Room rates reprice daily, but in a downturn occupancy falls first.", A, None)),
 "nbfc": dict(cols=["Financial Services"], no_cost=True, model=dict(in10="S", repo="S", cpi="W"),
              pt=("medium", "Can reprice new loans; fixed-rate books lag funding-cost rises.", A, None)),
 "trading": dict(cols=["Trade"], no_cost=True, model=dict(repo="M", iip="W", in10="W"),
                 pt=("high", "Margins are earned on throughput; price risk is mainly inventory held.", A, None)),
 "logistics": dict(cols=["Land Transport"], model=dict(iip="M", in10="W", repo="W"),
                   pt=("medium", "Diesel escalation clauses are common in contracts, but spot truck rates lag.", A, None)),
 "telecom": dict(cols=["Communication"], model=dict(in10="M"),
                 pt=("low", "Tariffs change rarely and in steps.", A, None)),
 "it_exporters": dict(cols=["Computer and related services"], model=dict(usdemand="S"),
                      pt=("medium", "Costs are mainly salaries; contracts are in US$.", A, None)),
 "consumer_durables": dict(cols=["Manufacture of Electrical equipments", "Manufacture of electronic component, consumer electronics, magnetic and optical media"], model=dict(cpi="W", monsoon="W", iip="W"),
                           pt=("medium", "Brands raise list prices periodically after commodity rises.", A, None)),
 "solar_epc": dict(cols=["Manufacture of Electrical equipments"], model=dict(in10="M", repo="W"),
                   pt=("low", "Fixed-price EPC contracts; module and metal price rises fall on the contractor.", A, None)),
}

# Sign of the [MODEL] macro exposures: +1 = a RISE in the variable hurts; -1 = a FALL hurts (a rise helps)
MODEL_SIGN = {"in10": 1, "repo": 1, "cpi": 1, "freight": 1, "iip": -1, "usdemand": -1, "monsoon": -1, "exports": -1}
CHANNEL = {"cost": "margin", "rev": "margin", "fx": "margin", "in10": "debt", "repo": "debt", "cpi": "volume", "iip": "volume", "usdemand": "volume", "exports": "volume", "monsoon": "volume", "freight": "margin"}

FSR_KEY = {"cotton_spinning": "textiles", "mmf_weaving": "textiles", "gems_jewellery": "gems_jewellery", "chemicals_dyes": "chemicals", "steel_integrated": "basic_metals",
           "steel_rerollers": "basic_metals", "non_ferrous": "basic_metals", "engineering_auto": "engineering", "cement": "cement", "construction_infra": "construction",
           "power_thermal": "power", "power_renewable": "power", "food_processing": "food", "paper": "paper", "plastics": "rubber_plastics", "telecom": "infrastructure",
           "fertilisers": "chemicals", "sugar": "food", "edible_oil": "food", "rice_agri": "food", "pharma": "chemicals"}
FSR_PARENT = {"fertilisers", "sugar", "edible_oil", "rice_agri", "pharma", "steel_rerollers", "non_ferrous", "power_renewable", "telecom"}  # shown as the parent sector's series

GU_IND = {
 "cotton_spinning": "ટેક્સટાઇલ: કોટન સ્પિનિંગ", "mmf_weaving": "ટેક્સટાઇલ: MMF વીવિંગ / પ્રોસેસિંગ", "gems_jewellery": "હીરા અને ઝવેરાત", "chemicals_dyes": "કેમિકલ્સ અને ડાઇ",
 "pharma": "ફાર્મા (API અને ફોર્મ્યુલેશન)", "steel_integrated": "સ્ટીલ (ઇન્ટિગ્રેટેડ)", "steel_rerollers": "સ્ટીલ રી-રોલર્સ અને સેકન્ડરી સ્ટીલ", "non_ferrous": "નોન-ફેરસ ધાતુઓ",
 "engineering_auto": "એન્જિનિયરિંગ અને ઓટો કમ્પોનન્ટ", "cement": "સિમેન્ટ", "construction_infra": "કન્સ્ટ્રક્શન અને ઇન્ફ્રા કોન્ટ્રાક્ટર", "real_estate": "રિયલ એસ્ટેટ ડેવલપર",
 "power_thermal": "વીજળી: થર્મલ", "power_renewable": "વીજળી: રિન્યુએબલ", "fertilisers": "ખાતર", "sugar": "ખાંડ", "edible_oil": "ખાદ્ય તેલ (રિફાઇનિંગ, પિલાણ)",
 "food_processing": "ફૂડ પ્રોસેસિંગ", "rice_agri": "ચોખા અને કૃષિ પ્રોસેસિંગ", "paper": "કાગળ", "plastics": "પ્લાસ્ટિક પ્રોસેસિંગ", "ceramics_tiles": "સિરામિક અને ટાઇલ્સ",
 "poultry_feed": "પોલ્ટ્રી અને ફીડ", "hotels": "હોટેલ અને પ્રવાસન", "nbfc": "NBFC", "trading": "ટ્રેડિંગ અને હોલસેલ", "logistics": "લોજિસ્ટિક્સ અને રોડ ટ્રાન્સપોર્ટ",
 "telecom": "ટેલિકોમ અને ટાવર", "it_exporters": "IT સેવા નિકાસકાર", "consumer_durables": "કન્ઝ્યુમર ડ્યુરેબલ્સ", "solar_epc": "સોલર EPC",
}
