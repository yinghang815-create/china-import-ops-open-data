# Открытые данные по импорту из Китая и двуязычные шаблоны контрактной защиты

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [**Русский**](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Рабочий стол импортёра](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=ru)
[![Дистрибуция проверенных брендов](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/ru/for-distributors/)
[![Лицензия данных: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Код и шаблоны: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](../LICENSE)
[![Обновлено](https://img.shields.io/badge/Updated-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Публичные машиночитаемые наборы данных с указанием первоисточников (`JSON` / `CSV` / `Markdown`) и готовые к вставке в контракты **двуязычные англо-китайские (`EN/ZH`) шаблоны юридической и операционной защиты** для B2B-импортёров, региональных дистрибьюторов, специалистов ВЭД и разработчиков логистических систем, работающих с поставщиками из материкового Китая.

Поддерживается **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=ru](https://tools.chinabrandpath.com/?lang=ru)** — бесплатный браузерный рабочий стол импортёра без регистрации и передачи коммерческих данных на сервер (расчёт полной себестоимости поставок multi-SKU, проверка 18-значного кода USCC китайских юрлиц, обратное планирование отгрузок перед Китайским Новым годом / CNY, аудит ставок сборного груза LCL, расчёт выборки ISO 2859-1 AQL и разбор споров с фабриками).
- **[chinabrandpath.com/ru/for-distributors/](https://chinabrandpath.com/ru/for-distributors/)** — платформа дистрибуции проверенных китайских брендов при поддержке нашей **Команды в Китае** (выездная верификация фабрик, консолидация образцов от нескольких брендов, предотгрузочная инспекция качества AQL и прозрачная отгрузка на условиях FOB/CIF/DDP).

---

## Быстрый запуск: браузерные калькуляторы для ВЭД (Русский)

[![Калькулятор себестоимости импорта](https://img.shields.io/badge/Calculator-Multi--SKU_Landed_Cost-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=ru)
[![Планировщик остановки фабрик CNY 2027](https://img.shields.io/badge/Planner-CNY_2027_Shutdown-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ru)
[![Проверка 18-значного USCC КНР](https://img.shields.io/badge/Verifier-18--Digit_China_USCC-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ru)
[![Симулятор отмены Section 321 в США](https://img.shields.io/badge/Scenario-US_Section_321_Removal-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=ru)
[![Калькулятор Мексики 16% IVA Pedimento](https://img.shields.io/badge/Scenario-Mexico_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=ru)
[![Проверенные бренды КНР](https://img.shields.io/badge/Distribution-Verified_Chinese_SMB_Brands-1e293b?style=for-the-badge)](https://chinabrandpath.com/ru/distributor-opportunities/)

---

## 1. Каталог открытых наборов данных (`../datasets/`)

Все структурированные датасеты публикуются под лицензией **CC-BY-4.0** и автоматически проверяются скриптом `npm run verify` без внешних зависимостей.

| Тематика набора данных | Машиночитаемые файлы | Подробное руководство | Ключевой охват и метрики |
| :--- | :--- | :--- | :--- |
| **График остановки фабрик КНР и портовые cut-off (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Таблица и буферы портов](../datasets/china-factory-holidays-2025-2028.md) | 14 окон остановки производств (`cny-2025` — `cny-2028-est`), официальные выходные Госсовета КНР против **реального простоя цехов на 27 дней**, **безопасный дедлайн отгрузки перед CNY 2027 (`2027-01-19`)** и буферы FCL/LCL по портам. |
| **Префиксы 18-значного кода USCC и бенчмарк производителей 2026** | [CSV (54 кластера)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [Руководство по стандарту GB 32100-2015](../datasets/china-uscc-verification-guide.md) | Алгоритм контрольного разряда `MOD 31` (**GB 32100-2015**), 54 промышленных префикса `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`) и **исследование 1 190 экспортных брендов КНР 2026 года** (`81.0%` прямых заводов против `19.0%` asset-light OEM-брендов). |
| **Пошлины, вычет импортного НДС и пороги De Minimis на 10 рынках (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [Матрица 10 рынков и формулы](../datasets/tariff-de-minimis-10-markets-2026.md) | Таможенная база (`FOB` и `CIF`) для `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, условия вычета входного НДС (`20% НДС` по белой `ДТ` ФТС против серого карго), **отмена порога Section 321 ($800) в США** и **правила Мексики `16% IVA` `Pedimento` `RFC`**. |

---

## 2. Двуязычные (`EN/ZH`) шаблоны защиты контрактов при импорте из КНР (`../templates/`)

Дополнительные соглашения, оговорки к заказам на поставку (PO) и регламенты безопасности на **английском и упрощённом китайском языках** под лицензией **MIT**. Для прямого принятия документов народными судами КНР, обеспечительного ареста счетов и исполнения в цехе необходим китайский юридический текст с указанием **18-значного кода USCC** и оттиском **круглой красной печати компании (`Gongzhang`)**:

| # | Двуязычный шаблон (`EN/ZH`) | Предотвращаемый операционный риск | Связанный инструмент (`?lang=ru`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Допсоглашение о праве собственности и безусловном возврате пресс-форм**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | Защищает от удержания пресс-форм OEM-заводом при повышении отпускных цен на 20%–30%; закрепляет 100% титул покупателя, клёпаный стальной шильдик, запрет левого литья и **выдачу оснастки за 7 рабочих дней под ежедневную неустойку**. | [Гид по удержанию пресс-форм](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=ru) · [Аудитор дистрибьюторских договоров](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=ru) |
| **02** | [**Оговорка об оплате 70% баланса после инспекции AQL 2.5 и сверки веса эталона**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Исключает скрытое удешевление начинки в серии (омеднённый алюминий вместо меди, заниженная ёмкость ячеек, тонкий пластик корпуса); привязывает **оплату 70% T/T** к отчёту **ISO 2859-1 Level II AQL 2.5 PASSED** и допуску веса **±1.5%** к опломбированному образцу. | [Калькулятор выборки AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=ru) · [Инспекция QC Командой в Китае](https://chinabrandpath.com/ru/for-distributors/) |
| **03** | [**Подтверждение перехода LCL на FOB и жёсткого лимита сборов в порту назначения**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Пресекает хищнические ставки морского фрахта CIF LCL по `$0–$25/CBM` (`$5/CBM`), оборачивающиеся счетами на `$2,000+` за растарку CFS, CISF, DDC и выдачу релиз-ордера `D/O`; переводит поставку на **FOB порт КНР** либо фиксирует потолок расходов. | [Аудитор LCL-котировок](https://tools.chinabrandpath.com/lcl-quote-audit?lang=ru) · [Ловушка портовых сборов LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=ru) |
| **04** | [**SOP видеоверификации с красной печатью против BEC и претензия по возврату аванса за 48ч**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Защищает от подмены реквизитов взломанной почты (BEC) перед переводом 70% баланса и исчезновения поставщика после аванса 30%; вводит **90-секундный видеозвонок с живым штампом `Gongzhang`** и досудебную претензию по **ст. 509/577 Гражданского кодекса КНР**. | [Проверка USCC и бенефициара](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ru) · [Экстренный разбор споров 48ч](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=ru) |

---

## 3. Ключевые ориентиры 2026–2027 годов

### А. Китайский Новый год 2027 (`cny-2027-est`): реальный простой фабрик и cut-off отгрузки
- **Дата Лунного Нового года:** `2027-02-06`
- **Официальные праздничные дни:** с `2027-02-05` по `2027-02-11` (7 дней)
- **Фактическая остановка экспортных фабрик:** **с `2027-01-27` по `2027-02-22` (27 дней)**
- **Рекомендуемый безопасный cut-off отгрузки до CNY:** **`2027-01-19`** (рассчитайте обратный график размещения заказа и приёмки в [Планировщике CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ru))

### Б. Бенчмарк реестра USCC китайских экспортных брендов 2026 (`n = 1 190` брендов / `1 089` проверенных USCC)
- **81.0% (`882 / 1 089`) Прямые заводы-изготовители:** Имеют подтверждённый производственный профиль в реестре SAMR, регистрацию в промзоне и собственные сборочные линии.
- **19.0% (`207 / 1 089`) Asset-light OEM-бренды:** Владеют товарными знаками и R&D, размещая серийную сборку на профильных контрактных заводах.
- **Полное исследование:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### В. Таможенные изменения 2026 года: De Minimis и вычет входного НДС (РФ/ЕАЭС, США, Мексика)
- **Россия / ЕАЭС (`RU`):** Порог беспошлинного коммерческого B2B-ввоза равен `0 €`; **вычет 20% ввозного НДС** для компаний на ОСНО и легальная продажа на маркетплейсах/в рознице возможны **только при «белой» таможенной очистке по официальной грузовой декларации ФТС (`ДТ`)** с постановкой контракта на учёт в банке (`УНК` от 3 млн руб.), сертификацией **`ЕАС`** и предварительным нанесением кодов **`Честный ЗНАК`** (при сером «карго» вычет НДС равен нулю).
- **США (`US`):** Полная **отмена беспошлинного порога Section 321 (`$800 USD`) для товаров происхождения КНР и Гонконга (`CN`/`HK`)**; пошлины HTSUS + Section 301 + взаимные тарифы начисляются с `$0` от базы `FOB`.
- **Мексика (`MX`):** Вычет **`16% IVA`** при импорте доступен исключительно при официальном оформлении декларации **`Pedimento A1`** на собственный налоговый номер **`RFC`** и реестр `Padrón de Importadores`.

---

## 4. Использование разработчиками и проверка целостности

Требуется **Node.js ≥ 18** (ноль внешних `npm`-зависимостей).

```bash
# 1. Синхронизировать окна праздников КНР и производственные префиксы GB/T 2260
npm run sync

# 2. Проверить JSON-схемы, целостность CSV по RFC-4180, README на 11 языках и редакционные правила
npm run verify
```

### Пример подключения в коде (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`Дедлайн отгрузки до CNY 2027: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const ru = markets.markets.find((m) => m.countryCode === 'RU');
console.log(`${ru.countryName}: ${ru.standardVatGstPct}% НДС (база ${ru.customsValuationBase})`);
```

---

## 5. Регламент обновлений, конфиденциальность и работа Команды в Китае

- **График обновлений:** Календарь простоев фабрик и портовых cut-off обновляется ежегодно в ноябре–декабре после публикации графика выходных Канцелярией Госсовета КНР с 24-месячным лунным прогнозом (`-est`). Тарифная матрица 10 рынков актуализируется ежеквартально.
- **Конфиденциальность и сопровождение в КНР:** Репозиторий никогда не публикует закрытые персональные данные или непроверенные списки контактов. Для выездной проверки заводов, консолидации образцов от нескольких брендов, маркировки `ЕАС` / `Честный ЗНАК` на складе в КНР, предотгрузочной инспекции AQL или подключения к дистрибуции проверенных китайских брендов с нашей **Командой в Китае** перейдите на [chinabrandpath.com/ru/for-distributors/](https://chinabrandpath.com/ru/for-distributors/) или изучите [открытые дистрибьюторские предложения](https://chinabrandpath.com/ru/distributor-opportunities/).

---

## 6. Цитирование

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Доступно на https://tools.chinabrandpath.com/?lang=ru и https://chinabrandpath.com/ru/for-distributors/
