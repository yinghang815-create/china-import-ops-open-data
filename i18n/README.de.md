# Open Data für China-Importe & Zweisprachige Vertragsschutz-Vorlagen

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [**Deutsch**](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Importeur-Workbench](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=de)
[![Geprüfter Markenvertrieb](https://img.shields.io/badge/Markenvertrieb-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/de/for-distributors/)
[![Datenlizenz: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Code & Vorlagen: MIT](https://img.shields.io/badge/Code_%26_Vorlagen-MIT-10b981?style=flat-square)](../LICENSE)
[![Zuletzt Aktualisiert](https://img.shields.io/badge/Aktualisiert-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Öffentliche, quellenbasierte und maschinenlesbare Datensätze (`JSON` / `CSV` / `Markdown`) sowie direkt einsetzbare **zweisprachige Vertragsschutz-Vorlagen auf Englisch und Chinesisch (`EN/ZH`)** für B2B-Importeure, europäische und internationale Großhändler, Zollanalysten und Supply-Chain-Entwickler im Chinageschäft.

Bereitgestellt und gepflegt von **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=de](https://tools.chinabrandpath.com/?lang=de)** — Kostenlose, anmeldefreie und zu 100 % lokal im Browser laufende Importeur-Workbench (Multi-SKU-**Einstandspreis**-Kalkulation, Prüfung des 18-stelligen chinesischen USCC-Codes, Rückwärtsplanung für das Chinesische Neujahr / CNY, LCL-Hafengebühren-Audit, ISO-2859-1-AQL-Stichprobenplanung und Lieferanten-Konflikthilfe).
- **[chinabrandpath.com/de/for-distributors/](https://chinabrandpath.com/de/for-distributors/)** — Vertriebsplattform für geprüfte chinesische KMU-Marken mit eigenem **China-Team vor Ort** (physische Werksprüfung, Mehrmarken-Musterkonsolidierung, AQL-Vorversandkontrolle und transparente FOB/CIF/DDP-Abwicklung).

---

## Schnellstart: Lokale Browser-Rechner für Importeure (Deutsch)

[![Einstandspreis-Rechner](https://img.shields.io/badge/Rechner-Multi--SKU_Einstandspreis-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=de)
[![CNY 2027 Werksstillstand-Planer](https://img.shields.io/badge/Planer-CNY_2027_Werksstillstand-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=de)
[![18-Stelliger USCC-Prüfer](https://img.shields.io/badge/Pr%C3%BCfer-18--Stelliger_China_USCC-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=de)
[![US Section 321 Simulator](https://img.shields.io/badge/Szenario-Wegfall_US_Section_321-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=de)
[![Mexiko 16% IVA Pedimento](https://img.shields.io/badge/Szenario-Mexiko_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=de)
[![Geprüfte Chinesische Marken](https://img.shields.io/badge/Vertrieb-Gepr%C3%BCfte_Chinesische_KMU--Marken-1e293b?style=for-the-badge)](https://chinabrandpath.com/de/distributor-opportunities/)

---

## 1. Übersicht der Open-Data-Datensätze (`../datasets/`)

Alle strukturierten Datensätze stehen unter der Lizenz **CC-BY-4.0** und werden über `npm run verify` ohne externe Abhängigkeiten geprüft.

| Datensatz-Bereich | Maschinenlesbare Dateien | Fachleitfaden (Markdown) | Abdeckung & Wichtigste Kennzahlen |
| :--- | :--- | :--- | :--- |
| **Chinesische Werksferien & Hafen-Cutoffs (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Tabelle & Hafenpuffer](../datasets/china-factory-holidays-2025-2028.md) | 14 operative Stillstandsfenster (`cny-2025` bis `cny-2028-est`), gesetzliche Feiertage vs. **realer 27-tägiger Produktionsstopp**, **sicherer CNY-2027-Versand-Cutoff (`2027-01-19`)** sowie FCL/LCL-Puffer je Hafencluster. |
| **18-Stellige China-USCC-Präfixe & Hersteller-Benchmark 2026** | [CSV (54 Cluster)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [GB 32100-2015 Prüfleitfaden](../datasets/china-uscc-verification-guide.md) | **GB 32100-2015** `MOD 31`-Prüfziffernlogik, 54 Export-Fertigungspräfixe `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`) und der **Benchmark 2026 über 1.190 chinesische Exportmarken** (`81,0 %` Direktfabriken vs. `19,0 %` Asset-Light-OEM-Marken). |
| **Zölle, Einfuhrumsatzsteuer-Abzug & De-Minimis in 10 Märkten (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [10-Märkte-Matrix & Formeln](../datasets/tariff-de-minimis-10-markets-2026.md) | Zollwertbasis (`FOB` vs. `CIF`) in `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, Vorsteuerabzug für B2B-Importeure (`19 % EUSt` über `ATLAS` / `EORI`), **Wegfall von US Section 321 ($800)** und **Mexiko `16 % IVA` `Pedimento`-Pflicht**. |

---

## 2. Zweisprachige `EN/ZH` Vertragsschutz-Vorlagen für China-Importe (`../templates/`)

Praxiserprobte Vertragsergänzungen, Bestellklauseln (PO) und Notfall-SOPs auf **Englisch und vereinfachtem Chinesisch** unter **MIT-Lizenz**. Für eine unmittelbare gerichtliche Durchsetzung vor chinesischen Volksgerichten sowie die verbindliche Umsetzung in der Werkhalle ist der chinesische Vertragstext samt **18-stelligem USCC** und **offiziellem rotem Firmenstempel (`Gongzhang`)** zwingend erforderlich:

| # | Zweisprachige Vorlage (`EN/ZH`) | Verhinderte Beschaffungsfalle | Verknüpftes Werkzeug (`?lang=de`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Zusatzvereinbarung zu Werkzeug- & Spritzgussformen-Eigentum**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | OEM-Fabrik behält kundenspezifische Spritzgussformen nach Preiserhöhungen von 20 %–30 % als Druckmittel ein; sichert 100 % Käufereigentum, aufgenietetes Typenschild, Wettbewerbsverbot und **Herausgabe binnen 7 Werktagen samt Vertragsstrafe**. | [Leitfaden Formen-Geiselhaft](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=de) · [Vertrags-Auditor](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=de) |
| **02** | [**70-%-Restzahlungsklausel mit ISO 2859-1 AQL 2.5 & Rückstellmuster-Gewicht**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Stille Materialabstufung in der Serienfertigung (CCA- statt Kupferwicklungen, schwächere Akkuzellen, dünnere ABS-Gehäuse); knüpft die **70 % T/T-Schlusszahlung** zwingend an einen bestandenen **AQL-2.5-Bericht** und **±1,5 % Gewichtstoleranz**. | [AQL-Stichprobenrechner](https://tools.chinabrandpath.com/aql-inspection-audit?lang=de) · [QC durch China-Team vor Ort](https://chinabrandpath.com/de/for-distributors/) |
| **03** | [**LCL-Umstellung auf FOB & Verbindliche Zielhafen-Gebührenobergrenze**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Lockangebote für CIF-LCL-Seefracht von `$0–$25/CBM` (`$5/CBM`), die im Zielhafen (z. B. Hamburg/Bremerhaven) zu über `$2.000` an CFS-, CISF-, DDC- und `D/O`-Freigabegebühren führen; stellt auf **FOB China-Hafen** um oder deckelt alle Zielkosten. | [LCL-Angebotsprüfer](https://tools.chinabrandpath.com/lcl-quote-audit?lang=de) · [LCL-Gebührenfalle](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=de) |
| **04** | [**Anti-BEC Live-Video-Stempel-SOP & 48h-Anzahlungsschutz**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | E-Mail-Manipulation (BEC) mit Umleitung der 70-%-Zahlung auf Offshore-Tarnkonten sowie Kontaktabbruch nach 30 % Anzahlung; verlangt **90-Sekunden-Live-Video mit physischem `Gongzhang`-Stempel** und Mahnung nach **Art. 509/577 Zivilgesetzbuch der VR China**. | [USCC-Lieferantenprüfer](https://tools.chinabrandpath.com/china-supplier-verifier?lang=de) · [48h-Konflikthilfe](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=de) |

---

## 3. Zentrale Referenzwerte 2026–2027 auf einen Blick

### A. Chinesisches Neujahr 2027 (`cny-2027-est`): Produktionsstopp & Verschiffungs-Cutoff
- **Tag des Mondneujahrs:** `2027-02-06`
- **Gesetzliches Feiertagsfenster:** `2027-02-05` bis `2027-02-11` (7 Tage)
- **Effektiver Produktionsstillstand in Exportfabriken:** **`2027-01-27` bis `2027-02-22` (27 Tage)**
- **Empfohlener Sicherer Versand-Cutoff vor CNY:** **`2027-01-19`** (Rückwärtsplanung im [CNY 2027 Werksstillstand-Planer](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=de))

### B. USCC-Register-Benchmark 2026 Chinesischer Exportmarken (`n = 1.190` Marken / `1.089` Geprüfte USCCs)
- **81,0 % (`882 / 1.089`) Direkthersteller:** Verfügen über eingetragenen Fertigungsgeschäftszweck bei der SAMR, Standort im Industriegebiet und eigene Produktionslinien.
- **19,0 % (`207 / 1.089`) Asset-Light-OEM-Markenunternehmen:** Halten Markenrechte und Produktentwicklung, während die Serienmontage an spezialisierte OEM-Werke vergeben wird.
- **Zitierte Primärstudie:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. Zoll-, De-Minimis- & Vorsteuer-Änderungen 2026 (DE/EU, USA, Mexiko)
- **Deutschland / EU (`DE`):** **19 % Einfuhrumsatzsteuer (`EUSt`)** auf `CIF + Zoll` sind nur dann als **Vorsteuer** abziehbar, wenn die `ATLAS`-Zollanmeldung unter der eigenen deutschen `USt-IdNr.` und `EU-EORI` des Käufers erfolgt (Fremd-DDP über Drittspediteure vernichtet den Vorsteuerabzug!). Zudem Pflicht zu `ICS2 Release 3` und verantwortlicher Person gemäß **`EU GPSR 2023/988`**.
- **USA (`US`):** Vollständige **Streichung der `$800`-De-Minimis-Freigrenze (Section 321) für Waren mit Ursprung China/Hongkong (`CN`/`HK`)**; volle HTSUS-, Section-301- und IEEPA-Zölle ab `$0` auf `FOB`-Basis.
- **Mexiko (`MX`):** **`16 % IVA`** sind für B2B-Importeure ausschließlich bei formeller Abfertigung über ein **`Pedimento A1`** unter eigener **`RFC`** und `Padrón de Importadores` als Vorsteuer anrechenbar.

---

## 4. Entwickler-Nutzung & Automatische Prüfung

Erfordert **Node.js ≥ 18** (keine externen `npm`-Laufzeitabhängigkeiten).

```bash
# 1. Werksferien-Fenster und GB/T-2260-Fertigungspräfixe neu synchronisieren
npm run sync

# 2. Alle JSON-Schemata, RFC-4180-CSV-Dateien, 11 Sprach-READMEs und Inhaltsregeln prüfen
npm run verify
```

### Kurzes Anwendungsbeispiel (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`CNY 2027 Versand-Cutoff: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const de = markets.markets.find((m) => m.countryCode === 'DE');
console.log(`${de.countryName}: ${de.standardVatGstPct}% EUSt (${de.customsValuationBase}-Basis)`);
```

---

## 5. Pflegezyklus, Datenschutz & Umsetzung vor Ort in China

- **Aktualisierungsrhythmus:** Der Werksferien- und Hafen-Cutoff-Kalender wird jährlich im November/Dezember nach Veröffentlichung der offiziellen Feiertage des chinesischen Staatsrats aktualisiert (inkl. rollierender 24-Monats-Mondkalender-Schätzungen `-est`). Die 10-Märkte-Zollmatrix wird quartalsweise gepflegt.
- **Datenschutz & Vor-Ort-Abwicklung:** Dieses Repository veröffentlicht niemals personenbezogene Daten oder ungeprüfte Kontaktlisten. Für physische Werksprüfungen, Mehrmarken-Musterkonsolidierung, AQL-Vorversandkontrollen oder den Gebietsvertrieb geprüfter chinesischer KMU-Marken mit unserem **China-Team vor Ort** besuchen Sie [chinabrandpath.com/de/for-distributors/](https://chinabrandpath.com/de/for-distributors/) oder entdecken Sie aktuelle [Händler-Chancen](https://chinabrandpath.com/de/distributor-opportunities/).

---

## 6. Zitierhinweis

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Abrufbar unter https://tools.chinabrandpath.com/?lang=de und https://chinabrandpath.com/de/for-distributors/
