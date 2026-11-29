# 2026 Tariff, Import VAT Recoverability & De Minimis Reference (10 Core Markets)

> **Dataset ID:** `tariff-de-minimis-10-markets-2026` · **Last Updated:** `2026-11-29` · **License:** CC-BY-4.0  
> **Machine-Readable Formats:** [JSON](./tariff-de-minimis-10-markets-2026.json) · [CSV](./tariff-de-minimis-10-markets-2026.csv)  
> **Interactive Browser-Local Calculators:** [Multi-SKU Landed Cost Calculator](https://tools.chinabrandpath.com/landed-cost-calculator) · [US Section 321 De Minimis Impact Calculator](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator) · [Mexico 16% IVA & Pedimento Calculator](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator) · [DDP vs. FOB Input-VAT Converter](https://tools.chinabrandpath.com/ddp-incoterms-converter)

This reference aligns directly with the customs valuation and tax-recoverability math in the ChinaBrandPath Importer Workbench across the 10 primary destination markets importing from mainland China: **`US, MX, DE, GB, SA, IN, BR, JP, ID, RU`**.

---

## Critical 2026 Structural Shifts for China Importers

1. **United States (`US`) — Section 321 ($800) De Minimis Removal on China Origin:**  
   China-origin (`CN` and `HK`) merchandise is **ineligible** for duty-free Section 321 ($800) entry. Every commercial parcel and ocean/air shipment originating in China faces full 10-digit HTSUS MFN + Section 301 + applicable IEEPA/reciprocal duties from `$0`, plus Merchandise Processing Fee (`MPF` 0.3464% on formal entries) and Customs Bond requirements. Model exact multi-SKU impact in the [US Section 321 De Minimis Calculator](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator).
2. **Mexico (`MX`) — 16% IVA, Anti-Splitting Courier Rules & Formal `Pedimento A1` (`RFC`) Enforcement:**  
   Mexico closed duty-free courier loopholes on non-T-MEC/China e-commerce parcels (applying a 19% flat courier tariff + `RFC`/`CURP` tracking) and raised MFN `IGI` tariffs (15%-35%+) across 544+ tariff lines. More importantly, **registered Mexican B2B importers can only credit the 16% import `IVA` (and issue compliant `CFDI` resale invoices) when clearing formally on their own `Pedimento A1` under an active `RFC` and `Padron de Importadores`**. Buying grey-channel "all-in DDP" forfeits the entire 16% IVA credit. Compare both options in the [Mexico 16% IVA & Pedimento Calculator](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator).
3. **The Global "Third-Party DDP Input-VAT Trap" (`DE, GB, SA, IN, BR, JP, ID, RU, MX`):**  
   In 9 of the 10 markets (all except `US`, which has 0% federal import VAT), import VAT/GST/IVA (`10%` to `20%`) is **not an economic cost** for a tax-registered B2B distributor **provided the buyer clears customs under its own tax ID** (`EORI`/`USt-IdNr`, `GB EORI` PVA, `RFC`, `GSTIN`/`IEC`, Saudi `CR`/ZATCA, Japan `Importer of Record (ACP/IOR)`, Indonesian `NIB`/`PKP`, Russian `OSNO DT`). Under supplier-arranged third-party DDP, that 10%-20% tax becomes an unrecoverable sunk cost—or worse, exposes cargo to grey-clearance seizure.

---

## 10-Market Customs Valuation, VAT & De Minimis Matrix (2026)

| Market | Valuation Base | Import VAT / GST / IVA | B2B Input Tax Recoverable? | 2026 De Minimis & Formal Entry Rule (China Origin) | Mandatory Compliance Marks | Direct Calculator Link |
| :---: | :---: | :---: | :---: | :--- | :--- | :--- |
| **`US`**<br>United States | **FOB** | **0%** Federal VAT<br>*(State sales tax at retail)* | N/A *(Resale cert exempts B2B)* | **$0 for CN/HK origin** — **$800 Section 321 removed** on China origin. Dutiable/Formal entry (Type 01/11 >$2,500) + HTSUS + Sec. 301 + Bond + ISF 10+2. | `FCC`, `UL / ETL`, `CPSC / CPSIA`, `FDA`, permanent `Made in China` (19 USC 1304) | [US Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=US)<br>[Section 321 Sim](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator) |
| **`MX`**<br>Mexico | **CIF** | **16%** `IVA`<br>*(+ 0.8% DTA)* | **Yes** *(Requires buyer `RFC` + `Pedimento A1`)* | **$0 B2B** (19% flat courier tax on parcels). Commercial cargo requires `RFC`, `Padron de Importadores`, `Agente Aduanal`, and formal `Pedimento A1`. | `NOM-050-SCFI` (Spanish label), `NOM-024`, `NOM-001/003/019` (NYCE/ANCE), `COFEPRIS` | [MX Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=MX)<br>[MX IVA Pedimento](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator) |
| **`DE`**<br>Germany (EU) | **CIF** | **19%** `EUSt`<br>*(7% reduced)* | **Yes** *(Vorsteuer via ATLAS in buyer `EORI`)* | **EUR 0 VAT de minimis**; EUR 150 duty threshold (B2C only, phasing out). Requires EU `EORI` + ICS2 Release 3 pre-loading ENS + ATLAS entry. | `CE` (LVD/EMC/RED), **`EU GPSR` Responsible Person**, `LUCID` / `WEEE` / `BattG`, `REACH/RoHS` | [DE Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=DE)<br>[DDP vs FOB](https://tools.chinabrandpath.com/ddp-incoterms-converter) |
| **`GB`**<br>United Kingdom | **CIF** | **20%** Import VAT | **Yes** *(Zero cash outlay via `PVA` on CDS)* | **GBP 0 VAT de minimis**; **GBP 135 UKGT duty** relief (intrinsic value). Commercial shipments >GBP 135 require HMRC CDS entry under buyer `GB EORI`. | `UKCA` / recognized `CE`, mandatory UK Importer address, `UK RoHS/REACH`, `pEPR` | [GB Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=GB)<br>[DDP vs FOB](https://tools.chinabrandpath.com/ddp-incoterms-converter) |
| **`SA`**<br>Saudi Arabia | **CIF** | **15%** ZATCA VAT | **Yes** *(Via `FASAH` under buyer `CR` + VAT ID)* | **0 SAR commercial & VAT de minimis**. Requires Saudi `CR`, `FASAH` broker auth, permanent engraved/printed `Made in China`, and `SABER` SCoC. | `SABER / SASO` (`PCoC` + `SCoC`), `G-Mark`, `SFDA`, `CST/CITC`, Arabic label | [SA Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=SA)<br>[Compliance Check](https://tools.chinabrandpath.com/compliance-labeling-checker) |
| **`IN`**<br>India | **CIF** | **18%** `IGST` std.<br>*(5/12/18/28% slabs)* | **Yes** *(`IGST` ITC via `ICEGATE` `IEC`+`GSTIN`; BCD+10% SWS sunk)* | **INR 0 commercial de minimis**. Requires `IEC`, `GSTIN`, port `AD Code`, and ICEGATE Bill of Entry. Actual Chinese factory must hold `BIS` license on QCO SKUs. | `BIS` (`ISI` Scheme-I & `CRS` Scheme-II QCOs), `WPC ETA`, `CPCB EPR`, `Legal Metrology` MRP | [IN Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=IN)<br>[Compliance Check](https://tools.chinabrandpath.com/compliance-labeling-checker) |
| **`BR`**<br>Brazil | **CIF** | **18%** `ICMS` base<br>*(grossed-up + IPI/PIS/COFINS)* | **Regime-based** *(`Lucro Real/Presumido` yes; `Simples` no)* | **$0 duty-free** (*Remessa Conforme* 20% duty <=$50 + 17% ICMS B2C only). B2B requires `CNPJ` + `RADAR/Siscomex` habilitation + `DUIMP` entry. | `INMETRO`, `ANATEL`, `ANVISA`, Portuguese `CDC` packaging & `CNPJ` label | [BR Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=BR)<br>[Compliance Check](https://tools.chinabrandpath.com/compliance-labeling-checker) |
| **`JP`**<br>Japan | **CIF** | **10%** `JCT`<br>*(Japanese Consumption Tax)* | **Yes** *(Only if buyer is `Importer of Record (ACP/IOR)` on Import Permit)* | **JPY 10,000** (~$65 USD; excludes leather, footwear, knitwear). Strict 2025-2026 Japan Customs ACP/IOR rules block non-resident seller DDP from passing JCT credit. | `PSE` (Diamond/Circle + JP Notifying Supplier), `TELEC / GITEKI` (MIC Radio Law), `PSC`, `MHLW Food Sanitation` | [JP Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=JP)<br>[DDP vs FOB](https://tools.chinabrandpath.com/ddp-incoterms-converter) |
| **`ID`**<br>Indonesia | **CIF** | **11%** eff. `PPN`<br>*(12% statutory framework)* | **Yes** *(Via formal CEISA `PIB` under `PKP`/`NIB`)* | **$3.00 USD FOB** parcel limit. B2B requires `NIB` (`API-U`), `NPWP`, CEISA `PIB` (+2.5% `PPh 22`), and pre-shipment `PI` quota + `LS` surveyor audit in China. | `SNI`, `SDPPI / DJID`, `BPOM`, `BPJPH Halal`, Bahasa Indonesia label registration | [ID Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=ID)<br>[Compliance Check](https://tools.chinabrandpath.com/compliance-labeling-checker) |
| **`RU`**<br>Russia (EAEU) | **CIF** | **20%** `NDS`<br>*(10% reduced)* | **Yes** *(White FTS `DT` under `OSNO`; zero in grey "kargo")* | **EUR 0 commercial B2B** (EUR 200 / 31 kg personal B2C only). Requires formal white FTS `DT` declaration, bank `UNK` (>=3M RUB), and pre-import `Chestny ZNAK` codes. | `EAC` (`TR EAEU` CoC/DoC via EAEU Applicant), `Chestny ZNAK` DataMatrix, `FSB Notification` | [RU Landed Cost](https://tools.chinabrandpath.com/landed-cost-calculator?country=RU)<br>[Overland Planner](https://tools.chinabrandpath.com/china-overland-corridor-planner) |

---

## Underlying Landed-Cost Formula Reference

Consistent with the open math engine in [Multi-SKU Landed Cost Calculator](https://tools.chinabrandpath.com/landed-cost-calculator):

- **FOB Customs Valuation Markets (`US`):**
  $$\text{Customs Base} = \text{FOB Goods Value} + \text{EXW Origin Pickup (if EXW)}$$
- **CIF Customs Valuation Markets (`MX, DE, GB, SA, IN, BR, JP, ID, RU`):**
  $$\text{Customs Base} = \text{FOB Goods Value} + \text{Allocated International Freight \& Insurance} + \text{EXW Origin Pickup}$$
- **Duty & Import VAT / GST / IVA:**
  $$\text{Duty} = \text{Customs Base} \times r_{\text{duty}}, \qquad \text{VAT/GST} = (\text{Customs Base} + \text{Duty}) \times r_{\text{vat}}$$
  *(Note: India applies a 10% Social Welfare Surcharge on BCD prior to IGST; Mexico adds 0.8% DTA prior to IVA; Brazil grosses up state ICMS "por dentro".)*
- **Net Economic Cost vs. Border Cash Outlay:**
  - **Cash at Landing** = $\text{Goods} + \text{Bank FX} + \text{Freight/Ins} + \text{Port/CHA} + \text{Duty} + \text{VAT/GST}$
  - **Net Economic Cost (VAT-Recoverable B2B Buyer)** = $\text{Cash at Landing} - \text{VAT/GST}$

Need pre-shipment HS classification confirmation, compliant carton/product label verification, or multi-brand FOB/CIF/DDP fulfillment from verified Chinese SMB brands? Contact our China Ground Team via [ChinaBrandPath for Distributors](https://chinabrandpath.com/for-distributors/) or explore [Distributor Opportunities](https://chinabrandpath.com/distributor-opportunities/).
