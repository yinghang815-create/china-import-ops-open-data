#!/usr/bin/env node
/**
 * scripts/sync-from-workbench.mjs
 *
 * Zero-dependency Node.js ESM synchronization script that reads reference datasets
 * from the ChinaBrandPath Importer Workbench (`cnHolidays.json`, `cnAdminCodes.json`)
 * — with graceful standalone fallback if cloned independently — and generates
 * 100% pure-English / romanized-Pinyin open datasets (zero CJK characters):
 *   1. datasets/china-factory-holidays-2025-2028.json
 *   2. datasets/china-factory-holidays-2025-2028.csv
 *   3. datasets/china-factory-holidays-2025-2028.md
 *   4. datasets/china-uscc-province-Manufacturing-prefixes.csv
 *   5. datasets/china-uscc-verification-guide.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DATASETS_DIR = path.join(REPO_ROOT, 'datasets');

const DATASET_VERSION = '1.1.0';
const LAST_UPDATED = '2026-11-29';

const CANDIDATE_WORKBENCH_DIRS = [
  process.env.WORKBENCH_DATA_DIR ? path.resolve(process.env.WORKBENCH_DATA_DIR) : null,
  path.resolve(REPO_ROOT, '../chinabrandpath-tools/src/data'),
  'E:/chinabrandpath-tools/src/data',
].filter(Boolean);

function findWorkbenchFile(filename) {
  for (const dir of CANDIDATE_WORKBENCH_DIRS) {
    const candidate = path.join(dir, filename);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

/**
 * Clean English + romanized Pinyin statutory labels mapped by holiday window ID
 * so English datasets emit zero CJK characters even when synced from upstream Chinese sources.
 */
const STATUTORY_WINDOW_LABELS = {
  'cny-2025': 'Spring Festival (Chunjie 2025)',
  'national-2025': 'National Day & Mid-Autumn Golden Week (Guoqing & Zhongqiu 2025)',
  'cny-2026': 'Spring Festival (Chunjie 2026)',
  'labor-2026': 'Labor Day Break (Wuyi Laodongjie 2026)',
  'dragonboat-2026': 'Dragon Boat Festival (Duanwu 2026)',
  'midautumn-2026': 'Mid-Autumn Festival (Zhongqiu 2026)',
  'national-2026': 'National Day Golden Week (Guoqing 2026)',
  'newyear-2027': "New Year's Day Statutory Break (Yuandan 2027)",
  'cny-2027-est': 'Spring Festival (Chunjie — Lunar New Year Day 2027-02-06)',
  'labor-2027': 'Labor Day Break (Wuyi Laodongjie 2027)',
  'dragonboat-2027': 'Dragon Boat Festival (Duanwu 2027)',
  'midautumn-2027': 'Mid-Autumn Festival (Zhongqiu 2027)',
  'national-2027': 'National Day Golden Week (Guoqing 2027)',
  'cny-2028-est': 'Spring Festival (Chunjie — Lunar New Year Day 2028-01-26)',
};

/**
 * Maps upstream State Council statutory day names (encoded via Unicode escapes)
 * to clean pure-English + Pinyin statutory labels.
 */
const STATUTORY_DAY_NAME_MAP = new Map([
  ['\u5143\u65e6', "New Year's Day (Yuandan)"],
  ['\u6625\u8282', 'Spring Festival (Chunjie)'],
  ['\u6e05\u660e\u8282', 'Qingming Festival (Tomb-Sweeping Day)'],
  ['\u52b3\u52a8\u8282', 'Labor Day (Laodongjie)'],
  ['\u7aef\u5348\u8282', 'Dragon Boat Festival (Duanwu)'],
  ['\u56fd\u5e86\u8282\u3001\u4e2d\u79cb\u8282', 'National Day & Mid-Autumn Golden Week (Guoqing & Zhongqiu)'],
  ['\u4e2d\u79cb\u8282', 'Mid-Autumn Festival (Zhongqiu)'],
  ['\u56fd\u5e86\u8282', 'National Day Golden Week (Guoqing)'],
]);

function toPureEnglishStatutoryDayName(rawName) {
  const trimmed = String(rawName || '').trim();
  if (STATUTORY_DAY_NAME_MAP.has(trimmed)) {
    return STATUTORY_DAY_NAME_MAP.get(trimmed);
  }
  const stripped = trimmed.replace(/[\u4e00-\u9fff\u3040-\u30ff]+/g, '').trim();
  return stripped || 'PRC Statutory Holiday';
}

function resolveWindowStatutoryLabel(w) {
  if (STATUTORY_WINDOW_LABELS[w.id]) {
    return STATUTORY_WINDOW_LABELS[w.id];
  }
  if (w.statutoryLabel && !/[\u4e00-\u9fff\u3040-\u30ff]/.test(w.statutoryLabel)) {
    return w.statutoryLabel;
  }
  if (w.id.startsWith('cny-')) return 'Spring Festival (Chunjie)';
  if (w.id.startsWith('national-')) return 'National Day Golden Week (Guoqing)';
  if (w.id.startsWith('labor-')) return 'Labor Day Break (Laodongjie)';
  if (w.id.startsWith('dragonboat-')) return 'Dragon Boat Festival (Duanwu)';
  if (w.id.startsWith('midautumn-')) return 'Mid-Autumn Festival (Zhongqiu)';
  if (w.id.startsWith('newyear-')) return "New Year's Day (Yuandan)";
  return 'PRC Statutory Holiday Window';
}

const FALLBACK_FACTORY_WINDOWS = [
  {
    id: 'cny-2025',
    nameEn: '2025 Chinese New Year Factory Shutdown',
    statutoryLabel: 'Spring Festival (Chunjie 2025)',
    statutoryStart: '2025-01-28',
    statutoryEnd: '2025-02-04',
    factoryStopStart: '2025-01-20',
    factoryResumeEnd: '2025-02-14',
    recommendedShipCutoff: '2025-01-12',
    severity: 'critical',
  },
  {
    id: 'national-2025',
    nameEn: '2025 China National Day & Mid-Autumn Golden Week',
    statutoryLabel: 'National Day & Mid-Autumn Golden Week (Guoqing & Zhongqiu 2025)',
    statutoryStart: '2025-10-01',
    statutoryEnd: '2025-10-08',
    factoryStopStart: '2025-09-30',
    factoryResumeEnd: '2025-10-09',
    recommendedShipCutoff: '2025-09-22',
    severity: 'high',
  },
  {
    id: 'cny-2026',
    nameEn: '2026 Chinese New Year Factory Shutdown',
    statutoryLabel: 'Spring Festival (Chunjie 2026)',
    statutoryStart: '2026-02-15',
    statutoryEnd: '2026-02-23',
    factoryStopStart: '2026-02-06',
    factoryResumeEnd: '2026-03-04',
    recommendedShipCutoff: '2026-01-28',
    severity: 'critical',
  },
  {
    id: 'labor-2026',
    nameEn: '2026 China Labor Day Break',
    statutoryLabel: 'Labor Day Break (Wuyi Laodongjie 2026)',
    statutoryStart: '2026-05-01',
    statutoryEnd: '2026-05-05',
    factoryStopStart: '2026-04-30',
    factoryResumeEnd: '2026-05-06',
    recommendedShipCutoff: '2026-04-24',
    severity: 'medium',
  },
  {
    id: 'dragonboat-2026',
    nameEn: '2026 Dragon Boat Festival',
    statutoryLabel: 'Dragon Boat Festival (Duanwu 2026)',
    statutoryStart: '2026-06-19',
    statutoryEnd: '2026-06-21',
    factoryStopStart: '2026-06-19',
    factoryResumeEnd: '2026-06-22',
    recommendedShipCutoff: '2026-06-15',
    severity: 'low',
  },
  {
    id: 'midautumn-2026',
    nameEn: '2026 Mid-Autumn Festival',
    statutoryLabel: 'Mid-Autumn Festival (Zhongqiu 2026)',
    statutoryStart: '2026-09-25',
    statutoryEnd: '2026-09-27',
    factoryStopStart: '2026-09-25',
    factoryResumeEnd: '2026-09-28',
    recommendedShipCutoff: '2026-09-21',
    severity: 'low',
  },
  {
    id: 'national-2026',
    nameEn: '2026 China National Day Golden Week',
    statutoryLabel: 'National Day Golden Week (Guoqing 2026)',
    statutoryStart: '2026-10-01',
    statutoryEnd: '2026-10-07',
    factoryStopStart: '2026-09-30',
    factoryResumeEnd: '2026-10-08',
    recommendedShipCutoff: '2026-09-22',
    severity: 'high',
  },
  {
    id: 'newyear-2027',
    nameEn: '2027 New Year Customs & Warehouse Cutoff',
    statutoryLabel: "New Year's Day Statutory Break (Yuandan 2027)",
    statutoryStart: '2027-01-01',
    statutoryEnd: '2027-01-03',
    factoryStopStart: '2026-12-31',
    factoryResumeEnd: '2027-01-04',
    recommendedShipCutoff: '2026-12-26',
    severity: 'medium',
  },
  {
    id: 'cny-2027-est',
    nameEn: '2027 Chinese New Year Factory Shutdown (Lunar New Year Feb 6)',
    statutoryLabel: 'Spring Festival (Chunjie — Lunar New Year Day 2027-02-06)',
    statutoryStart: '2027-02-05',
    statutoryEnd: '2027-02-11',
    factoryStopStart: '2027-01-27',
    factoryResumeEnd: '2027-02-22',
    recommendedShipCutoff: '2027-01-19',
    severity: 'critical',
  },
  {
    id: 'labor-2027',
    nameEn: '2027 China Labor Day Break',
    statutoryLabel: 'Labor Day Break (Wuyi Laodongjie 2027)',
    statutoryStart: '2027-05-01',
    statutoryEnd: '2027-05-05',
    factoryStopStart: '2027-04-30',
    factoryResumeEnd: '2027-05-06',
    recommendedShipCutoff: '2027-04-24',
    severity: 'medium',
  },
  {
    id: 'dragonboat-2027',
    nameEn: '2027 Dragon Boat Festival',
    statutoryLabel: 'Dragon Boat Festival (Duanwu 2027)',
    statutoryStart: '2027-06-09',
    statutoryEnd: '2027-06-11',
    factoryStopStart: '2027-06-09',
    factoryResumeEnd: '2027-06-12',
    recommendedShipCutoff: '2027-06-04',
    severity: 'low',
  },
  {
    id: 'midautumn-2027',
    nameEn: '2027 Mid-Autumn Festival',
    statutoryLabel: 'Mid-Autumn Festival (Zhongqiu 2027)',
    statutoryStart: '2027-09-15',
    statutoryEnd: '2027-09-17',
    factoryStopStart: '2027-09-15',
    factoryResumeEnd: '2027-09-18',
    recommendedShipCutoff: '2027-09-10',
    severity: 'low',
  },
  {
    id: 'national-2027',
    nameEn: '2027 China National Day Golden Week',
    statutoryLabel: 'National Day Golden Week (Guoqing 2027)',
    statutoryStart: '2027-10-01',
    statutoryEnd: '2027-10-07',
    factoryStopStart: '2027-09-30',
    factoryResumeEnd: '2027-10-08',
    recommendedShipCutoff: '2027-09-22',
    severity: 'high',
  },
  {
    id: 'cny-2028-est',
    nameEn: '2028 Chinese New Year Factory Shutdown (Lunar New Year Jan 26)',
    statutoryLabel: 'Spring Festival (Chunjie — Lunar New Year Day 2028-01-26)',
    statutoryStart: '2028-01-25',
    statutoryEnd: '2028-01-31',
    factoryStopStart: '2028-01-16',
    factoryResumeEnd: '2028-02-11',
    recommendedShipCutoff: '2028-01-08',
    severity: 'critical',
  },
];

/**
 * Curated China export manufacturing administrative prefixes (GB/T 2260 6-digit codes).
 * Verified against `cnAdminCodes.json` when available, emitted in pure English + Pinyin.
 */
const MANUFACTURING_HUB_SPECS = [
  // Pearl River Delta / Guangdong (44xxxx)
  {
    code: '440300',
    provinceEn: 'Guangdong',
    hubPinyin: 'Shenzhen Shi, Guangdong Sheng',
    hubEn: 'Shenzhen Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Consumer electronics, PCBA, smart hardware, energy storage, LEDs, drones',
    portLocode: 'CNYTN',
  },
  {
    code: '440306',
    provinceEn: 'Guangdong',
    hubPinyin: "Bao'an Qu, Shenzhen Shi, Guangdong Sheng",
    hubEn: "Shenzhen - Bao'an District",
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Chargers, audio/TWS, CNC precision housings, smart home, 3D printers',
    portLocode: 'CNSZX',
  },
  {
    code: '440307',
    provinceEn: 'Guangdong',
    hubPinyin: 'Longgang Qu, Shenzhen Shi, Guangdong Sheng',
    hubEn: 'Shenzhen - Longgang District',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Eyewear, networking hardware, industrial displays, lithium battery packs',
    portLocode: 'CNYTN',
  },
  {
    code: '441900',
    provinceEn: 'Guangdong',
    hubPinyin: 'Dongguan Shi, Guangdong Sheng',
    hubEn: 'Dongguan Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Injection molding, precision tooling, cables/harnesses, toys, footwear, furniture',
    portLocode: 'CNYTN',
  },
  {
    code: '440600',
    provinceEn: 'Guangdong',
    hubPinyin: 'Foshan Shi, Guangdong Sheng',
    hubEn: 'Foshan Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Home appliances, commercial furniture, architectural ceramics, aluminum profiles',
    portLocode: 'CNNSA',
  },
  {
    code: '440606',
    provinceEn: 'Guangdong',
    hubPinyin: 'Shunde Qu, Foshan Shi, Guangdong Sheng',
    hubEn: 'Foshan - Shunde District',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Kitchen & small domestic appliances (espresso, air fryers, HVAC, refrigeration)',
    portLocode: 'CNNSA',
  },
  {
    code: '440100',
    provinceEn: 'Guangdong',
    hubPinyin: 'Guangzhou Shi, Guangdong Sheng',
    hubEn: 'Guangzhou Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Cosmetics/personal care, leather bags, apparel, commercial kitchen & stage lighting',
    portLocode: 'CNNSA',
  },
  {
    code: '442000',
    provinceEn: 'Guangdong',
    hubPinyin: 'Zhongshan Shi, Guangdong Sheng',
    hubEn: 'Zhongshan Municipality (Guzhen / Xiaolan)',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Decorative & architectural lighting, smart door locks, hardware, gas appliances',
    portLocode: 'CNNSA',
  },
  {
    code: '441300',
    provinceEn: 'Guangdong',
    hubPinyin: 'Huizhou Shi, Guangdong Sheng',
    hubEn: 'Huizhou Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Lithium cells, automotive electronics, laser equipment, helmets & sports gear',
    portLocode: 'CNYTN',
  },
  {
    code: '440700',
    provinceEn: 'Guangdong',
    hubPinyin: 'Jiangmen Shi, Guangdong Sheng',
    hubEn: 'Jiangmen Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Stainless steel plumbing/faucets, sanitary ware, commercial catering equipment, motorcycles',
    portLocode: 'CNNSA',
  },
  {
    code: '440400',
    provinceEn: 'Guangdong',
    hubPinyin: 'Zhuhai Shi, Guangdong Sheng',
    hubEn: 'Zhuhai Municipality',
    cluster: 'Pearl River Delta (PRD)',
    categories: 'Printer consumables, thermal printers, medical consumables, HVAC',
    portLocode: 'CNNSA',
  },
  {
    code: '440515',
    provinceEn: 'Guangdong',
    hubPinyin: 'Chenghai Qu, Shantou Shi, Guangdong Sheng',
    hubEn: 'Shantou - Chenghai District',
    cluster: 'Eastern Guangdong (Chaoshan)',
    categories: 'Plastic & RC toys, STEM building blocks, educational games, confectionery packaging',
    portLocode: 'CNYTN',
  },
  {
    code: '445100',
    provinceEn: 'Guangdong',
    hubPinyin: 'Chaozhou Shi, Guangdong Sheng',
    hubEn: 'Chaozhou Municipality',
    cluster: 'Eastern Guangdong (Chaoshan)',
    categories: 'Sanitary porcelain (toilets/basins), daily-use ceramic tableware, stainless cookware',
    portLocode: 'CNXMN',
  },
  {
    code: '441700',
    provinceEn: 'Guangdong',
    hubPinyin: 'Yangjiang Shi, Guangdong Sheng',
    hubEn: 'Yangjiang Municipality',
    cluster: 'Western Guangdong',
    categories: 'Kitchen knives, scissors, multi-tools, BBQ utensils, manicure sets',
    portLocode: 'CNNSA',
  },
  // Yangtze River Delta — Zhejiang (33xxxx)
  {
    code: '330200',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Ningbo Shi, Zhejiang Sheng',
    hubEn: 'Ningbo Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Injection molding machines, stationery, outdoor gear, auto parts, die-casting',
    portLocode: 'CNNGB',
  },
  {
    code: '330281',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Yuyao Shi, Ningbo Shi, Zhejiang Sheng',
    hubEn: 'Ningbo - Yuyao County-Level City',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Engineering plastics, precision molds, car accessories, outdoor LED work lights',
    portLocode: 'CNNGB',
  },
  {
    code: '330282',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Cixi Shi, Ningbo Shi, Zhejiang Sheng',
    hubEn: 'Ningbo - Cixi County-Level City',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Personal care & laundry appliances, water dispensers, miniature bearings, sockets',
    portLocode: 'CNNGB',
  },
  {
    code: '330782',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Yiwu Shi, Jinhua Shi, Zhejiang Sheng',
    hubEn: 'Jinhua - Yiwu County-Level City',
    cluster: 'Central Zhejiang',
    categories: 'Fashion jewelry, seasonal decor, craft supplies, general merchandise, seamless activewear',
    portLocode: 'CNNGB',
  },
  {
    code: '330784',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Yongkang Shi, Jinhua Shi, Zhejiang Sheng',
    hubEn: 'Jinhua - Yongkang County-Level City',
    cluster: 'Central Zhejiang',
    categories: 'Vacuum insulated stainless drinkware, cordless power tools, garden machinery, security doors',
    portLocode: 'CNNGB',
  },
  {
    code: '330300',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Wenzhou Shi, Zhejiang Sheng',
    hubEn: 'Wenzhou Municipality',
    cluster: 'Southern Zhejiang',
    categories: 'Synthetic footwear, eyewear, packaging machinery, fluid valves, lighters',
    portLocode: 'CNNGB',
  },
  {
    code: '330382',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Yueqing Shi, Wenzhou Shi, Zhejiang Sheng',
    hubEn: 'Wenzhou - Yueqing County-Level City',
    cluster: 'Southern Zhejiang',
    categories: 'Low-voltage circuit breakers (MCB/MCCB), relays, terminal blocks, solar PV combiners',
    portLocode: 'CNNGB',
  },
  {
    code: '331000',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Taizhou Shi, Zhejiang Sheng',
    hubEn: 'Taizhou Municipality (Huangyan / Wenling / Yuhuan)',
    cluster: 'Coastal Zhejiang',
    categories: 'Large plastic injection molds, household storage, water pumps, brass plumbing valves',
    portLocode: 'CNNGB',
  },
  {
    code: '330100',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Hangzhou Shi, Zhejiang Sheng',
    hubEn: 'Hangzhou Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'AIoT security cameras, industrial robotics, medical diagnostics, down apparel',
    portLocode: 'CNNGB',
  },
  {
    code: '330400',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Jiaxing Shi, Zhejiang Sheng',
    hubEn: 'Jiaxing Municipality (Tongxiang / Haining / Pinghu)',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Knitwear, leather/fur outerwear, ride-on electric kids cars, luggage, fasteners',
    portLocode: 'CNSHA',
  },
  {
    code: '330523',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Anji Xian, Huzhou Shi, Zhejiang Sheng',
    hubEn: 'Huzhou - Anji County',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Ergonomic office chairs, gaming chairs, barstools, bamboo home products',
    portLocode: 'CNSHA',
  },
  {
    code: '330603',
    provinceEn: 'Zhejiang',
    hubPinyin: 'Keqiao Qu, Shaoxing Shi, Zhejiang Sheng',
    hubEn: 'Shaoxing - Keqiao District',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Woven & dyed apparel fabrics, curtains, upholstery textiles',
    portLocode: 'CNNGB',
  },
  // Yangtze River Delta — Jiangsu & Shanghai (32xxxx, 31xxxx)
  {
    code: '320500',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Suzhou Shi, Jiangsu Sheng',
    hubEn: 'Suzhou Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Cleanroom/medical devices, floor-care vacuums/robots, precision CNC, elevators, silk/textiles',
    portLocode: 'CNSHA',
  },
  {
    code: '320583',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Kunshan Shi, Suzhou Shi, Jiangsu Sheng',
    hubEn: 'Suzhou - Kunshan County-Level City',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Laptop/IT enclosures, bicycles & e-bike frames, precision connectors, baby strollers',
    portLocode: 'CNSHA',
  },
  {
    code: '320200',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Wuxi Shi, Jiangsu Sheng',
    hubEn: 'Wuxi Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Two-wheel electric scooters, stainless steel coils, heat exchangers, IoT sensors',
    portLocode: 'CNSHA',
  },
  {
    code: '320400',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Changzhou Shi, Jiangsu Sheng',
    hubEn: 'Changzhou Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Stepper/BLDC motors, EV battery components, SPC/laminate flooring, agricultural diesels',
    portLocode: 'CNSHA',
  },
  {
    code: '320600',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Nantong Shi, Jiangsu Sheng',
    hubEn: 'Nantong Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Hotel & retail bedding/home textiles, dumbbells & commercial gym equipment, marine hardware',
    portLocode: 'CNSHA',
  },
  {
    code: '321181',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Danyang Shi, Zhenjiang Shi, Jiangsu Sheng',
    hubEn: 'Zhenjiang - Danyang County-Level City',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Optical eyeglass lenses & frames, aftermarket automotive bumpers/lamps, diamond saw blades',
    portLocode: 'CNSHA',
  },
  {
    code: '320100',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Nanjing Shi, Jiangsu Sheng',
    hubEn: 'Nanjing Municipality',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Smart grid & power automation, industrial PLC, analytical instruments',
    portLocode: 'CNSHA',
  },
  {
    code: '320300',
    provinceEn: 'Jiangsu',
    hubPinyin: 'Xuzhou Shi, Jiangsu Sheng',
    hubEn: 'Xuzhou Municipality',
    cluster: 'Northern Jiangsu',
    categories: 'Mini excavators, loaders, hydraulic cylinders, glass jars & bottles',
    portLocode: 'CNLYG',
  },
  {
    code: '310115',
    provinceEn: 'Shanghai',
    hubPinyin: 'Pudong Xinqu, Shanghai Shi',
    hubEn: 'Shanghai - Pudong New Area',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Semiconductor/lab equipment, biopharma devices, high-spec industrial valves',
    portLocode: 'CNSHA',
  },
  {
    code: '310117',
    provinceEn: 'Shanghai',
    hubPinyin: 'Songjiang Qu, Shanghai Shi',
    hubEn: 'Shanghai - Songjiang District',
    cluster: 'Yangtze River Delta (YRD)',
    categories: 'Industrial automation, air compressors, commercial weighing & POS terminals',
    portLocode: 'CNSHA',
  },
  // Fujian & West Strait (35xxxx)
  {
    code: '350200',
    provinceEn: 'Fujian',
    hubPinyin: 'Xiamen Shi, Fujian Sheng',
    hubEn: 'Xiamen Municipality',
    cluster: 'Fujian / West Taiwan Strait',
    categories: 'Bathroom plumbing/showerheads, LED lamps, carbon-fiber sports gear, solar racking',
    portLocode: 'CNXMN',
  },
  {
    code: '350582',
    provinceEn: 'Fujian',
    hubPinyin: 'Jinjiang Shi, Quanzhou Shi, Fujian Sheng',
    hubEn: 'Quanzhou - Jinjiang County-Level City',
    cluster: 'Fujian / West Taiwan Strait',
    categories: 'Athletic sneakers, EVA sandals, performance sportswear, umbrellas, hygiene nonwovens',
    portLocode: 'CNXMN',
  },
  {
    code: '350583',
    provinceEn: 'Fujian',
    hubPinyin: "Nan'an Shi, Quanzhou Shi, Fujian Sheng",
    hubEn: "Quanzhou - Nan'an County-Level City",
    cluster: 'Fujian / West Taiwan Strait',
    categories: 'Brass faucets, angle valves, fire-protection valves, architectural stone',
    portLocode: 'CNXMN',
  },
  {
    code: '350900',
    provinceEn: 'Fujian',
    hubPinyin: 'Ningde Shi, Fujian Sheng',
    hubEn: "Ningde Municipality (incl. Fu'an Motor Hub)",
    cluster: 'Fujian / West Taiwan Strait',
    categories: 'Lithium-ion power/ESS batteries, diesel generators, alternators, massage chairs',
    portLocode: 'CNFOC',
  },
  // Bohai Rim — Shandong, Hebei, Tianjin, Liaoning (37xxxx, 13xxxx, 12xxxx, 21xxxx)
  {
    code: '370200',
    provinceEn: 'Shandong',
    hubPinyin: 'Qingdao Shi, Shandong Sheng',
    hubEn: 'Qingdao Municipality',
    cluster: 'Bohai Rim / Shandong Peninsula',
    categories: 'White-goods refrigeration, commercial freezers, tires, false eyelashes, marine inflatables',
    portLocode: 'CNTAO',
  },
  {
    code: '370600',
    provinceEn: 'Shandong',
    hubPinyin: 'Yantai Shi, Shandong Sheng',
    hubEn: 'Yantai Municipality',
    cluster: 'Bohai Rim / Shandong Peninsula',
    categories: 'Automotive brake rotors/pads, CNC lathes, polyurethane materials, cold-chain equipment',
    portLocode: 'CNTAO',
  },
  {
    code: '370700',
    provinceEn: 'Shandong',
    hubPinyin: 'Weifang Shi, Shandong Sheng',
    hubEn: 'Weifang Municipality',
    cluster: 'Bohai Rim / Shandong Peninsula',
    categories: 'Tractors, diesel engines, grooved pipe fittings, PVC hoses, workwear/PPE',
    portLocode: 'CNTAO',
  },
  {
    code: '371300',
    provinceEn: 'Shandong',
    hubPinyin: 'Linyi Shi, Shandong Sheng',
    hubEn: 'Linyi Municipality',
    cluster: 'Bohai Rim / Shandong Peninsula',
    categories: 'Hand tools, plywood/OSB boards, abrasive wheels, PPE gloves',
    portLocode: 'CNTAO',
  },
  {
    code: '120116',
    provinceEn: 'Tianjin',
    hubPinyin: 'Binhai Xinqu, Tianjin Shi',
    hubEn: 'Tianjin - Binhai New Area',
    cluster: 'Bohai Rim / North China',
    categories: 'Bicycles, e-bikes, welded steel pipes, photovoltaic modules, industrial valves',
    portLocode: 'CNTXG',
  },
  {
    code: '130408',
    provinceEn: 'Hebei',
    hubPinyin: 'Yongnian Qu, Handan Shi, Hebei Sheng',
    hubEn: 'Handan - Yongnian District',
    cluster: 'Bohai Rim / North China',
    categories: 'Structural bolts, nuts, threaded rods, anchor fasteners',
    portLocode: 'CNTXG',
  },
  {
    code: '131125',
    provinceEn: 'Hebei',
    hubPinyin: 'Anping Xian, Hengshui Shi, Hebei Sheng',
    hubEn: 'Hengshui - Anping County',
    cluster: 'Bohai Rim / North China',
    categories: 'Stainless steel woven wire mesh, welded fencing, perforated metal filters',
    portLocode: 'CNTXG',
  },
  {
    code: '210200',
    provinceEn: 'Liaoning',
    hubPinyin: 'Dalian Shi, Liaoning Sheng',
    hubEn: 'Dalian Municipality',
    cluster: 'Northeast Industrial Belt',
    categories: '5-axis CNC machine tools, heavy bearings, industrial refrigeration, forged flanges',
    portLocode: 'CNDLC',
  },
  // Central & Western Export Manufacturing Hubs (34, 36, 41, 42, 50, 51)
  {
    code: '340100',
    provinceEn: 'Anhui',
    hubPinyin: 'Hefei Shi, Anhui Sheng',
    hubEn: 'Hefei Municipality',
    cluster: 'Central China / Wanjiang Belt',
    categories: 'Solar inverters, washing machines, display panels, smart EV components',
    portLocode: 'CNSHA',
  },
  {
    code: '360200',
    provinceEn: 'Jiangxi',
    hubPinyin: 'Jingdezhen Shi, Jiangxi Sheng',
    hubEn: 'Jingdezhen Municipality',
    cluster: 'Central China',
    categories: 'Artisanal & hotelware porcelain, advanced technical ceramics',
    portLocode: 'CNSHA',
  },
  {
    code: '410100',
    provinceEn: 'Henan',
    hubPinyin: 'Zhengzhou Shi, Henan Sheng',
    hubEn: 'Zhengzhou Municipality',
    cluster: 'Central Plains',
    categories: 'Smartphones, superhard diamond abrasives, mining/screening machinery, human hair wigs',
    portLocode: 'CNTAO',
  },
  {
    code: '420100',
    provinceEn: 'Hubei',
    hubPinyin: 'Wuhan Shi, Hubei Sheng',
    hubEn: 'Wuhan Municipality',
    cluster: 'Middle Yangtze',
    categories: 'Fiber-optic transceivers, laser cutting machines, nonwoven medical disposables, auto parts',
    portLocode: 'CNSHA',
  },
  {
    code: '500100',
    provinceEn: 'Chongqing',
    hubPinyin: 'Chongqing Shi',
    hubEn: 'Chongqing Municipality',
    cluster: 'Western China / China-Europe Rail Hub',
    categories: 'Portable generators, gasoline engines, motorcycles, notebooks, ATV/UTV',
    portLocode: 'CNCKG',
  },
  {
    code: '510100',
    provinceEn: 'Sichuan',
    hubPinyin: 'Chengdu Shi, Sichuan Sheng',
    hubEn: 'Chengdu Municipality',
    cluster: 'Western China / China-Europe Rail Hub',
    categories: "Projectors, medical imaging, women's footwear, optical components",
    portLocode: 'CNCKG',
  },
];

function diffDaysInclusive(startIso, endIso) {
  const s = Date.UTC(
    Number(startIso.slice(0, 4)),
    Number(startIso.slice(5, 7)) - 1,
    Number(startIso.slice(8, 10))
  );
  const e = Date.UTC(
    Number(endIso.slice(0, 4)),
    Number(endIso.slice(5, 7)) - 1,
    Number(endIso.slice(8, 10))
  );
  return Math.round((e - s) / 86_400_000) + 1;
}

function diffDaysBetween(earlierIso, laterIso) {
  const s = Date.UTC(
    Number(earlierIso.slice(0, 4)),
    Number(earlierIso.slice(5, 7)) - 1,
    Number(earlierIso.slice(8, 10))
  );
  const e = Date.UTC(
    Number(laterIso.slice(0, 4)),
    Number(laterIso.slice(5, 7)) - 1,
    Number(laterIso.slice(8, 10))
  );
  return Math.round((e - s) / 86_400_000);
}

function csvEscape(val) {
  const str = val === null || val === undefined ? '' : String(val);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCsv(headers, rows) {
  const lines = [headers.map(csvEscape).join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => csvEscape(row[h])).join(','));
  }
  return `${lines.join('\n')}\n`;
}

function getPlannerUrlForWindow(id) {
  if (id.startsWith('cny-')) {
    return 'https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner';
  }
  return 'https://tools.chinabrandpath.com/china-sea-freight-route';
}

function normalizeStatutoryCalendarYears(rawYears) {
  const normalized = {};
  if (!rawYears || typeof rawYears !== 'object') {
    return normalized;
  }
  for (const [yearKey, yearObj] of Object.entries(rawYears)) {
    const days = Array.isArray(yearObj?.days)
      ? yearObj.days.map((d) => ({
          name: toPureEnglishStatutoryDayName(d.name),
          date: d.date,
          isOffDay: Boolean(d.isOffDay),
        }))
      : [];
    normalized[yearKey] = {
      year: Number(yearObj?.year || yearKey),
      days,
    };
  }
  return normalized;
}

function syncHolidays() {
  const holidaysPath = findWorkbenchFile('cnHolidays.json');
  let raw = null;
  let syncMode = 'standalone-fallback';

  if (holidaysPath) {
    raw = JSON.parse(fs.readFileSync(holidaysPath, 'utf8'));
    syncMode = `workbench (${holidaysPath})`;
  } else {
    const existingJson = path.join(DATASETS_DIR, 'china-factory-holidays-2025-2028.json');
    if (fs.existsSync(existingJson)) {
      const parsed = JSON.parse(fs.readFileSync(existingJson, 'utf8'));
      raw = {
        source: parsed.upstreamStatutorySource || 'NateScarlet/holiday-cn',
        years: parsed.statutoryCalendarYears || {},
        factoryWindows: parsed.factoryWindows || FALLBACK_FACTORY_WINDOWS,
      };
      syncMode = 'local-dataset-snapshot';
    } else {
      raw = {
        source: 'NateScarlet/holiday-cn',
        years: {},
        factoryWindows: FALLBACK_FACTORY_WINDOWS,
      };
    }
  }

  const enrichedWindows = (raw.factoryWindows || FALLBACK_FACTORY_WINDOWS).map((w) => {
    const statutoryDays = diffDaysInclusive(w.statutoryStart, w.statutoryEnd);
    const effectiveStopDays = diffDaysInclusive(w.factoryStopStart, w.factoryResumeEnd);
    const cutoffLeadDaysBeforeStop = diffDaysBetween(w.recommendedShipCutoff, w.factoryStopStart);
    const plannerUrl = getPlannerUrlForWindow(w.id);
    const statutoryLabel = resolveWindowStatutoryLabel(w);
    return {
      id: w.id,
      nameEn: w.nameEn,
      statutoryLabel,
      statutoryStart: w.statutoryStart,
      statutoryEnd: w.statutoryEnd,
      statutoryDays,
      factoryStopStart: w.factoryStopStart,
      factoryResumeEnd: w.factoryResumeEnd,
      effectiveStopDays,
      recommendedShipCutoff: w.recommendedShipCutoff,
      cutoffLeadDaysBeforeStop,
      severity: w.severity,
      plannerUrl,
    };
  });

  const portClusterCutoffBuffers = [
    {
      clusterId: 'prd',
      clusterEn: 'Pearl River Delta / South China (Shenzhen Yantian, Shekou, Guangzhou Nansha)',
      locodes: ['CNYTN', 'CNSZX', 'CNNSA'],
      fclCyGateInDaysBeforeEtd: '3-4 days',
      lclCfsCutoffDaysBeforeEtd: '5-7 days',
      preCnyTruckingSurchargeWindow:
        'Starts 14-18 days before Lunar New Year as inter-provincial drayage drivers return inland',
    },
    {
      clusterId: 'yrd',
      clusterEn: 'Yangtze River Delta / East China (Shanghai Yangshan/Waigaoqiao, Ningbo-Zhoushan)',
      locodes: ['CNSHA', 'CNNGB'],
      fclCyGateInDaysBeforeEtd: '3-5 days',
      lclCfsCutoffDaysBeforeEtd: '5-7 days',
      preCnyTruckingSurchargeWindow:
        'Starts 12-16 days before Lunar New Year; dense pre-holiday blank-sailing roll risk',
    },
    {
      clusterId: 'bohai',
      clusterEn: 'Bohai Rim / North China (Qingdao, Tianjin Xingang, Dalian)',
      locodes: ['CNTAO', 'CNTXG', 'CNDLC'],
      fclCyGateInDaysBeforeEtd: '3-4 days',
      lclCfsCutoffDaysBeforeEtd: '5-6 days',
      preCnyTruckingSurchargeWindow:
        'Starts 12-15 days before Lunar New Year; winter fog port closures can add 24-48h buffer',
    },
    {
      clusterId: 'fujian_tw',
      clusterEn: 'Fujian Coast (Xiamen, Fuzhou Jiangyin)',
      locodes: ['CNXMN', 'CNFOC'],
      fclCyGateInDaysBeforeEtd: '2-4 days',
      lclCfsCutoffDaysBeforeEtd: '4-6 days',
      preCnyTruckingSurchargeWindow:
        'Starts 12-15 days before Lunar New Year; footwear/stone factories often stop assembly early',
    },
    {
      clusterId: 'sw_hainan_yangtze',
      clusterEn: 'Inland Yangtze River Feeder & Beibu Gulf (Chongqing, Wuhan, Nanjing via Shanghai; Qinzhou)',
      locodes: ['CNCKG', 'CNWUH', 'CNNKG', 'CNQZH'],
      fclCyGateInDaysBeforeEtd: '7-10 days (includes 3-5 day river barge feeder connection to CNSHA)',
      lclCfsCutoffDaysBeforeEtd: '8-12 days',
      preCnyTruckingSurchargeWindow:
        'Last feeder barges linking to pre-CNY mother vessels close 18-22 days before Lunar New Year',
    },
  ];

  const jsonPayload = {
    dataset: 'china-factory-holidays-2025-2028',
    version: DATASET_VERSION,
    lastUpdated: LAST_UPDATED,
    license: 'CC-BY-4.0',
    attribution: 'ChinaBrandPath Open Data (https://tools.chinabrandpath.com)',
    upstreamStatutorySource: raw.source || 'NateScarlet/holiday-cn',
    interactiveTools: {
      cny2027ShutdownPlanner:
        'https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner',
      seaFreightRoutePlanner: 'https://tools.chinabrandpath.com/china-sea-freight-route',
      containerLfdTracker: 'https://tools.chinabrandpath.com/container-lfd-tracker',
      groundTeamVerificationAndConsolidation: 'https://chinabrandpath.com/for-distributors/',
    },
    factoryWindows: enrichedWindows,
    portClusterCutoffBuffers,
    statutoryCalendarYears: normalizeStatutoryCalendarYears(raw.years),
  };

  fs.writeFileSync(
    path.join(DATASETS_DIR, 'china-factory-holidays-2025-2028.json'),
    `${JSON.stringify(jsonPayload, null, 2)}\n`,
    'utf8'
  );

  const csvRows = enrichedWindows.map((w) => ({
    id: w.id,
    name_en: w.nameEn,
    statutory_label: w.statutoryLabel,
    statutory_start: w.statutoryStart,
    statutory_end: w.statutoryEnd,
    statutory_days: w.statutoryDays,
    factory_stop_start: w.factoryStopStart,
    factory_resume_end: w.factoryResumeEnd,
    effective_stop_days: w.effectiveStopDays,
    recommended_ship_cutoff: w.recommendedShipCutoff,
    severity: w.severity,
    planner_url: w.plannerUrl,
  }));

  fs.writeFileSync(
    path.join(DATASETS_DIR, 'china-factory-holidays-2025-2028.csv'),
    toCsv(
      [
        'id',
        'name_en',
        'statutory_label',
        'statutory_start',
        'statutory_end',
        'statutory_days',
        'factory_stop_start',
        'factory_resume_end',
        'effective_stop_days',
        'recommended_ship_cutoff',
        'severity',
        'planner_url',
      ],
      csvRows
    ),
    'utf8'
  );

  const mdTableRows = enrichedWindows
    .map(
      (w) =>
        `| \`${w.id}\` | ${w.nameEn}<br>*(${w.statutoryLabel})* | ${w.statutoryStart} to ${w.statutoryEnd} (${w.statutoryDays}d) | **${w.factoryStopStart} to ${w.factoryResumeEnd}** (${w.effectiveStopDays}d) | **${w.recommendedShipCutoff}** | \`${w.severity}\` |`
    )
    .join('\n');

  const mdPortRows = portClusterCutoffBuffers
    .map(
      (p) =>
        `| **${p.clusterEn}** (\`${p.locodes.join('`, `')}\`) | ${p.fclCyGateInDaysBeforeEtd} | ${p.lclCfsCutoffDaysBeforeEtd} | ${p.preCnyTruckingSurchargeWindow} |`
    )
    .join('\n');

  const mdContent = `# China Factory Shutdown & Port Cutoff Windows (2025-2028)

> **Dataset ID:** \`china-factory-holidays-2025-2028\` · **Last Updated:** \`${LAST_UPDATED}\` · **License:** CC-BY-4.0  
> **Machine-Readable Formats:** [JSON](./china-factory-holidays-2025-2028.json) · [CSV](./china-factory-holidays-2025-2028.csv)  
> **Interactive Browser-Local Calculators:** [CNY 2027 Factory Shutdown Planner](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner) · [China Sea Freight Route & Transit Planner](https://tools.chinabrandpath.com/china-sea-freight-route)

Statutory Chinese public holidays announced by the State Council typically span **3 to 9 days**, whereas **real export factory floor shutdowns span 24 to 29+ days** during Chinese New Year (Spring Festival / *Chunjie*). Upstream sub-tier electroplating, anodizing, carton printing, and injection workshops stop taking new jobs **10-14 days before** Lunar New Year, and full assembly yield + AQL pass rates rarely stabilize until after the Lantern Festival (15th day of the first lunar month).

---

## Key 2026-2028 Operational Highlights

- **\`cny-2026\` (2026 Chinese New Year / *Chunjie*):** Statutory break \`2026-02-15\` to \`2026-02-23\`; effective factory shutdown \`2026-02-06\` to \`2026-03-04\` (27 days); recommended ship cutoff **\`2026-01-28\`**.
- **\`national-2026\` (2026 Golden Week / *Guoqing*):** Statutory break \`2026-10-01\` to \`2026-10-07\`; effective factory stop \`2026-09-30\` to \`2026-10-08\`; recommended Q4 holiday peak ship cutoff **\`2026-09-22\`**.
- **\`cny-2027-est\` (2027 Chinese New Year — Lunar New Year Feb 6, 2027):** Statutory window \`2027-02-05\` to \`2027-02-11\`; **effective factory stop \`2027-01-27\` to \`2027-02-22\` (27 days)**; **recommended pre-CNY ship cutoff \`2027-01-19\`**. Importers targeting Q1/Q2 2027 retail shelves should lock 30% PO deposits and golden samples no later than late November / early December 2026.
- **\`national-2027\` (2027 Golden Week / *Guoqing*):** Statutory break \`2027-10-01\` to \`2027-10-07\`; effective factory stop \`2027-09-30\` to \`2027-10-08\`; recommended ship cutoff **\`2027-09-22\`**.
- **\`cny-2028-est\` (2028 Chinese New Year — Lunar New Year Jan 26, 2028):** Early Lunar New Year cycle! Statutory window \`2028-01-25\` to \`2028-01-31\`; effective factory stop \`2028-01-16\` to \`2028-02-11\`; recommended ship cutoff **\`2028-01-08\`**.

---

## Complete Factory Shutdown & Ship Cutoff Table (2025-2028)

| Window ID | Holiday Event & Statutory Pinyin Label | Statutory Holiday | Effective Factory Stop - Resume | Recommended Ship Cutoff | Severity |
| :--- | :--- | :--- | :--- | :--- | :--- |
${mdTableRows}

---

## Port Cluster Cutoff Buffer Guidance (FCL CY vs. LCL CFS)

The \`recommendedShipCutoff\` dates above represent the latest safe **cargo-ready & passed-PSI** milestone at the factory gate so containers clear China export customs before carrier blank sailings and pre-holiday drayage shortages peak. Add extra lead time if consolidating LCL or shipping from inland Yangtze feeder ports:

| Export Port Cluster & Key UN/LOCODEs | FCL CY Gate-In Buffer (Before ETD) | LCL CFS Warehouse Cutoff (Before ETD) | Pre-CNY Drayage & Rollover Risk Window |
| :--- | :--- | :--- | :--- |
${mdPortRows}

### Operational Rules of Thumb for Importers

1. **Never approve a pre-CNY rush balance wire without physical PSI:** The final 7 days before \`factoryStopStart\` carry the highest defect and material-substitution rate of the entire year because temporary line workers have already departed and factories rush unfinished cartons to clear warehouse floor space. Always enforce an [ISO 2859-1 Level II AQL 2.5 Pre-Shipment Inspection](https://tools.chinabrandpath.com/aql-inspection-audit) at least **4-5 days before** \`recommendedShipCutoff\`.
2. **Buffer LCL and multi-brand consolidation by +5 days:** Less-than-Container-Load (LCL) CFS warehouses close consolidation cutoffs earlier than Full-Container-Load (FCL) terminals. Audit any suspiciously cheap pre-holiday LCL freight offer in the [LCL Quote & Port Fee Auditor](https://tools.chinabrandpath.com/lcl-quote-audit).
3. **Model backward from your target warehouse arrival date:** Enter your destination port, SKU lead time, and AQL buffer directly in the browser-local [CNY 2027 Factory Shutdown Planner](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner) and [China Sea Freight Route Planner](https://tools.chinabrandpath.com/china-sea-freight-route).
4. **Need multi-brand sample consolidation or on-the-ground pre-cutoff QC?** ChinaBrandPath operates as a verified Chinese SMB brand distribution platform with an on-the-ground China Ground Team. Explore verified export brands or request regional distributor verification via [ChinaBrandPath for Distributors](https://chinabrandpath.com/for-distributors/) and [Distributor Opportunities](https://chinabrandpath.com/distributor-opportunities/).
`;

  fs.writeFileSync(
    path.join(DATASETS_DIR, 'china-factory-holidays-2025-2028.md'),
    mdContent,
    'utf8'
  );

  return { syncMode, windowCount: enrichedWindows.length };
}

function syncUsccDatasets() {
  const adminPath = findWorkbenchFile('cnAdminCodes.json');
  let codesMap = {};
  let verifiedCount = 0;
  let syncMode = 'standalone-fallback';

  if (adminPath) {
    const parsed = JSON.parse(fs.readFileSync(adminPath, 'utf8'));
    codesMap = parsed.codes || {};
    verifiedCount = MANUFACTURING_HUB_SPECS.filter((s) => Boolean(codesMap[s.code])).length;
    syncMode = `workbench (${adminPath}, ${verifiedCount}/${MANUFACTURING_HUB_SPECS.length} hubs verified across ${Object.keys(codesMap).length} GB/T 2260 codes)`;
  }

  const rows = MANUFACTURING_HUB_SPECS.map((spec) => ({
    admin_code_6: spec.code,
    uscc_enterprise_prefix_8: `91${spec.code}`,
    province_en: spec.provinceEn,
    city_or_hub_pinyin: spec.hubPinyin,
    city_or_hub_en: spec.hubEn,
    export_cluster: spec.cluster,
    primary_export_categories: spec.categories,
    nearest_export_port_locode: spec.portLocode,
  }));

  fs.writeFileSync(
    path.join(DATASETS_DIR, 'china-uscc-province-Manufacturing-prefixes.csv'),
    toCsv(
      [
        'admin_code_6',
        'uscc_enterprise_prefix_8',
        'province_en',
        'city_or_hub_pinyin',
        'city_or_hub_en',
        'export_cluster',
        'primary_export_categories',
        'nearest_export_port_locode',
      ],
      rows
    ),
    'utf8'
  );

  const mdSampleRows = rows
    .slice(0, 28)
    .map(
      (r) =>
        `| \`${r.admin_code_6}\` | \`${r.uscc_enterprise_prefix_8}\` | ${r.city_or_hub_en} *(${r.city_or_hub_pinyin})* | ${r.export_cluster} | ${r.primary_export_categories} | \`${r.nearest_export_port_locode}\` |`
    )
    .join('\n');

  const guideMd = `# China 18-Digit USCC Verification Guide & 2026 Manufacturer Benchmark (GB 32100-2015)

> **Dataset & Guide:** \`china-uscc-verification-guide\` · **Last Updated:** \`${LAST_UPDATED}\` · **License:** CC-BY-4.0  
> **Companion CSV (54 Export Hubs):** [china-uscc-province-Manufacturing-prefixes.csv](./china-uscc-province-Manufacturing-prefixes.csv)  
> **Interactive Browser-Local Verifier:** [China Supplier 18-Digit USCC & Beneficiary Verifier](https://tools.chinabrandpath.com/china-supplier-verifier)  
> **Cited Empirical Study:** [2026 Chinese Export Brands Direct Manufacturer vs. OEM USCC Benchmark](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

Every legally registered enterprise in mainland China holds a unique **18-character Unified Social Credit Code (USCC / *Tongyi Shehui Xinyong Daima*)** governed by mandatory national standard **GB 32100-2015**. Unlike changeable English trade names on B2B marketplace storefronts or Proforma Invoices, the 18-digit USCC is cryptographically check-summed, permanently bound to a single legal entity (engraved onto its official red company chop, *Gongzhang*), and encodes **who registered the entity, its legal form, and the exact county/district where it is domiciled**.

---

## 1. Anatomy of an 18-Digit USCC (\`GB 32100-2015\`)

\`\`\`text
  9   1   4 4 0 3 0 0   M A 5 F K 8 2 P 3   X
 +-+ +-+ +-----------+ +-----------------+ +-+
  1   2      3 - 8            9 - 17       18
\`\`\`

| Digit Position | Field Name (English & Pinyin) | Key Values & Importer Due-Diligence Signal |
| :--- | :--- | :--- |
| **Digit 1** | Registration Authority (*Dengji Guanli Bumen*) | \`9\` = State Administration for Market Regulation (SAMR), covering commercial companies and factories.<br>\`1\` = Institutional; \`5\` = Social/Civil organization. |
| **Digit 2** | Entity Category (*Jigou Leibie*) | Under \`9\` (SAMR):<br>- **\`91\` = Enterprise (*Qiye*)** — Limited liability companies (*Youxian Zeren Gongsi*) and joint-stock companies (*Gufen Youxian Gongsi*). Standard for legitimate export manufacturers and brand owners.<br>- **\`92\` = Individual Industrial & Commercial Household (*Geti Gongshanghu*)** — Sole proprietorship workshop/stall. **High risk** if claiming ISO 9001 factory status or independent USD export tax rebate rights.<br>- **\`93\` = Farmers' Specialized Cooperative**. |
| **Digits 3-8** | 6-Digit Administrative Division (GB/T 2260) | Identifies the province (digits 3-4), prefecture/city (digits 5-6), and county/district (digits 7-8) of registration (e.g., \`440600\` Foshan, \`331000\` Taizhou, \`330782\` Yiwu). Compare against claimed plant location: an entity starting with \`91310101\` (Shanghai Huangpu CBD) claiming to own a 20,000 sq.m injection-molding plant without a registered manufacturing branch warrants immediate verification. |
| **Digits 9-17** | 9-Digit Subject / Organization Code (GB 11714) | Alphanumeric identifier derived from the legacy 9-character Organization Code. |
| **Digit 18** | **MOD 31 Check Digit (*Jiaoyanma*)** | Deterministic checksum across digits 1-17. Catches forged, mistyped, or altered Business License (*Yingye Zhizhao*) and official red chop (*Gongzhang*) numbers instantly offline. |

---

## 2. Exact MOD 31 Check-Digit Algorithm (GB 32100-2015)

1. **Base-31 Character Alphabet (31 characters, values \`0\`-\`30\`):**  
   Letters **\`I\`, \`O\`, \`Z\`, \`S\`, \`V\`** are **strictly forbidden** in a valid USCC (to prevent visual confusion with \`1\`, \`0\`, \`2\`, \`5\`, \`U\`). Any 18-character code containing \`I\`, \`O\`, \`Z\`, \`S\`, or \`V\` is automatically invalid.
   \`\`\`text
   0123456789ABCDEFGHJKLMNPQRTUWXY
   \`\`\`
2. **Positional Weights ($W_1 \\dots W_{17}$ where $W_i = 3^{i-1} \\bmod 31$):**
   \`\`\`text
   [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28]
   \`\`\`
3. **Checksum Formula:**
   $$R = \\left(\\sum_{i=1}^{17} C_i \\times W_i\\right) \\bmod 31, \\qquad V_{18} = (31 - R) \\bmod 31$$
   Map $V_{18}$ back into the 31-character alphabet above (\`0\` -> \`'0'\`, ..., \`30\` -> \`'Y'\`) and verify it equals Digit 18.

### Zero-Dependency JavaScript / TypeScript Reference Implementation

\`\`\`javascript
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
    if (val === -1) return { valid: false, reason: \`Invalid character at position \${i + 1}\` };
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
\`\`\`

> Run this check interactively—alongside Pinyin beneficiary bank-name matching and administrative division lookup—in the free browser-local [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier).

---

## 3. 2026 Empirical Benchmark: Direct Manufacturers vs. Asset-Light OEM Brand Firms

In our 2026 empirical registry audit of **1,190 Chinese export brands** (**1,089 verified mainland USCC entities**), cross-referencing SAMR business scope (*Jingying Fanwei*), registered industrial zoning, environmental/production filings, and social-insured headcount (*Shebao Canbao Renshu*):

| Verified Entity Classification | Count (n = 1,089 Verified USCCs) | Share | Operational Meaning for Overseas Distributors |
| :--- | :---: | :---: | :--- |
| **Direct Manufacturers** | **882** | **81.0%** | Entity or wholly-owned industrial subsidiary holds explicit **Direct Manufacturing / Production Scope** (*Shengchan / Zhizao / Jiagong*), industrial-zone domicile, and in-house production lines. Optimal for custom tooling, firmware/packaging localization, and stable multi-year spare-parts supply. |
| **Asset-Light OEM Brand Firms** | **207** | **19.0%** | Entity owns registered trademarks, industrial design/R&D, and export sales operations, while contracting mass assembly to specialized OEM plants. Viable **only** when the brand controls molds/QC; risky when an unbranded trading shell masquerades as the factory. |

- **Full methodology & cluster breakdown:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)
- **Key takeaway:** A valid \`91\` USCC proves legal existence, **not** factory floor ownership. Always pair the 6-digit administrative code check below with (1) exact **Direct Manufacturing / Production Scope** verification, (2) social-insured employee headcount (\`<5\` insured staff on a "500-worker factory" claim is a classic shell signal), and (3) live official red chop (*Gongzhang*) video or on-the-ground factory verification.

---

## 4. Top China Export Manufacturing 6-Digit Prefixes (Sample of 28 / 54 Hubs)

Full 54-hub table available in [\`china-uscc-province-Manufacturing-prefixes.csv\`](./china-uscc-province-Manufacturing-prefixes.csv) (extracted from GB/T 2260 administrative division codes in pure English & Pinyin).

| 6-Digit Admin Code | 8-Digit Enterprise USCC Prefix | Manufacturing Hub (English & Pinyin) | Regional Cluster | Primary Export Categories | Nearest Export Port |
| :---: | :---: | :--- | :--- | :--- | :---: |
${mdSampleRows}

---

## 5. Verification & Distribution Next Steps

- **Instant offline check:** Validate any Chinese supplier's 18-digit USCC, administrative city, and USD beneficiary Pinyin alignment in [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier).
- **Verified Chinese SMB brand distribution & on-the-ground verification:** ChinaBrandPath connects overseas importers and regional distributors directly with verified Chinese SMB brands backed by our China Ground Team (factory verification, multi-brand sample consolidation, AQL inspection, and FOB/CIF/DDP execution). Visit [ChinaBrandPath for Distributors](https://chinabrandpath.com/for-distributors/) or browse [Distributor Opportunities](https://chinabrandpath.com/distributor-opportunities/).
`;

  fs.writeFileSync(path.join(DATASETS_DIR, 'china-uscc-verification-guide.md'), guideMd, 'utf8');

  return { syncMode, hubCount: rows.length };
}

function main() {
  fs.mkdirSync(DATASETS_DIR, { recursive: true });
  const holidaySummary = syncHolidays();
  const usccSummary = syncUsccDatasets();

  console.log('[sync-from-workbench] Completed pure-English open-data generation:');
  console.log(`  - Holidays source: ${holidaySummary.syncMode} (${holidaySummary.windowCount} factoryWindows)`);
  console.log(`  - USCC admin codes source: ${usccSummary.syncMode} (${usccSummary.hubCount} manufacturing prefixes)`);
}

main();
