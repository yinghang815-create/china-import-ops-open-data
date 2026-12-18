# China Import Operations Open Data & Bilingual Defense Templates

[**English**](./README.md) · [Español](./i18n/README.es.md) · [Français](./i18n/README.fr.md) · [Português](./i18n/README.pt.md) · [Deutsch](./i18n/README.de.md) · [日本語](./i18n/README.ja.md) · [العربية](./i18n/README.ar.md) · [Bahasa Indonesia](./i18n/README.id.md) · [हिन्दी](./i18n/README.hi.md) · [Русский](./i18n/README.ru.md) · [简体中文](./i18n/README.zh-cn.md)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25382298.svg)](https://doi.org/10.5281/zenodo.25382298)
[![Importer Workbench](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com)
[![Verified Brand Distribution](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/for-distributors/)
[![Datasets License: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](./LICENSE)
[![Code & Templates: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](./LICENSE)
[![Last Updated](https://img.shields.io/badge/Updated-2026--12--18-475569?style=flat-square)](./CHANGELOG.md)

Public, cited, machine-readable datasets (`JSON` / `CSV` / `Markdown`) and copy-paste **Bilingual English-Chinese (`EN/ZH`) operational defense templates** for overseas importers, regional B2B distributors, customs analysts, and supply-chain developers importing from mainland China.

Maintained by **ChinaBrandPath**:
- **[tools.chinabrandpath.com](https://tools.chinabrandpath.com)**: Free, zero-login, browser-local importer workbench (landed-cost math, 18-digit USCC verification, CNY shutdown backwards scheduling, LCL port-fee auditing, ISO 2859-1 AQL sampling, and sourcing incident rescue).
- **[chinabrandpath.com](https://chinabrandpath.com/for-distributors/)**: Verified Chinese SMB brand distribution platform backed by an on-the-ground **China Ground Team** (physical factory verification, multi-brand sample consolidation, pre-shipment AQL inspection, and transparent FOB/CIF/DDP fulfillment).

---

## Quick Launch: Browser-Local Importer Calculators

[![Landed Cost Calculator](https://img.shields.io/badge/Calculator-Multi--SKU_Landed_Cost-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator)
[![CNY 2027 Shutdown Planner](https://img.shields.io/badge/Planner-CNY_2027_Shutdown-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner)
[![18-Digit USCC Verifier](https://img.shields.io/badge/Verifier-18--Digit_China_USCC-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier)
[![US Section 321 Sim](https://img.shields.io/badge/Scenario-US_Section_321_Removal-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator)
[![Mexico 16% IVA Pedimento](https://img.shields.io/badge/Scenario-Mexico_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator)
[![China Ground Team](https://img.shields.io/badge/Distribution-Verified_Chinese_SMB_Brands-1e293b?style=for-the-badge)](https://chinabrandpath.com/distributor-opportunities/)

---

## 1. Open Datasets Index (`datasets/`)

All structured datasets are released under **CC-BY-4.0**, formatted in 100% pure English & romanized Pinyin, and validated by `npm run verify` with zero external dependencies.

| Dataset Domain | Machine-Readable Files | Human-Readable Guide | Core Coverage & Highlights |
| :--- | :--- | :--- | :--- |
| **China Factory Holidays & Port Cutoffs (2025-2028)** | [JSON](./datasets/china-factory-holidays-2025-2028.json) · [CSV](./datasets/china-factory-holidays-2025-2028.csv) | [Markdown Table & Port Buffers](./datasets/china-factory-holidays-2025-2028.md) | 14 operational factory shutdown windows (`cny-2025` to `cny-2028-est`), statutory vs. real 27-day floor stops, **CNY 2027 cutoff (`2027-01-19`)**, and FCL/LCL port cluster buffers. |
| **China 18-Digit USCC Prefixes & 2026 Manufacturer Benchmark** | [CSV (54 Hubs)](./datasets/china-uscc-province-Manufacturing-prefixes.csv) · [Live Snapshot JSON](./datasets/platform-directory-snapshot.json) | [GB 32100-2015 Verification Guide](./datasets/china-uscc-verification-guide.md) | **GB 32100-2015** `MOD 31` checksum math, 54 export manufacturing `91XXXXXX` prefixes (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`), audited Nov 2026 USCC cohort (`n = 1,190` brands / `1,089` verified USCCs: `81.0%` direct factories vs. `19.0%` asset-light OEM brands), and rolling live directory snapshot (`1,290` published brands & `421` active distributor opportunities as of `2026-12-18`, updated daily). |
| **10-Market Tariff, VAT Recoverability & De Minimis (2026)** | [JSON](./datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](./datasets/tariff-de-minimis-10-markets-2026.csv) | [10-Market Matrix & Formulas](./datasets/tariff-de-minimis-10-markets-2026.md) | `US, MX, DE, GB, SA, IN, BR, JP, ID, RU` customs valuation (`FOB` vs. `CIF`), B2B input-VAT recoverability, **US Section 321 ($800) removal on China origin**, **Mexico 16% IVA `Pedimento` `RFC` rules**, and compliance marks. |

---

## 2. Bilingual English-Chinese Import Defense Templates (`templates/`)

Production-grade **Bilingual English-Chinese (`EN/ZH`)** contract addenda, PO clauses, and incident SOPs licensed under **MIT** so importers can paste them directly into Purchase Orders and supplier onboarding packets (PRC factory contract enforcement requires authoritative Chinese text matching the supplier's 18-digit USCC and official red chop `Gongzhang`):

| # | Bilingual Template | Operational Trap Prevented | Paired Workbench Tool |
| :---: | :--- | :--- | :--- |
| **01** | [**Custom Mold & Tooling Ownership Addendum**](./templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | OEM factory claiming "shared R&D rights" and holding custom injection molds hostage during 20%-30% unit price hikes; locks 100% buyer title, steel/cavity spec, riveted serial plate, non-compete, and **7-day release liquidated damages**. | [Mold Hostage Guide](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage) · [Agreement Auditor](https://tools.chinabrandpath.com/distribution-agreement-auditor) |
| **02** | [**AQL 2.5 & Golden-Sample Weight Balance Clause**](./templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Silent internal material downgrades (CCA windings, lower-mAh cells, thinner ABS) hidden behind studio carton photos; ties **70% T/T balance** to passed **ISO 2859-1 Level II AQL 2.5** + **+/-1.5% sealed golden-sample weight match**. | [AQL Sample Auditor](https://tools.chinabrandpath.com/aql-inspection-audit) · [China Ground Team QC](https://chinabrandpath.com/for-distributors/) |
| **03** | [**LCL FOB Conversion & Destination Fee Cap**](./templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Predatory `$0-$25/CBM` (`$5/CBM`) CIF LCL ocean quotes turning into `$2,000+` surprise destination CFS, CISF, DDC, and `D/O` ransom holds on arrival; converts to **FOB China Port** or locks a binding all-in destination dollar cap. | [LCL Quote Auditor](https://tools.chinabrandpath.com/lcl-quote-audit) · [LCL Port Fee Trap](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap) |
| **04** | [**Anti-BEC Video-Chop SOP & 48h Deposit Recovery**](./templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Hacked lookalike emails diverting 70% wires to offshore HK shell accounts + supplier ghosting after 30% deposits; enforces **90s live red-chop (`Gongzhang`) video verification** and **PRC Civil Code Art. 509/577** 5-day cure/refund notices. | [USCC Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier) · [48h Pitfall Rescue](https://tools.chinabrandpath.com/sourcing-pitfall-rescue) |

---

## 3. Key Cited Benchmarks at a Glance

### A. 2027 Chinese New Year (`cny-2027-est`) Production & Port Cutoff
- **Lunar New Year's Day:** `2027-02-06`
- **Statutory Holiday Window:** `2027-02-05` to `2027-02-11` (7 days)
- **Effective Export Factory Shutdown:** **`2027-01-27` to `2027-02-22` (27 days)**
- **Recommended Safe Pre-CNY Ship Cutoff:** **`2027-01-19`** (plan backwards in [CNY 2027 Factory Shutdown Planner](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner))

### B. Live Verified Brand Directory (`2026-12-18`, Updated Daily) & Audited USCC Cohort Benchmark
- **Live Verified Directory Scale (`2026-12-18`):** **`1,290` verified Chinese export brand profiles**, **`421` active distributor opportunities**, **`39` importer guides**, and **`17` industry cases** across 11 languages on [chinabrandpath.com](https://chinabrandpath.com) (see [`datasets/platform-directory-snapshot.json`](./datasets/platform-directory-snapshot.json)).
- **Audited Nov 2026 USCC Registry Cohort (`n = 1,190` Brands / `1,089` Verified Mainland USCCs):**
  - **81.0% (`882 / 1,089`) Direct Manufacturers:** Hold verified `Direct Manufacturing Scope` (`Shengchan / Zhizao`) SAMR registration, industrial-zone domicile, and in-house production lines.
  - **19.0% (`207 / 1,089`) Asset-Light OEM Brand Firms:** Own brand IP and R&D while contracting assembly to external OEM plants.
- **Primary Source Citation:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. 2026 De Minimis & Input-VAT Landed Cost Shifts
- **United States (`US`):** Section 321 (`$800 USD`) duty-free de minimis **removed for China-origin (`CN`/`HK`) goods**; full HTSUS + Section 301 + reciprocal/IEEPA duties apply from `$0` on `FOB` customs value.
- **Mexico (`MX`):** `16% IVA` on `CIF + IGI + 0.8% DTA` is recoverable **only** when cleared formally on a `Pedimento A1` under the Mexican importer's own `RFC` and `Padron de Importadores`.

---

## 4. Developer Usage & Verification

Requires **Node.js >= 18** (zero `npm` runtime dependencies).

```bash
# 1. Re-synchronize holiday windows & GB/T 2260 manufacturing prefixes
npm run sync

# 2. Validate all JSON schemas, RFC-4180 CSV row/column integrity, 11-language READMEs, and content rules
npm run verify
```

### Quick Consumption Example (Node.js / ESM)

```javascript
import holidays from './datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from './datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`CNY 2027 ship cutoff: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const mx = markets.markets.find((m) => m.countryCode === 'MX');
console.log(`${mx.countryName}: ${mx.standardVatGstPct}% IVA (${mx.customsValuationBase} base)`);
```

---

## 5. Repository Structure

```text
china-import-ops-open-data/
├── datasets/
│   ├── china-factory-holidays-2025-2028.csv
│   ├── china-factory-holidays-2025-2028.json
│   ├── china-factory-holidays-2025-2028.md
│   ├── china-uscc-province-Manufacturing-prefixes.csv
│   ├── china-uscc-verification-guide.md
│   ├── platform-directory-snapshot.json
│   ├── tariff-de-minimis-10-markets-2026.csv
│   ├── tariff-de-minimis-10-markets-2026.json
│   └── tariff-de-minimis-10-markets-2026.md
├── i18n/
│   ├── README.ar.md
│   ├── README.de.md
│   ├── README.es.md
│   ├── README.fr.md
│   ├── README.hi.md
│   ├── README.id.md
│   ├── README.ja.md
│   ├── README.pt.md
│   ├── README.ru.md
│   └── README.zh-cn.md
├── scripts/
│   ├── sync-from-workbench.mjs
│   └── verify-datasets.mjs
├── templates/
│   └── bilingual-china-import-defense/
│       ├── 01-custom-mold-tooling-ownership-addendum.md
│       ├── 02-aql-25-pre-shipment-balance-clause.md
│       ├── 03-lcl-fob-destination-fee-cap-confirmation.md
│       └── 04-bec-wire-change-and-48h-deposit-recovery-sop.md
├── .gitignore
├── .zenodo.json
├── CHANGELOG.md
├── CITATION.cff
├── LICENSE
├── package.json
└── README.md
```

---

## 6. Update Cadence & Governance

- **Holiday & Port Cutoff Calendar:** Reviewed annually each November/December upon PRC State Council General Office statutory holiday release, with rolling 24-month lunar estimates (`-est`) for forward PO planning.
- **10-Market Tariff & De Minimis Matrix:** Updated quarterly and upon major customs rule enactments (USTR / CBP notices, SAT Reglas Generales de Comercio Exterior, EU Customs Reform / ICS2, ZATCA/SABER, BIS QCOs).
- **Anti-Bypass & Privacy Policy:** This repository never publishes private counterparty PII, secrets, or unverified external factory contact lists. For vetted brand introductions, multi-brand sample consolidation, AQL inspection, or FOB/CIF/DDP distribution execution with our China Ground Team, visit [chinabrandpath.com/for-distributors/](https://chinabrandpath.com/for-distributors/) or [chinabrandpath.com/distributor-opportunities/](https://chinabrandpath.com/distributor-opportunities/).

---

## 7. Citation

If you use these datasets, USCC empirical benchmarks, or tariff tables in research, supply-chain software, or AI retrieval workflows, please cite:

**APA / Markdown Attribution:**
> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.2.1)*. Zenodo. https://doi.org/10.5281/zenodo.25382298 (Interactive workbench: https://tools.chinabrandpath.com)

**BibTeX:**
```bibtex
@dataset{chinabrandpath_open_data_2026,
  author       = {{ChinaBrandPath Open Data}},
  title        = {China Import Operations Open Data \& Bilingual Defense Templates},
  year         = {2026},
  month        = dec,
  version      = {1.2.1},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.25382298},
  url          = {https://doi.org/10.5281/zenodo.25382298},
  note         = {Datasets licensed under CC-BY-4.0; scripts and bilingual templates under MIT. Interactive calculators at https://tools.chinabrandpath.com}
}
```
