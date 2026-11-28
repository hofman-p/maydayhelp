# Data Sources

This document tracks the sources used to compile and verify the emergency phone numbers in [`data/emergency-numbers.json`](data/emergency-numbers.json). For an emergency tool, traceability matters — every number should be verifiable against an authoritative source.

## Methodology

- Numbers were initially compiled from global databases (sources [1] and [2] below), then cross-referenced against ITU publications and government websites.
- Where discrepancies were found between sources, the most recent official government source was preferred.
- A full audit was performed in **February 2026**, correcting several entries (Algeria, Ethiopia, Gabon, Guatemala, Libya, Moldova, Namibia, Oman, Turkmenistan) and adding New Caledonia.
- A Wikipedia cross-reference audit was performed in **February 2026**, correcting Cameroon, Djibouti, Guinea medical numbers and updating Algeria and Thailand to prioritize tourist-facing numbers.
- Numbers marked with notes (e.g. "112 also works") indicate secondary/fallback numbers confirmed across multiple sources.

## Primary References

| # | Source | URL |
|---|--------|-----|
| 1 | World Population Review — 911 by Country | https://worldpopulationreview.com/country-rankings/911-by-country |
| 2 | Wikipedia — List of emergency telephone numbers | https://en.wikipedia.org/wiki/List_of_emergency_telephone_numbers |
| 3 | ITU-T E.129 — Important Numbers | https://www.itu.int/net/itu-t/inrdb/e129_important_numbers.aspx |
| 4 | U.S. Department of State — Country information pages | https://travel.state.gov/content/travel/en/international-travel.html |
| 5 | Local government / embassy websites | (per-country; see notes below) |

## Per-Country Sources

Each entry references one or more source numbers from the primary list above. Countries corrected during the February 2026 audit include additional notes.

### Africa

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| DZ | Algeria | [1][2][5] | Police set to 1548 (tourist police) as primary for travelers; general emergency police: 17; Gendarmerie: 1055 |
| AO | Angola | [1][2] | |
| BJ | Benin | [1][2] | |
| BW | Botswana | [1][2] | |
| BF | Burkina Faso | [1][2] | |
| BI | Burundi | [1][2] | |
| CV | Cabo Verde | [1][2] | |
| CM | Cameroon | [1][2] | Medical corrected from 112 to 119 (SAMU ambulance) — confirmed via Wikipedia audit |
| CF | Central African Republic | [1][2] | |
| TD | Chad | [1][2] | |
| KM | Comoros | [1][2] | |
| CG | Republic of the Congo | [1][2] | |
| CD | Democratic Republic of the Congo | [1][2] | |
| CI | Cote d'Ivoire | [1][2] | |
| DJ | Djibouti | [1][2] | Medical corrected from 15 to 19 — confirmed via Wikipedia audit |
| EG | Egypt | [1][2] | |
| GQ | Equatorial Guinea | [1][2] | |
| ER | Eritrea | [1][2] | |
| SZ | Eswatini | [1][2] | |
| ET | Ethiopia | [1][2][5] | Fire corrected from 939 to 902 — verified via Ethiopian Federal Police public notice |
| GA | Gabon | [1][2][5] | Police corrected from 1730 to 177 — verified via Gabonese government directory |
| GM | Gambia | [1][2] | |
| GH | Ghana | [1][2] | |
| GN | Guinea | [1][2] | Medical corrected from 115 to 18 — confirmed via Wikipedia audit |
| GW | Guinea-Bissau | [1][2] | |
| KE | Kenya | [1][2] | |
| LS | Lesotho | [1][2] | |
| LR | Liberia | [1][2] | |
| LY | Libya | [1][2][5] | Fire corrected from 193 to 1517, medical from 190 to 1516 — cross-referenced with [3] |
| MG | Madagascar | [1][2] | |
| MW | Malawi | [1][2] | |
| ML | Mali | [1][2] | |
| MR | Mauritania | [1][2] | |
| MU | Mauritius | [1][2] | |
| MA | Morocco | [1][2] | |
| MZ | Mozambique | [1][2] | |
| NA | Namibia | [1][2][5] | Fire corrected from 2032209, medical from 211111 — city-specific numbers replaced with national numbers per Namibian government |
| NE | Niger | [1][2] | |
| NG | Nigeria | [1][2] | |
| RW | Rwanda | [1][2] | |
| ST | Sao Tome and Principe | [1][2] | |
| SN | Senegal | [1][2] | |
| SC | Seychelles | [1][2] | |
| SL | Sierra Leone | [1][2] | |
| SO | Somalia | [1][2] | |
| ZA | South Africa | [1][2] | |
| SS | South Sudan | [1][2] | |
| SD | Sudan | [1][2] | |
| TZ | Tanzania | [1][2] | |
| TG | Togo | [1][2] | |
| TN | Tunisia | [1][2] | |
| UG | Uganda | [1][2] | |
| ZM | Zambia | [1][2] | |
| ZW | Zimbabwe | [1][2] | |

### Americas

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| AG | Antigua and Barbuda | [1][2] | |
| AR | Argentina | [1][2] | |
| BS | Bahamas | [1][2] | Notes added: 911 also works |
| BB | Barbados | [1][2] | |
| BZ | Belize | [1][2] | |
| BO | Bolivia | [1][2] | |
| BR | Brazil | [1][2] | |
| CA | Canada | [1][2] | |
| CL | Chile | [1][2] | |
| CO | Colombia | [1][2] | |
| CR | Costa Rica | [1][2] | |
| CU | Cuba | [1][2] | |
| DM | Dominica | [1][2] | |
| DO | Dominican Republic | [1][2] | |
| EC | Ecuador | [1][2] | |
| SV | El Salvador | [1][2] | |
| GD | Grenada | [1][2] | |
| GT | Guatemala | [1][2][5] | Fire corrected from 122 to 123, medical from 128 to 120 — verified via Guatemalan CONRED |
| GY | Guyana | [1][2] | |
| HT | Haiti | [1][2] | |
| HN | Honduras | [1][2] | |
| JM | Jamaica | [1][2] | |
| MX | Mexico | [1][2] | |
| NI | Nicaragua | [1][2] | |
| PA | Panama | [1][2] | |
| PY | Paraguay | [1][2] | |
| PE | Peru | [1][2] | |
| KN | Saint Kitts and Nevis | [1][2] | |
| LC | Saint Lucia | [1][2] | |
| VC | Saint Vincent and the Grenadines | [1][2] | |
| SR | Suriname | [1][2] | |
| TT | Trinidad and Tobago | [5] | Medical corrected from 990 (fire) to 811 (ambulance) — November 2026. Confirmed on the TTPS contact page (https://ttps.gov.tt/contact/) and Canada travel advice |
| US | United States | [1][2] | |
| UY | Uruguay | [1][2] | |
| VE | Venezuela | [1][2] | |

### Asia

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| AF | Afghanistan | [1][2] | |
| AM | Armenia | [1][2] | |
| AZ | Azerbaijan | [1][2] | |
| BH | Bahrain | [1][2] | |
| BD | Bangladesh | [1][2] | |
| BT | Bhutan | [1][2] | |
| BN | Brunei | [1][2] | |
| KH | Cambodia | [1][2] | |
| CN | China | [1][2] | |
| GE | Georgia | [1][2] | |
| IN | India | [1][2] | |
| ID | Indonesia | [1][2] | |
| IR | Iran | [1][2] | |
| IQ | Iraq | [1][2] | |
| IL | Israel | [1][2] | |
| JP | Japan | [1][2] | |
| JO | Jordan | [1][2] | |
| KZ | Kazakhstan | [1][2] | |
| KW | Kuwait | [1][2] | |
| KG | Kyrgyzstan | [1][2] | |
| LA | Laos | [1][2] | |
| LB | Lebanon | [1][2] | |
| MY | Malaysia | [1][2] | |
| MV | Maldives | [1][2] | Added note: 911 also works as unified emergency number — confirmed via Wikipedia audit |
| MN | Mongolia | [1][2] | |
| MM | Myanmar | [1][2] | |
| NP | Nepal | [1][2] | |
| KP | North Korea | [1][2] | |
| OM | Oman | [1][2][5] | Corrected from 9999 to 999 — typo in original data source |
| PK | Pakistan | [1][2] | |
| PH | Philippines | [1][2] | |
| QA | Qatar | [1][2] | |
| SA | Saudi Arabia | [1][2] | |
| SG | Singapore | [1][2] | |
| KR | South Korea | [1][2] | |
| LK | Sri Lanka | [1][2] | |
| SY | Syria | [1][2] | |
| TJ | Tajikistan | [1][2] | |
| TH | Thailand | [1][2] | Police set to 1155 (tourist police) as primary for travelers; general emergency police: 191 |
| TL | Timor-Leste | [1][2] | |
| TR | Turkey | [1][2] | |
| TM | Turkmenistan | [1][2][3] | Updated from legacy 01/02/03 to mobile-compatible 101/102/103 per ITU bulletin |
| AE | United Arab Emirates | [1][2] | |
| UZ | Uzbekistan | [1][2] | |
| VN | Vietnam | [1][2] | |
| YE | Yemen | [1][2] | |

### Europe

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| AL | Albania | [1][2] | |
| AD | Andorra | [1][2] | |
| AT | Austria | [1][2] | |
| BY | Belarus | [1][2] | |
| BE | Belgium | [1][2] | |
| BA | Bosnia and Herzegovina | [1][2] | |
| BG | Bulgaria | [1][2] | |
| HR | Croatia | [1][2] | |
| CY | Cyprus | [1][2] | |
| CZ | Czech Republic | [1][2] | |
| DK | Denmark | [1][2] | |
| EE | Estonia | [1][2] | |
| FI | Finland | [1][2] | |
| FR | France | [1][2] | |
| DE | Germany | [1][2] | |
| GR | Greece | [1][2] | |
| HU | Hungary | [1][2] | |
| IS | Iceland | [1][2] | |
| IE | Ireland | [1][2] | |
| IT | Italy | [1][2] | |
| LV | Latvia | [1][2] | |
| LI | Liechtenstein | [1][2] | |
| LT | Lithuania | [1][2] | |
| LU | Luxembourg | [1][2] | |
| MT | Malta | [1][2] | |
| MD | Moldova | [1][2][5] | Updated from legacy 901/902/903 to unified 112 — confirmed via Moldovan government |
| MC | Monaco | [1][2] | |
| ME | Montenegro | [1][2] | |
| NL | Netherlands | [1][2] | |
| MK | North Macedonia | [1][2] | |
| NO | Norway | [1][2] | |
| PL | Poland | [1][2] | |
| PT | Portugal | [1][2] | |
| RO | Romania | [1][2] | |
| RU | Russia | [1][2] | |
| SM | San Marino | [1][2] | |
| RS | Serbia | [1][2] | |
| SK | Slovakia | [1][2] | |
| SI | Slovenia | [1][2] | |
| ES | Spain | [1][2] | |
| SE | Sweden | [1][2] | |
| CH | Switzerland | [1][2] | |
| UA | Ukraine | [1][2] | |
| GB | United Kingdom | [1][2] | |

### Oceania

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| AU | Australia | [1][2] | |
| FJ | Fiji | [1][2] | |
| KI | Kiribati | [1][2] | |
| MH | Marshall Islands | [1][2] | |
| FM | Micronesia | [1][2] | |
| NR | Nauru | [1][2] | |
| NZ | New Zealand | [1][2] | |
| PW | Palau | [1][2] | |
| PG | Papua New Guinea | [1][2] | |
| WS | Samoa | [1][2] | |
| SB | Solomon Islands | [1][2] | |
| TO | Tonga | [1][2] | |
| TV | Tuvalu | [1][2] | |
| VU | Vanuatu | [1][2] | |

### Territories & Other

| ISO | Country | Sources | Notes |
|-----|---------|---------|-------|
| HK | Hong Kong | [1][2] | |
| MO | Macau | [1][2] | |
| TW | Taiwan | [1][2] | |
| PR | Puerto Rico | [1][2] | |
| PS | Palestine | [1][2] | |
| XK | Kosovo | [1][2] | |
| NC | New Caledonia | [2][5] | Added February 2026; uses French emergency numbers |
| GL | Greenland | [5] | Added November 2026. Police/general 112: Greenland Police (https://politi.dk/en/greenland-police) and Canada travel advice. Fire 113: Visit Greenland and Visit Nuuk |
| FK | Falkland Islands | [4][5] | Added November 2026; 999 for all services. Falkland Islands Government (https://falklands.gov.fk) and UK FCDO travel advice |

## Contributing

When adding or correcting emergency numbers, please:

1. **Cite your source** — add a row to the relevant regional table above with the source(s) used.
2. **Prefer official sources** — government websites, ITU publications, or embassy pages are preferred over aggregator sites.
3. **Note what changed** — if correcting an existing number, briefly describe the correction in the Notes column (e.g. "Police updated from X to Y").
4. **Verify across sources** — cross-reference at least two independent sources before submitting a change.
5. **Update the audit date** — if you perform a broad review, update the date in the [Methodology](#methodology) section.
