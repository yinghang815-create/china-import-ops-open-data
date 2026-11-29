# البيانات المفتوحة لعمليات الاستيراد من الصين ونماذج الحماية التعاقدية ثنائية اللغة

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [**العربية**](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![منصة أدوات المستوردين](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=ar)
[![توزيع العلامات التجارية الموثقة](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/ar/for-distributors/)
[![ترخيص البيانات: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![الكود والنماذج: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](../LICENSE)
[![آخر تحديث](https://img.shields.io/badge/Updated-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

مجموعات بيانات عامة، موثقة المصادر وقابلة للقراءة الآلية (`JSON` / `CSV` / `Markdown`) مع **نماذج حماية تعاقدية وتشغيلية ثنائية اللغة (الإنجليزية والصينية `EN/ZH`) جاهزة للنسخ واللصق**، مصممة خصيصاً للمستوردين التجاريين، والوكلاء والموزعين الإقليميين في السعودية والخليج والشرق الأوسط وشمال أفريقيا، ومحللي الجمارك ومطوري أنظمة سلاسل الإمداد المستوردين من الصين القارية.

تُدار وتُحدَّث بواسطة **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=ar](https://tools.chinabrandpath.com/?lang=ar)** — منصة أدوات مجانية بالكامل، بدون تسجيل دخول وتعمل محلياً بنسبة 100% داخل متصفحك (حساب **التكلفة الواصلة الحقيقية** لعدة أصناف SKU، التحقق من الرمز الائتماني الصيني الموحد USCC المكون من 18 رقماً، التخطيط العكسي لإغلاقات رأس السنة الصينية CNY، تدقيق رسوم الشحن الجزئي LCL، حساب عينات الفحص ISO 2859-1 AQL، ومعالجة تعثر الموردين).
- **[chinabrandpath.com/ar/for-distributors/](https://chinabrandpath.com/ar/for-distributors/)** — منصة لتوزيع العلامات التجارية الصينية الموثقة مدعومة من **فريقنا الميداني في الصين** (التحقق الميداني من المصانع، تجميع العينات من عدة علامات تجارية، فحص الجودة AQL قبل الشحن، وتنفيذ الشحن بشفافية وفق شروط FOB/CIF/DDP).

---

## تشغيل سريع: حاسبات الاستيراد المحلية في المتصفح (العربية)

[![حاسبة التكلفة الواصلة](https://img.shields.io/badge/Calculator-Multi--SKU_Landed_Cost-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=ar)
[![مخطط إغلاق رأس السنة الصينية 2027](https://img.shields.io/badge/Planner-CNY_2027_Shutdown-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ar)
[![مدقق رمز USCC الصيني](https://img.shields.io/badge/Verifier-18--Digit_China_USCC-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ar)
[![محاكي إلغاء القسم 321 الأمريكي](https://img.shields.io/badge/Scenario-US_Section_321_Removal-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=ar)
[![حاسبة ضريبة القيمة المضافة 16% في المكسيك](https://img.shields.io/badge/Scenario-Mexico_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=ar)
[![فرص توزيع العلامات الصينية الموثقة](https://img.shields.io/badge/Distribution-Verified_Chinese_SMB_Brands-1e293b?style=for-the-badge)](https://chinabrandpath.com/ar/distributor-opportunities/)

---

## 1. فهرس مجموعات البيانات المفتوحة (`../datasets/`)

جميع مجموعات البيانات المنظمة منشورة بموجب رخصة **CC-BY-4.0** ويتم التحقق من سلامتها آلياً عبر الأمر `npm run verify` دون أي حزم خارجية.

| مجال البيانات | الملفات المقروءة آلياً | الدليل التفصيلي (Markdown) | نطاق التغطية وأبرز المؤشرات |
| :--- | :--- | :--- | :--- |
| **عطلات المصانع الصينية ومواعيد إغلاق الموانئ (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [جدول الإغلاقات وهوامش الموانئ](../datasets/china-factory-holidays-2025-2028.md) | 14 نافذة تشغيلية لتوقف المصانع (`cny-2025` حتى `cny-2028-est`)، الفرق بين الإجازة الرسمية و**التوقف الفعلي لخطوط الإنتاج لمدة 27 يوماً**، **الموعد النهائي الآمن للشحن قبل CNY 2027 (`2027-01-19`)**، وهوامش FCL/LCL للموانئ الصينية. |
| **بادئات رمز USCC الصيني المكون من 18 رقماً ومعيار المصنعين لعام 2026** | [CSV (54 مركزاً صناعياً)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [دليل التحقق وفق معيار GB 32100-2015](../datasets/china-uscc-verification-guide.md) | خوارزمية رقم التحقق `MOD 31` (**GB 32100-2015**)، و54 بادئة صناعية `91XXXXXX` (`Shenzhen`، `Foshan`، `Taizhou`، `Yiwu`)، و**دراسة 2026 المرجعية على 1,190 علامة تصدير صينية** (`81.0%` مصانع مباشرة مقابل `19.0%` علامات OEM خفيفة الأصول). |
| **الرسوم الجمركية واسترداد ضريبة القيمة المضافة وحدود الإعفاء في 10 أسواق (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [مصفوفة الأسواق العشرة والمعادلات](../datasets/tariff-de-minimis-10-markets-2026.md) | أساس التقييم الجمركي (`FOB` مقابل `CIF`) في `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`، استرداد ضريبة القيمة المضافة للشركات (`15% ZATCA` عبر `FASAH` والسجل التجاري في السعودية)، **إلغاء إعفاء `$800` القسم 321 الأمريكي**، و**قواعد `16% IVA` و`Pedimento` و`RFC` في المكسيك**. |

---

## 2. نماذج الحماية التعاقدية ثنائية اللغة (`EN/ZH`) للاستيراد من الصين (`../templates/`)

ملاحق عقود، وبنود أوامر شراء (PO)، وإجراءات تشغيل قياسية مكتوبة باللغتين **الإنجليزية والصينية المبسطة** بموجب رخصة **MIT**. تتطلب المحاكم الشعبية في الصين القارية والجهات الرقابية ومديرو المصانع نصاً قانونياً باللغة الصينية المبسطة مرتبطاً بـ **رمز USCC المكون من 18 رقماً** وممهوراً بـ **الختم الرسمي الأحمر للشركة (`Gongzhang`)** لضمان النفاذ القضائي الفوري دون نزاعات ترجمة:

| # | النموذج ثنائي اللغة (`EN/ZH`) | المخاطر التشغيلية التي يمنعها | الأداة التفاعلية المرتبطة (`?lang=ar`) |
| :---: | :--- | :--- | :--- |
| **01** | [**ملحق ملكية القوالب والمعدات المخصصة وإخلاء الطرف**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | يمنع احتجاز مصانع OEM لقوالب الحقن الممولة من المشتري عند رفع الأسعار بنسبة 20%–30%؛ يثبّت ملكية المشتري بنسبة 100%، ولوحة تعريف فولاذية مبرشمة، وعدم المنافسة، و**التسليم غير المشروط خلال 7 أيام عمل مع غرامة تأخير يومية**. | [دليل احتجاز القوالب](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=ar) · [مدقق عقود التوزيع والتصنيع](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=ar) |
| **02** | [**بند ربط دفعة الرصيد 70% باجتياز فحص AQL 2.5 ومطابقة وزن العينة المعتمدة**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | يمنع الغش الصامت في الخامات الداخلية (استبدال النحاس بالألمنيوم المطلي أو تقليل سعة البطاريات وسماكة البلاستيك) خلف صور الكراتين؛ يربط تحويل **الرصيد المتبقي 70% T/T** بتقرير **ISO 2859-1 المستوى الثاني AQL 2.5 ناجح** وتطابق الوزن ضمن **±1.5%**. | [حاسبة عينات الفحص AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=ar) · [فحص الجودة عبر فريقنا في الصين](https://chinabrandpath.com/ar/for-distributors/) |
| **03** | [**تأكيد تحويل الشحن الجزئي LCL إلى FOB وتحديد سقف رسوم ميناء الوصول**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | يمنع عروض الشحن البحري CIF LCL المضللة بسعر `$0–$25/CBM` (`$5/CBM`) التي تتحول عند الوصول إلى جدة أو الدمام أو جبل علي إلى رسوم تفريغ CFS وCISF وإذن تسليم `D/O` تتجاوز `$2,000`؛ يحوّل الشرط إلى **FOB ميناء صيني** أو يفرض سقفاً مالياً ملزماً. | [مدقق عروض شحن LCL](https://tools.chinabrandpath.com/lcl-quote-audit?lang=ar) · [فخ رسوم موانئ LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=ar) |
| **04** | [**بروتوكول الفيديو المباشر بالختم الأحمر ضد احتيال BEC وإنذار استرداد العربون خلال 48 ساعة**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | يحمي من اختراق البريد الإلكتروني (BEC) لتحويل دفعة 70% إلى حسابات وهمية خارجية، ومن انقطاع تواصل المورد بعد استلام عربون 30%؛ يفرض **مكالمة فيديو مباشرة لمدة 90 ثانية للختم الحي بـ `Gongzhang`** وإنذاراً رسمياً بموجب **المواد 509/577 من القانون المدني الصيني**. | [مدقق رمز USCC والمستفيد](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ar) · [خطة إنقاذ العربون خلال 48 ساعة](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=ar) |

---

## 3. المؤشرات المرجعية الرئيسية لعامي 2026–2027

### أ. رأس السنة الصينية 2027 (`cny-2027-est`): فترة التوقف الفعلي والموعد النهائي للشحن
- **يوم رأس السنة القمرية الصينية:** `2027-02-06`
- **العطلة الرسمية المقدرة:** من `2027-02-05` إلى `2027-02-11` (7 أيام)
- **التوقف الفعلي لمصانع التصدير:** **من `2027-01-27` إلى `2027-02-22` (27 يوماً)**
- **الموعد النهائي الآمن الموصى به للشحن قبل CNY:** **`2027-01-19`** (خطط لمواعيد أوامر الشراء والفحص عكسياً عبر [مخطط إغلاق المصانع CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ar))

### ب. دراسة 2026 المرجعية لسجل USCC للعلامات التصديرية الصينية (`1,190` علامة / `1,089` رمز USCC موثق)
- **81.0% (`882 / 1,089`) مصانع مباشرة:** تمتلك نشاطاً صناعياً وإنتاجياً مسجلاً رسمياً لدى SAMR، ومقراً في منطقة صناعية، وخطوط إنتاج داخلية.
- **19.0% (`207 / 1,089`) شركات علامات تجارية خفيفة الأصول (OEM):** تمتلك العلامة التجارية والبحث والتطوير بينما تتعاقد مع مصانع OEM متخصصة للتجميع الكمي.
- **المصدر البحثي المعتمد:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### ج. التحولات الجمركية والضريبية لعام 2026 (السعودية، الولايات المتحدة، المكسيك)
- **المملكة العربية السعودية (`SA`):** حد الإعفاء التجاري `0 ريال سعودي`؛ تُسترد **ضريبة القيمة المضافة 15% لدى هيئة الزكاة والضريبة والجمارك (`ZATCA`)** فقط عند التخليص الرسمي عبر منصة **`FASAH`** باسم السجل التجاري (`CR`) للمستورد السعودي، مع إلزامية شهادة مطابقة الإرسالية **`SABER SCoC`** ووسم بلد المنشأ الدائم غير القابل للإزالة (`Made in China`).
- **الولايات المتحدة (`US`):** **إلغاء الإعفاء الجمركي القسم 321 (`$800 USD`) للبضائع ذات المنشأ الصيني وهونغ كونغ (`CN`/`HK`)**؛ تُحتسب رسوم HTSUS + القسم 301 + الرسوم المتبادلة/IEEPA بدءاً من `$0` على أساس قيمة `FOB`.
- **المكسيك (`MX`):** لا يمكن للمستورد التجاري استرداد ضريبة **`16% IVA`** إلا عند التخليص الرسمي ببيان **`Pedimento A1`** تحت رقمه الضريبي **`RFC`** وسجل المستوردين (`Padrón de Importadores`).

---

## 4. استخدام المطورين والتحقق الآلي

يتطلب **Node.js ≥ 18** (بدون أي حزم تشغيل خارجية من `npm`).

```bash
# 1. إعادة مزامنة نوافذ عطلات المصانع وبادئات المناطق الصناعية GB/T 2260
npm run sync

# 2. التحقق من مخططات JSON وسلامة ملفات CSV (RFC-4180) وملفات README بـ 11 لغة
npm run verify
```

### مثال سريع للاستخدام البرمجي (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`CNY 2027 ship cutoff: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const sa = markets.markets.find((m) => m.countryCode === 'SA');
console.log(`${sa.countryName}: ${sa.standardVatGstPct}% VAT (${sa.customsValuationBase} base)`);
```

---

## 5. الحوكمة والخصوصية والتنفيذ الميداني في الصين

- **دورية التحديث:** يُراجع تقويم إغلاقات المصانع والموانئ سنوياً في نوفمبر/ديسمبر فور صدور جدول العطلات الرسمية عن مجلس الدولة الصيني مع تقديرات قمرية لـ 24 شهراً قادماً (`-est`)، وتُحدَّث مصفوفة الأسواق العشرة فصلياً.
- **الخصوصية والتنفيذ على الأرض:** لا ينشر هذا المستودع أي بيانات شخصية خاصة أو قوائم مصانع غير موثقة. لطلب التحقق الميداني من المصانع، أو تجميع العينات متعددة العلامات، أو فحص الجودة AQL قبل الشحن، أو الحصول على حقوق توزيع علامات صينية موثقة عبر **فريقنا الميداني في الصين**، تفضل بزيارة [chinabrandpath.com/ar/for-distributors/](https://chinabrandpath.com/ar/for-distributors/) أو استعرض [فرص الموزعين المعتمدة](https://chinabrandpath.com/ar/distributor-opportunities/).

---

## 6. الاقتباس والإسناد العلمي

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Retrieved from https://tools.chinabrandpath.com/?lang=ar and https://chinabrandpath.com/ar/for-distributors/
