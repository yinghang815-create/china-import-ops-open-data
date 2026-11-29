# चीन आयात संचालन ओपन डेटा और द्विभाषी अनुबंध सुरक्षा टेम्पलेट्स

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [**हिन्दी**](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![आयातक वर्कबेंच](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=hi)
[![सत्यापित ब्रांड वितरण](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/hi/for-distributors/)
[![डेटासेट लाइसेंस: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![कोड व टेम्पलेट्स: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](../LICENSE)
[![अंतिम अपडेट](https://img.shields.io/badge/Updated-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

मेनलैंड चीन से माल मँगाने वाले विदेशी आयातकों, भारत और वैश्विक बाज़ारों के क्षेत्रीय B2B डिस्ट्रीब्यूटर्स, कस्टम विश्लेषकों तथा सप्लाई-चेन डेवलपर्स के लिए प्रमाणित, मशीन-पठनीय ओपन डेटासेट्स (`JSON` / `CSV` / `Markdown`) और सीधे कॉपी-पेस्ट कर उपयोग किए जाने वाले **द्विभाषी अंग्रेज़ी–चीनी (`EN/ZH`) अनुबंध सुरक्षा टेम्पलेट्स**।

**ChinaBrandPath** द्वारा संचालित एवं संधारित:
- **[tools.chinabrandpath.com/?lang=hi](https://tools.chinabrandpath.com/?lang=hi)** — पूरी तरह मुफ़्त, बिना लॉगिन और 100% ब्राउज़र-लोकल आयातक वर्कबेंच (मल्टी-SKU **असली लैंडेड कॉस्ट** गणना, 18-अंकीय चीनी USCC सत्यापन, चीनी नववर्ष / CNY फ़ैक्टरी बंदी का रिवर्स शेड्यूल, LCL पोर्ट शुल्क ऑडिट, ISO 2859-1 AQL सैंपलिंग योजना और सप्लायर विवाद सहायता)।
- **[chinabrandpath.com/hi/for-distributors/](https://chinabrandpath.com/hi/for-distributors/)** — **चीन में हमारी टीम** द्वारा समर्थित सत्यापित चीनी SMB ब्रांड वितरण प्लेटफ़ॉर्म (फ़ैक्टरी का भौतिक सत्यापन, मल्टी-ब्रांड सैंपल समेकन, शिपमेंट से पहले AQL गुणवत्ता जाँच, और पारदर्शी FOB/CIF/DDP निष्पादन)।

---

## त्वरित लॉन्च: ब्राउज़र-लोकल आयातक कैलकुलेटर (हिन्दी)

[![लैंडेड कॉस्ट कैलकुलेटर](https://img.shields.io/badge/Calculator-Multi--SKU_Landed_Cost-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=hi)
[![CNY 2027 फ़ैक्टरी शटडाउन प्लानर](https://img.shields.io/badge/Planner-CNY_2027_Shutdown-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=hi)
[![18-अंकीय USCC सत्यापनकर्ता](https://img.shields.io/badge/Verifier-18--Digit_China_USCC-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=hi)
[![US Section 321 समाप्ति सिम्युलेटर](https://img.shields.io/badge/Scenario-US_Section_321_Removal-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=hi)
[![मेक्सिको 16% IVA Pedimento कैलकुलेटर](https://img.shields.io/badge/Scenario-Mexico_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=hi)
[![सत्यापित चीनी SMB ब्रांड्स](https://img.shields.io/badge/Distribution-Verified_Chinese_SMB_Brands-1e293b?style=for-the-badge)](https://chinabrandpath.com/hi/distributor-opportunities/)

---

## 1. ओपन डेटासेट्स सूची (`../datasets/`)

सभी संरचित डेटासेट्स **CC-BY-4.0** लाइसेंस के अंतर्गत जारी किए गए हैं और शून्य बाहरी निर्भरता के साथ `npm run verify` द्वारा स्वतः सत्यापित होते हैं।

| डेटासेट क्षेत्र | मशीन-पठनीय फ़ाइलें | विस्तृत गाइड (Markdown) | मुख्य कवरेज और विशेषताएँ |
| :--- | :--- | :--- | :--- |
| **चीन फ़ैक्टरी छुट्टियाँ और पोर्ट कटऑफ़ (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [तालिका और पोर्ट बफ़र गाइड](../datasets/china-factory-holidays-2025-2028.md) | 14 वास्तविक फ़ैक्टरी बंदी विंडो (`cny-2025` से `cny-2028-est`), सरकारी अवकाश बनाम **27-दिन की वास्तविक उत्पादन बंदी**, **CNY 2027 सुरक्षित शिपिंग कटऑफ़ (`2027-01-19`)**, और FCL/LCL पोर्ट क्लस्टर बफ़र। |
| **चीन 18-अंकीय USCC प्रीफ़िक्स और 2026 निर्माता बेंचमार्क** | [CSV (54 हब)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [GB 32100-2015 सत्यापन गाइड](../datasets/china-uscc-verification-guide.md) | **GB 32100-2015** `MOD 31` चेक-डिजिट गणित, 54 प्रमुख विनिर्माण क्लस्टर `91XXXXXX` प्रीफ़िक्स (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`), और **1,190 चीनी निर्यात ब्रांडों पर 2026 का बेंचमार्क अध्ययन** (`81.0%` प्रत्यक्ष फ़ैक्टरी बनाम `19.0%` एसेट-लाइट OEM ब्रांड)। |
| **10 प्रमुख बाज़ारों में टैरिफ़, इनपुट टैक्स क्रेडिट और डी-मिनिमिस नियम (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [10-बाज़ार मैट्रिक्स और सूत्र](../datasets/tariff-de-minimis-10-markets-2026.md) | `US, MX, DE, GB, SA, IN, BR, JP, ID, RU` में कस्टम मूल्यांकन आधार (`FOB` बनाम `CIF`), B2B इनपुट टैक्स क्रेडिट (`ICEGATE` `IEC`+`GSTIN` के माध्यम से `18% IGST` ITC और भारत में `BIS` QCO नियम), **अमेरिकी Section 321 ($800) की समाप्ति**, और **मेक्सिको `16% IVA` `Pedimento` `RFC` नियम**। |

---

## 2. द्विभाषी `EN/ZH` चीन आयात अनुबंध सुरक्षा टेम्पलेट्स (`../templates/`)

**MIT लाइसेंस** के तहत **अंग्रेज़ी और सरलीकृत चीनी** में तैयार अनुबंध परिशिष्ट, परचेज़ ऑर्डर (PO) क्लॉज़ और आपातकालीन SOPs। मेनलैंड चीन के पीपुल्स कोर्ट में त्वरित कानूनी प्रवर्तन और फ़ैक्टरी वर्कशॉप में सीधे पालन के लिए सप्लायर के **18-अंकीय USCC** तथा **आधिकारिक लाल कंपनी मुहर (`Gongzhang`)** से युक्त चीनी कानूनी पाठ अनिवार्य होता है:

| # | द्विभाषी टेम्पलेट (`EN/ZH`) | रोका जाने वाला परिचालन जोखिम | संबद्ध वर्कबेंच टूल (`?lang=hi`) |
| :---: | :--- | :--- | :--- |
| **01** | [**कस्टम मोल्ड एवं टूलिंग स्वामित्व व बिना शर्त रिलीज़ परिशिष्ट**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | 20%–30% मूल्य वृद्धि के दौरान OEM फ़ैक्टरी द्वारा कस्टम इंजेक्शन मोल्ड को बंधक बनाने से रोकता है; 100% खरीदार स्वामित्व, रिवेटेड स्टील सीरियल प्लेट, गैर-प्रतिस्पर्धा और **7 कार्यदिवसों में मोल्ड सौंपने व दैनिक हर्जाने** को बाध्यकारी बनाता है। | [मोल्ड बंधक बचाव गाइड](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=hi) · [वितरण अनुबंध ऑडिटर](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=hi) |
| **02** | [**ISO 2859-1 AQL 2.5 एवं गोल्डन-सैंपल वज़न आधारित 70% बैलेंस भुगतान क्लॉज़**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | कार्टन की फ़ोटो दिखाकर अंदरूनी कच्चे माल में चुपके से कटौती (तांबे की जगह CCA वाइंडिंग, कम mAh बैटरी सेल, पतली ABS बॉडी) को रोकता है; **70% T/T अंतिम भुगतान** को **AQL 2.5 पास रिपोर्ट** और **±1.5% सीलबंद सैंपल वज़न मिलान** से जोड़ता है। | [AQL सैंपल कैलकुलेटर](https://tools.chinabrandpath.com/aql-inspection-audit?lang=hi) · [चीन में हमारी टीम द्वारा QC](https://chinabrandpath.com/hi/for-distributors/) |
| **03** | [**LCL समुद्री भाड़ा FOB परिवर्तन एवं गंतव्य पोर्ट शुल्क कैप पुष्टिकरण**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | `$0–$25/CBM` (`$5/CBM`) जैसे भ्रामक CIF LCL कोट्स से बचाता है जो न्हावा शेवा, मुंद्रा या चेन्नई पहुँचने पर `$2,000+` के CFS, CISF, DDC और `D/O` शुल्क में बदल जाते हैं; शिपमेंट को **FOB चीन पोर्ट** में बदलता है या गंतव्य शुल्क की अधिकतम सीमा तय करता है। | [LCL कोट ऑडिटर](https://tools.chinabrandpath.com/lcl-quote-audit?lang=hi) · [LCL पोर्ट शुल्क जाल गाइड](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=hi) |
| **04** | [**एंटी-BEC लाइव लाल-मुहर वीडियो SOP एवं 48-घंटे डिपॉज़िट रिकवरी नोटिस**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | हैक किए गए मिलते-जुलते ईमेल (BEC) से 70% भुगतान को ऑफ़शोर शेल खातों में मोड़ने और 30% एडवांस के बाद सप्लायर के गायब होने से सुरक्षा; **90-सेकंड लाइव `Gongzhang` स्टैम्पिंग वीडियो कॉल** और **PRC सिविल कोड अनुच्छेद 509/577** के तहत 5-दिवसीय कानूनी डिमांड नोटिस लागू करता है। | [18-अंकीय USCC सत्यापनकर्ता](https://tools.chinabrandpath.com/china-supplier-verifier?lang=hi) · [48-घंटे विवाद रिकवरी डेस्क](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=hi) |

---

## 3. प्रमुख प्रमाणित बेंचमार्क (2026–2027)

### A. 2027 चीनी नववर्ष (`cny-2027-est`) उत्पादन बंदी और शिपिंग कटऑफ़
- **चंद्र नववर्ष दिवस (Chinese New Year):** `2027-02-06`
- **सरकारी अवकाश विंडो:** `2027-02-05` से `2027-02-11` (7 दिन)
- **निर्यात फ़ैक्टरियों की वास्तविक बंदी:** **`2027-01-27` से `2027-02-22` (27 दिन)**
- **अनुशंसित सुरक्षित प्री-CNY शिप कटऑफ़:** **`2027-01-19`** ([CNY 2027 फ़ैक्टरी शटडाउन प्लानर](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=hi) में अपने PO और QC की उल्टी गिनती करें)

### B. 2026 चीनी निर्यात ब्रांड USCC रजिस्ट्री बेंचमार्क (`n = 1,190` ब्रांड / `1,089` सत्यापित USCC)
- **81.0% (`882 / 1,089`) प्रत्यक्ष निर्माता (Direct Manufacturers):** SAMR व्यापार दायरे में सत्यापित उत्पादन/विनिर्माण लाइसेंस, औद्योगिक क्षेत्र में पंजीकृत पता और इन-हाउस उत्पादन लाइनें रखते हैं।
- **19.0% (`207 / 1,089`) एसेट-लाइट OEM ब्रांड कंपनियाँ:** ट्रेडमार्क IP और R&D स्वयं रखती हैं जबकि बड़े पैमाने पर असेंबली विशेषज्ञ OEM प्लांट्स से करवाती हैं।
- **मूल शोध स्रोत:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. 2026 डी-मिनिमिस और इनपुट टैक्स क्रेडिट में बड़े बदलाव (भारत, अमेरिका, मेक्सिको)
- **भारत (`IN`):** वाणिज्यिक आयात पर शून्य डी-मिनिमिस छूट; `18% मानक IGST` का इनपुट टैक्स क्रेडिट (`ITC`) केवल तभी मिलता है जब माल खरीदार के अपने **`IEC` + `GSTIN`** के अंतर्गत **`ICEGATE` Bill of Entry** पर क्लियर हो (`BCD + 10% SWS` गैर-वापसी योग्य लागत हैं)। साथ ही **अनिवार्य `BIS` Quality Control Orders (QCOs)** के तहत वास्तविक चीनी उत्पादन प्लांट के पास शिपमेंट से पहले सक्रिय `BIS` लाइसेंस होना आवश्यक है।
- **संयुक्त राज्य अमेरिका (`US`):** चीन और हांगकांग मूल (`CN`/`HK`) के माल के लिए **Section 321 (`$800 USD`) शुल्क-मुक्त डी-मिनिमिस छूट समाप्त कर दी गई है**; `$0` से ही `FOB` मूल्य पर पूर्ण HTSUS + Section 301 + पारस्परिक/IEEPA शुल्क लागू होते हैं।
- **मेक्सिको (`MX`):** आयात पर **`16% IVA`** क्रेडिट केवल तभी प्राप्त होता है जब मेक्सिकन आयातक अपने स्वयं के **`RFC`** और `Padrón de Importadores` के तहत औपचारिक **`Pedimento A1`** से कस्टम क्लियरेंस कराए।

---

## 4. डेवलपर उपयोग और सत्यापन

**Node.js ≥ 18** आवश्यक है (शून्य बाहरी `npm` रनटाइम निर्भरता)।

```bash
# 1. छुट्टियों के विंडो और GB/T 2260 विनिर्माण प्रीफ़िक्स को पुनः सिंक करें
npm run sync

# 2. सभी JSON स्कीमा, RFC-4180 CSV अखंडता, 11-भाषा README और सामग्री नियमों की जाँच करें
npm run verify
```

### त्वरित उपयोग उदाहरण (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`CNY 2027 ship cutoff: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const india = markets.markets.find((m) => m.countryCode === 'IN');
console.log(`${india.countryName}: ${india.standardVatGstPct}% IGST (${india.customsValuationBase} base)`);
```

---

## 5. अद्यतन नीति, गोपनीयता और चीन में हमारी टीम के साथ निष्पादन

- **अपडेट चक्र:** फ़ैक्टरी बंदी और पोर्ट कटऑफ़ कैलेंडर की समीक्षा हर नवंबर/दिसंबर में चीनी राज्य परिषद की आधिकारिक छुट्टी घोषणा के तुरंत बाद की जाती है (24-महीने के चंद्र अनुमान `-est` सहित)। 10-बाज़ार टैरिफ़ मैट्रिक्स तिमाही आधार पर अपडेट होता है।
- **गोपनीयता और ज़मीनी सहयोग:** यह रिपॉज़िटरी कभी भी निजी व्यक्तिगत जानकारी या असत्यापित फ़ैक्टरी संपर्क सूचियाँ प्रकाशित नहीं करती है। **चीन में हमारी टीम** के माध्यम से भौतिक फ़ैक्टरी सत्यापन (`BIS` प्लांट पात्रता सहित), मल्टी-ब्रांड सैंपल कंसोलिडेशन, प्री-शिपमेंट AQL निरीक्षण, या सत्यापित चीनी SMB ब्रांड वितरण अवसरों के लिए [chinabrandpath.com/hi/for-distributors/](https://chinabrandpath.com/hi/for-distributors/) या [डिस्ट्रीब्यूटर अवसर](https://chinabrandpath.com/hi/distributor-opportunities/) पर जाएँ।

---

## 6. उद्धरण (Citation)

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Retrieved from https://tools.chinabrandpath.com/?lang=hi and https://chinabrandpath.com/hi/for-distributors/
