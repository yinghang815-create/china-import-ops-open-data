# Changelog

All notable changes to the **ChinaBrandPath China Import Operations Open Data & Bilingual Defense Templates** repository are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.2.0] - 2026-12-18

### Added

- **Live Verified Directory Snapshot (`datasets/platform-directory-snapshot.json`)**:
  - Added machine-readable live scale snapshot verified against `chinabrandpath.com/sitemap_index.xml` on `2026-12-18`: **1,290 verified Chinese export brands**, **421 active distributor opportunities**, **39 importer guides**, and **17 industry cases** across 11 languages, explicitly distinguished from the audited November 2026 USCC registry cohort (`n = 1,190` brands / `1,089` verified mainland USCCs: `81.0%` direct manufacturers vs. `19.0%` asset-light OEMs).
- **Zenodo DOI & Academic Citation Metadata (`CITATION.cff`, `.zenodo.json`)**:
  - Added standard `CITATION.cff` (`v1.2.0`) and `.zenodo.json` metadata so GitHub releases automatically mint citable Zenodo DOIs and render GitHub's native "Cite this repository" panel.

### Changed

- Updated `README.md`, `datasets/china-uscc-verification-guide.md`, `package.json`, and `scripts/verify-datasets.mjs` to track and validate the new live directory snapshot and academic citation files.

## [1.1.0] - 2026-11-29

### Added

- **Full 11-Language README Suite (`i18n/README.<lang>.md`)**:
  - Added native B2B localized repository documentation across all 10 non-English ChinaBrandPath languages (`es`, `fr`, `pt`, `de`, `ja`, `ar`, `id`, `hi`, `ru`, `zh-cn`) alongside the pure-English root `README.md`, with top language switcher navigation and localized deep links to `tools.chinabrandpath.com/?lang=<code>` and `chinabrandpath.com/<code>/`.

### Changed

- **100% Pure-English Normalization Across Root `README.md` & `datasets/*`**:
  - Replaced raw Chinese/Japanese characters in `datasets/china-factory-holidays-2025-2028.{json,csv,md}`, `datasets/china-uscc-province-Manufacturing-prefixes.csv`, `datasets/china-uscc-verification-guide.md`, `datasets/tariff-de-minimis-10-markets-2026.{json,csv,md}`, and root `README.md` body text with clean English and romanized Pinyin statutory labels (`Spring Festival (Chunjie)`, `National Day Golden Week (Guoqing)`, `Unified Social Credit Code`, `Gongzhang`, `Direct Manufacturing / Production Scope`, `Importer of Record (ACP/IOR)`, `Japanese Consumption Tax (JCT 10%)`).
  - Added explicit English legal admissibility headings in `templates/bilingual-china-import-defense/*.md` explaining why dual English + Simplified Chinese clauses are retained for PRC People's Court and `Gongzhang` contract enforcement.
  - Upgraded `scripts/verify-datasets.mjs` to enforce zero CJK characters across `datasets/*` and root `README.md` body text, plus automated verification of all 10 `i18n/README.<lang>.md` files and multilingual positioning redlines.

## [1.0.0] - 2026-11-29

### Added

- **China Factory Holiday & Port Cutoff Windows (2025-2028)** (`datasets/china-factory-holidays-2025-2028.json`, `.csv`, `.md`):
  - Full statutory off-day/workday adjustment calendar (`2025`-`2028`) plus 14 operational factory shutdown windows (`cny-2025` through `cny-2028-est`), including `cny-2026`, `cny-2027-est` (Lunar New Year Feb 6, 2027; factory stop Jan 27 - Feb 22, 2027; recommended ship cutoff Jan 19, 2027), `national-2026`, `national-2027`, and `cny-2028-est`.
  - China export port cluster cutoff buffer guidance (Pearl River Delta, Yangtze River Delta, Bohai Rim, Fujian, and Yangtze River feeder ports).
- **China 18-Digit USCC Verification Guide & Manufacturing Prefixes** (`datasets/china-uscc-province-Manufacturing-prefixes.csv`, `datasets/china-uscc-verification-guide.md`):
  - Complete **GB 32100-2015** 18-digit Unified Social Credit Code (*Tongyi Shehui Xinyong Daima*) anatomy and **MOD 31** weighted check-digit algorithm with zero-dependency JavaScript reference implementation.
  - 54 major Chinese export manufacturing province and prefecture/county 6-digit administrative codes (`91XXXXXX` enterprise prefixes) synced from `cnAdminCodes.json`, mapped to export industrial clusters and nearest UN/LOCODE sea ports.
  - Summary of the **2026 USCC Manufacturer vs. OEM Brand Benchmark** across **1,190 Chinese export brands** (**1,089 verified USCCs**: **81.0% direct manufacturers** vs. **19.0% asset-light OEM brand firms**).
- **10-Market Tariff, VAT Recoverability & De Minimis Reference (2026)** (`datasets/tariff-de-minimis-10-markets-2026.json`, `.csv`, `.md`):
  - Structured customs valuation (`FOB` vs. `CIF`), import VAT/GST/IVA rates, B2B input tax recoverability rules (highlighting third-party DDP input-VAT forfeiture), 2026 de minimis / formal entry rules (including US Section 321 $800 removal on China-origin goods and Mexico 16% IVA formal `Pedimento` + `RFC` enforcement), mandatory product compliance regimes (`FCC/UL`, `NOM-050`, `CE/GPSR`, `UKCA`, `SABER/SASO`, `BIS`, `INMETRO`, `PSE`, `SNI`, `EAC`), and browser-local calculator deep links across `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`.
- **Bilingual EN/ZH China Import Defense Templates** (`templates/bilingual-china-import-defense/`):
  - `01-custom-mold-tooling-ownership-addendum.md`: Bilingual NRE mold legal title, steel/cavity spec schedule, riveted serial plate, non-compete, and 7-day unconditional release liquidated damages clause.
  - `02-aql-25-pre-shipment-balance-clause.md`: Bilingual Purchase Order clause tying the 70% T/T final balance to a passed ISO 2859-1 Level II AQL 2.5 Pre-Shipment Inspection plus sealed golden-sample master carton gross weight verification.
  - `03-lcl-fob-destination-fee-cap-confirmation.md`: Bilingual FOB port conversion and binding destination CFS/CISF/D.O. fee cap confirmation against predatory `$5/CBM` CIF LCL freight traps.
  - `04-bec-wire-change-and-48h-deposit-recovery-sop.md`: Bilingual live red-chop video verification SOP against Business Email Compromise (BEC) wire switches plus a 48-hour deposit recovery protocol and PRC Civil Code Articles 509/577 demand notice template.
- **Zero-Dependency Sync & Integrity Tooling** (`scripts/sync-from-workbench.mjs`, `scripts/verify-datasets.mjs`):
  - Automated synchronization from `chinabrandpath-tools` reference data (with standalone fallback) and strict schema, CSV row-alignment, redline positioning, and clean-URL verification.
