# China 18-Digit USCC Verification Guide & 2026 Manufacturer Benchmark (GB 32100-2015)

> **Dataset & Guide:** `china-uscc-verification-guide` · **Last Updated:** `2026-12-18` · **License:** CC-BY-4.0  
> **Companion CSV (54 Export Hubs):** [china-uscc-province-Manufacturing-prefixes.csv](./china-uscc-province-Manufacturing-prefixes.csv)  
> **Interactive Browser-Local Verifier:** [China Supplier 18-Digit USCC & Beneficiary Verifier](https://tools.chinabrandpath.com/china-supplier-verifier)  
> **Cited Empirical Study:** [2026 Chinese Export Brands Direct Manufacturer vs. OEM USCC Benchmark](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

Every legally registered enterprise in mainland China holds a unique **18-character Unified Social Credit Code (USCC / *Tongyi Shehui Xinyong Daima*)** governed by mandatory national standard **GB 32100-2015**. Unlike changeable English trade names on B2B marketplace storefronts or Proforma Invoices, the 18-digit USCC is cryptographically check-summed, permanently bound to a single legal entity (engraved onto its official red company chop, *Gongzhang*), and encodes **who registered the entity, its legal form, and the exact county/district where it is domiciled**.

---

## 1. Anatomy of an 18-Digit USCC (`GB 32100-2015`)

```text
  9   1   4 4 0 3 0 0   M A 5 F K 8 2 P 3   X
 +-+ +-+ +-----------+ +-----------------+ +-+
  1   2      3 - 8            9 - 17       18
```

| Digit Position | Field Name (English & Pinyin) | Key Values & Importer Due-Diligence Signal |
| :--- | :--- | :--- |
| **Digit 1** | Registration Authority (*Dengji Guanli Bumen*) | `9` = State Administration for Market Regulation (SAMR), covering commercial companies and factories.<br>`1` = Institutional; `5` = Social/Civil organization. |
| **Digit 2** | Entity Category (*Jigou Leibie*) | Under `9` (SAMR):<br>- **`91` = Enterprise (*Qiye*)** — Limited liability companies (*Youxian Zeren Gongsi*) and joint-stock companies (*Gufen Youxian Gongsi*). Standard for legitimate export manufacturers and brand owners.<br>- **`92` = Individual Industrial & Commercial Household (*Geti Gongshanghu*)** — Sole proprietorship workshop/stall. **High risk** if claiming ISO 9001 factory status or independent USD export tax rebate rights.<br>- **`93` = Farmers' Specialized Cooperative**. |
| **Digits 3-8** | 6-Digit Administrative Division (GB/T 2260) | Identifies the province (digits 3-4), prefecture/city (digits 5-6), and county/district (digits 7-8) of registration (e.g., `440600` Foshan, `331000` Taizhou, `330782` Yiwu). Compare against claimed plant location: an entity starting with `91310101` (Shanghai Huangpu CBD) claiming to own a 20,000 sq.m injection-molding plant without a registered manufacturing branch warrants immediate verification. |
| **Digits 9-17** | 9-Digit Subject / Organization Code (GB 11714) | Alphanumeric identifier derived from the legacy 9-character Organization Code. |
| **Digit 18** | **MOD 31 Check Digit (*Jiaoyanma*)** | Deterministic checksum across digits 1-17. Catches forged, mistyped, or altered Business License (*Yingye Zhizhao*) and official red chop (*Gongzhang*) numbers instantly offline. |

---

## 2. Exact MOD 31 Check-Digit Algorithm (GB 32100-2015)

1. **Base-31 Character Alphabet (31 characters, values `0`-`30`):**  
   Letters **`I`, `O`, `Z`, `S`, `V`** are **strictly forbidden** in a valid USCC (to prevent visual confusion with `1`, `0`, `2`, `5`, `U`). Any 18-character code containing `I`, `O`, `Z`, `S`, or `V` is automatically invalid.
   ```text
   0123456789ABCDEFGHJKLMNPQRTUWXY
   ```
2. **Positional Weights ($W_1 \dots W_{17}$ where $W_i = 3^{i-1} \bmod 31$):**
   ```text
   [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28]
   ```
3. **Checksum Formula:**
   $$R = \left(\sum_{i=1}^{17} C_i \times W_i\right) \bmod 31, \qquad V_{18} = (31 - R) \bmod 31$$
   Map $V_{18}$ back into the 31-character alphabet above (`0` -> `'0'`, ..., `30` -> `'Y'`) and verify it equals Digit 18.

### Zero-Dependency JavaScript / TypeScript Reference Implementation

```javascript
const USCC_ALPHABET = '0123456789ABCDEFGHJKLMNPQRTUWXY';
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

export function verifyChinaUscc(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (code.length !== 18) {
    return { valid: false, reason: 'Length must be exactly 18 characters' };
  }
  if (/[IOZSV]/.test(code)) {
    return { valid: false, reason: 'Contains excluded character (I, O, Z, S, or V)' };
  }

  let weightedSum = 0;
  for (let i = 0; i < 17; i += 1) {
    const val = USCC_ALPHABET.indexOf(code[i]);
    if (val === -1) return { valid: false, reason: `Invalid character at position ${i + 1}` };
    weightedSum += val * USCC_WEIGHTS[i];
  }

  const checkIndex = (31 - (weightedSum % 31)) % 31;
  const expectedCheckChar = USCC_ALPHABET[checkIndex];

  return {
    valid: code[17] === expectedCheckChar,
    prefix2: code.slice(0, 2),
    adminCode6: code.slice(2, 8),
    expectedCheckChar,
  };
}
```

> Run this check interactively—alongside Pinyin beneficiary bank-name matching and administrative division lookup—in the free browser-local [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier).

---

## 3. 2026 Empirical Benchmark: Direct Manufacturers vs. Asset-Light OEM Brand Firms

In our November 2026 empirical registry audit cohort of **1,190 Chinese export brands** (**1,089 verified mainland USCC entities**; the live rolling ChinaBrandPath directory has since grown to **1,290 published export brands** and **421 active distributor opportunities** as of `2026-12-18`, updated daily, see [`platform-directory-snapshot.json`](./platform-directory-snapshot.json)), cross-referencing SAMR business scope (*Jingying Fanwei*), registered industrial zoning, environmental/production filings, and social-insured headcount (*Shebao Canbao Renshu*):

| Verified Entity Classification | Count (n = 1,089 Verified USCCs) | Share | Operational Meaning for Overseas Distributors |
| :--- | :---: | :---: | :--- |
| **Direct Manufacturers** | **882** | **81.0%** | Entity or wholly-owned industrial subsidiary holds explicit **Direct Manufacturing / Production Scope** (*Shengchan / Zhizao / Jiagong*), industrial-zone domicile, and in-house production lines. Optimal for custom tooling, firmware/packaging localization, and stable multi-year spare-parts supply. |
| **Asset-Light OEM Brand Firms** | **207** | **19.0%** | Entity owns registered trademarks, industrial design/R&D, and export sales operations, while contracting mass assembly to specialized OEM plants. Viable **only** when the brand controls molds/QC; risky when an unbranded trading shell masquerades as the factory. |

- **Full methodology & cluster breakdown:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)
- **Key takeaway:** A valid `91` USCC proves legal existence, **not** factory floor ownership. Always pair the 6-digit administrative code check below with (1) exact **Direct Manufacturing / Production Scope** verification, (2) social-insured employee headcount (`<5` insured staff on a "500-worker factory" claim is a classic shell signal), and (3) live official red chop (*Gongzhang*) video or on-the-ground factory verification.

---

## 4. Top China Export Manufacturing 6-Digit Prefixes (Sample of 28 / 54 Hubs)

Full 54-hub table available in [`china-uscc-province-Manufacturing-prefixes.csv`](./china-uscc-province-Manufacturing-prefixes.csv) (extracted from GB/T 2260 administrative division codes in pure English & Pinyin).

| 6-Digit Admin Code | 8-Digit Enterprise USCC Prefix | Manufacturing Hub (English & Pinyin) | Regional Cluster | Primary Export Categories | Nearest Export Port |
| :---: | :---: | :--- | :--- | :--- | :---: |
| `440300` | `91440300` | Shenzhen Municipality *(Shenzhen Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Consumer electronics, PCBA, smart hardware, energy storage, LEDs, drones | `CNYTN` |
| `440306` | `91440306` | Shenzhen - Bao'an District *(Bao'an Qu, Shenzhen Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Chargers, audio/TWS, CNC precision housings, smart home, 3D printers | `CNSZX` |
| `440307` | `91440307` | Shenzhen - Longgang District *(Longgang Qu, Shenzhen Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Eyewear, networking hardware, industrial displays, lithium battery packs | `CNYTN` |
| `441900` | `91441900` | Dongguan Municipality *(Dongguan Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Injection molding, precision tooling, cables/harnesses, toys, footwear, furniture | `CNYTN` |
| `440600` | `91440600` | Foshan Municipality *(Foshan Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Home appliances, commercial furniture, architectural ceramics, aluminum profiles | `CNNSA` |
| `440606` | `91440606` | Foshan - Shunde District *(Shunde Qu, Foshan Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Kitchen & small domestic appliances (espresso, air fryers, HVAC, refrigeration) | `CNNSA` |
| `440100` | `91440100` | Guangzhou Municipality *(Guangzhou Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Cosmetics/personal care, leather bags, apparel, commercial kitchen & stage lighting | `CNNSA` |
| `442000` | `91442000` | Zhongshan Municipality (Guzhen / Xiaolan) *(Zhongshan Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Decorative & architectural lighting, smart door locks, hardware, gas appliances | `CNNSA` |
| `441300` | `91441300` | Huizhou Municipality *(Huizhou Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Lithium cells, automotive electronics, laser equipment, helmets & sports gear | `CNYTN` |
| `440700` | `91440700` | Jiangmen Municipality *(Jiangmen Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Stainless steel plumbing/faucets, sanitary ware, commercial catering equipment, motorcycles | `CNNSA` |
| `440400` | `91440400` | Zhuhai Municipality *(Zhuhai Shi, Guangdong Sheng)* | Pearl River Delta (PRD) | Printer consumables, thermal printers, medical consumables, HVAC | `CNNSA` |
| `440515` | `91440515` | Shantou - Chenghai District *(Chenghai Qu, Shantou Shi, Guangdong Sheng)* | Eastern Guangdong (Chaoshan) | Plastic & RC toys, STEM building blocks, educational games, confectionery packaging | `CNYTN` |
| `445100` | `91445100` | Chaozhou Municipality *(Chaozhou Shi, Guangdong Sheng)* | Eastern Guangdong (Chaoshan) | Sanitary porcelain (toilets/basins), daily-use ceramic tableware, stainless cookware | `CNXMN` |
| `441700` | `91441700` | Yangjiang Municipality *(Yangjiang Shi, Guangdong Sheng)* | Western Guangdong | Kitchen knives, scissors, multi-tools, BBQ utensils, manicure sets | `CNNSA` |
| `330200` | `91330200` | Ningbo Municipality *(Ningbo Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Injection molding machines, stationery, outdoor gear, auto parts, die-casting | `CNNGB` |
| `330281` | `91330281` | Ningbo - Yuyao County-Level City *(Yuyao Shi, Ningbo Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Engineering plastics, precision molds, car accessories, outdoor LED work lights | `CNNGB` |
| `330282` | `91330282` | Ningbo - Cixi County-Level City *(Cixi Shi, Ningbo Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Personal care & laundry appliances, water dispensers, miniature bearings, sockets | `CNNGB` |
| `330782` | `91330782` | Jinhua - Yiwu County-Level City *(Yiwu Shi, Jinhua Shi, Zhejiang Sheng)* | Central Zhejiang | Fashion jewelry, seasonal decor, craft supplies, general merchandise, seamless activewear | `CNNGB` |
| `330784` | `91330784` | Jinhua - Yongkang County-Level City *(Yongkang Shi, Jinhua Shi, Zhejiang Sheng)* | Central Zhejiang | Vacuum insulated stainless drinkware, cordless power tools, garden machinery, security doors | `CNNGB` |
| `330300` | `91330300` | Wenzhou Municipality *(Wenzhou Shi, Zhejiang Sheng)* | Southern Zhejiang | Synthetic footwear, eyewear, packaging machinery, fluid valves, lighters | `CNNGB` |
| `330382` | `91330382` | Wenzhou - Yueqing County-Level City *(Yueqing Shi, Wenzhou Shi, Zhejiang Sheng)* | Southern Zhejiang | Low-voltage circuit breakers (MCB/MCCB), relays, terminal blocks, solar PV combiners | `CNNGB` |
| `331000` | `91331000` | Taizhou Municipality (Huangyan / Wenling / Yuhuan) *(Taizhou Shi, Zhejiang Sheng)* | Coastal Zhejiang | Large plastic injection molds, household storage, water pumps, brass plumbing valves | `CNNGB` |
| `330100` | `91330100` | Hangzhou Municipality *(Hangzhou Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | AIoT security cameras, industrial robotics, medical diagnostics, down apparel | `CNNGB` |
| `330400` | `91330400` | Jiaxing Municipality (Tongxiang / Haining / Pinghu) *(Jiaxing Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Knitwear, leather/fur outerwear, ride-on electric kids cars, luggage, fasteners | `CNSHA` |
| `330523` | `91330523` | Huzhou - Anji County *(Anji Xian, Huzhou Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Ergonomic office chairs, gaming chairs, barstools, bamboo home products | `CNSHA` |
| `330603` | `91330603` | Shaoxing - Keqiao District *(Keqiao Qu, Shaoxing Shi, Zhejiang Sheng)* | Yangtze River Delta (YRD) | Woven & dyed apparel fabrics, curtains, upholstery textiles | `CNNGB` |
| `320500` | `91320500` | Suzhou Municipality *(Suzhou Shi, Jiangsu Sheng)* | Yangtze River Delta (YRD) | Cleanroom/medical devices, floor-care vacuums/robots, precision CNC, elevators, silk/textiles | `CNSHA` |
| `320583` | `91320583` | Suzhou - Kunshan County-Level City *(Kunshan Shi, Suzhou Shi, Jiangsu Sheng)* | Yangtze River Delta (YRD) | Laptop/IT enclosures, bicycles & e-bike frames, precision connectors, baby strollers | `CNSHA` |

---

## 5. Verification & Distribution Next Steps

- **Instant offline check:** Validate any Chinese supplier's 18-digit USCC, administrative city, and USD beneficiary Pinyin alignment in [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier).
- **Verified Chinese SMB brand distribution & on-the-ground verification:** ChinaBrandPath connects overseas importers and regional distributors directly with verified Chinese SMB brands backed by our China Ground Team (factory verification, multi-brand sample consolidation, AQL inspection, and FOB/CIF/DDP execution). Visit [ChinaBrandPath for Distributors](https://chinabrandpath.com/for-distributors/) or browse [Distributor Opportunities](https://chinabrandpath.com/distributor-opportunities/).
