# 中国进口实操开放数据集与中英双语风控合同模板库

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [**简体中文**](./README.zh-cn.md)

[![进口商在线工作台](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=zh-cn)
[![合规中国品牌经销对接](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/zh-cn/for-distributors/)
[![数据集协议: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![脚本与合同模板: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](../LICENSE)
[![最后更新](https://img.shields.io/badge/Updated-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

面向全球海外进口商、区域品牌分销商、关务合规分析师及跨境供应链研发团队的**可溯源、机器可读公共开放数据集（`JSON` / `CSV` / `Markdown`）**与**可直接复制嵌入采购订单的中英双语（`EN/ZH`）履约防御合同模板库**。

由 **ChinaBrandPath** 持续维护：
- **[tools.chinabrandpath.com/?lang=zh-cn](https://tools.chinabrandpath.com/?lang=zh-cn)** — 免费、免登录、100% 浏览器本地运行的进口精算工作台（支持多 SKU **到岸总成本**测算、中国企业 18 位统一社会信用代码 USCC 离线校验、春节工厂停工倒排期、拼箱 LCL 目的港隐性杂费排雷、ISO 2859-1 AQL 抽检方案生成及跨境履约争议自救）。
- **[chinabrandpath.com/zh-cn/for-distributors/](https://chinabrandpath.com/zh-cn/for-distributors/)** — 由 **中国落地团队** 实地履约支撑的合规中国中小品牌海外经销平台（提供工厂实地尽调核验、多品牌试单合单寄样、装船前 AQL 验货及透明的 FOB/CIF/DDP 交付执行）。

---

## 快速启动：浏览器本地进口精算工具（简体中文）

[![多SKU到岸总成本计算器](https://img.shields.io/badge/精算器-多SKU到岸总成本-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=zh-cn)
[![2027春节停工倒排期规划器](https://img.shields.io/badge/排期器-2027春节工厂停工截关-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=zh-cn)
[![18位USCC信用码核验器](https://img.shields.io/badge/核验器-中国18位USCC与收款名校验-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=zh-cn)
[![美国Section 321取消测算](https://img.shields.io/badge/政策专页-美国Section_321免税取消测算-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=zh-cn)
[![墨西哥16% IVA与Pedimento测算](https://img.shields.io/badge/政策专页-墨西哥16%25_IVA与Pedimento抵扣-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=zh-cn)
[![已核验招募代理的中国品牌](https://img.shields.io/badge/品牌招商-已核验中国中小出口品牌-1e293b?style=for-the-badge)](https://chinabrandpath.com/zh-cn/distributor-opportunities/)

---

## 1. 开放数据集索引（`../datasets/`）

所有结构化数据集均采用 **CC-BY-4.0** 知识共享署名协议发布，并通过零外部依赖脚本 `npm run verify` 自动完成模式校验与字段对齐检查。

| 数据集领域 | 机器可读文件 | 技术说明文档（Markdown） | 核心覆盖范围与关键指标 |
| :--- | :--- | :--- | :--- |
| **中国出口工厂停工窗口与港口截关日历（2025–2028）** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [停工总表与港口截关缓冲指南](../datasets/china-factory-holidays-2025-2028.md) | 收录 `cny-2025` 至 `cny-2028-est` 共 14 个实操停工窗口，对比法定假期与**真实车间 27 天停产期**，明确 **2027 春节安全出运截关日（`2027-01-19`）** 及珠三角/长三角/环渤海整柜 FCL 与拼箱 LCL 入仓缓冲期。 |
| **中国 18 位 USCC 产业带前缀与 2026 制造主体实证基准** | [CSV（54 个核心制造带）](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [GB 32100-2015 校验指南](../datasets/china-uscc-verification-guide.md) | 完整解析强制性国标 **GB 32100-2015** 第 18 位 `MOD 31` 加权校验码算法，提供 54 个出口制造重镇 `91XXXXXX` 编码前缀（深圳、佛山、台州、义乌等），并附 **2026 年 1,190 个中国出口品牌注册主体实证基准**（`81.0%` 自产型工厂 vs. `19.0%` 轻资产委外 OEM 品牌）。 |
| **全球 10 大主力进口市场关税、进项税抵扣与小额免税规则（2026）** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [10 国关务矩阵与到岸成本公式](../datasets/tariff-de-minimis-10-markets-2026.md) | 涵盖 `US, MX, DE, GB, SA, IN, BR, JP, ID, RU` 十国海关完税价格基准（`FOB` vs. `CIF`）、B2B 进口增值税抵扣条件（揭示第三方包税 DDP 导致 10%–20% 进项税作废陷阱）、**美国取消中国原产商品 `$800` Section 321 免税**及**墨西哥 `16% IVA` 正式 `Pedimento` + `RFC` 规则**。 |

---

## 2. 中英双语（`EN/ZH`）中国采购风控合同模板（`../templates/`）

全部模板按 **MIT 协议**开源，提供严谨对等的**英文与简体中文法律条款**。在中国大陆境内申请诉前财产保全、向市场监管部门投诉或要求车间直接放行模具/执行抽检标准时，必须具备载明供应商 **18 位统一社会信用代码（USCC）** 并加盖实体 **单位公章（`Gongzhang`）** 的中文条款，方可免除法院指定翻译争议并直接产生执行约束力：

| # | 双语风控模板（`EN/ZH`） | 防范的典型跨境履约陷阱 | 配套在线精算工具（`?lang=zh-cn`） |
| :---: | :--- | :--- | :--- |
| **01** | [**定制模具及工装所有权归属、保管与无条件返还补充协议**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | 防范 OEM 工厂在后续订单突然涨价 20%–30% 时以“仅支付开模分摊费”为由扣留注塑/压铸模具；锁定买方 100% 唯一物权、不锈钢铆接资产铭牌、严禁串货代工及 **7 个工作日无条件放行逾期违约金**。 | [模具被扣防坑指南](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=zh-cn) · [经销与代工协议审查器](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=zh-cn) |
| **02** | [**装船前 ISO 2859-1 AQL 2.5 抽检合格暨封样毛重核验挂钩 70% 尾款条款**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | 防范大货暗中减配（纯铜电机换铜包铝、锂电芯虚标容量、ABS 壳体减薄）却仅凭摆拍外箱照片催收尾款；将 **70% T/T 尾款**硬性绑定于独立 **AQL 2.5 合格报告**与铅封确认样 **±1.5% 净重/毛重公差核验**。 | [AQL 抽样与缺陷计算器](https://tools.chinabrandpath.com/aql-inspection-audit?lang=zh-cn) · [中国落地团队装船前品控](https://chinabrandpath.com/zh-cn/for-distributors/) |
| **03** | [**拼箱海运（LCL）改按 FOB 交货暨目的港拆箱杂费封顶确认函**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | 防范 `$0–$25/CBM`（`$5/CBM`）低价/负运费 CIF 拼箱报价在目的港演变为 `$2,000+` 高额拆箱费（CFS、CISF、DDC、换单费 `D/O`）扣货勒索；强制改为 **FOB 中国起运港交货**或锁定目的港全部杂费美元硬上限。 | [拼箱报价与目的港杂费审计器](https://tools.chinabrandpath.com/lcl-quote-audit?lang=zh-cn) · [低价拼箱目的港高收陷阱解析](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=zh-cn) |
| **04** | [**防黑客篡改收款账户实时视频验章 SOP 暨定金失联 48 小时《民法典》催告函**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | 防范商业邮箱劫持（BEC）伪造相似域名将 70% 尾款诱导至无关境外空壳账户，以及支付 30% 定金后逾期失联；强制执行 **90 秒实时视频当面加盖实体公章核验**，并附援引 **《中华人民共和国民法典》第 509/563/577 条**的 5 个工作日限期退款催告函。 | [18位USCC与收款人拼音核验](https://tools.chinabrandpath.com/china-supplier-verifier?lang=zh-cn) · [定金逾期 48 小时分级自救台](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=zh-cn) |

---

## 3. 2026–2027 核心实证基准速览

### A. 2027 丁未年春节（`cny-2027-est`）工厂实际停工期与安全出运截关日
- **农历正月初一：** `2027-02-06`
- **预计法定放假窗口：** `2027-02-05` 至 `2027-02-11`（7 天）
- **出口制造工厂实际停产窗口：** **`2027-01-27` 至 `2027-02-22`（共 27 天）**
- **建议节前安全完检出运截关日：** **`2027-01-19`**（可在 [2027 春节停工倒排期规划器](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=zh-cn) 中按目的港航程倒推下单定金日与验货日）

### B. 2026 中国出口品牌 USCC 工商主体实证基准（样本量 `n = 1,190` 个品牌 / `1,089` 个已核验大陆 USCC）
- **81.0%（`882 / 1,089`）自产型制造品牌：** 工商经营范围明确具备生产/制造/加工许可、注册于工业园区并拥有自有产线。
- **19.0%（`207 / 1,089`）轻资产委外 OEM 品牌企业：** 持有核心注册商标、工业设计与研发体系，将批量组装委托专业代工厂完成。
- **完整实证研究报告：** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. 2026 跨境小额免税取消与进口增值税（VAT / IVA）抵扣关键变化
- **美国（`US`）：** 针对中国大陆及香港原产（`CN`/`HK`）商品**全面取消 Section 321（`$800 USD`）小额免税待遇**；所有商业包裹与海空运货物自 `$0` 起按 `FOB` 完税价格全额征收 10 位 HTSUS 基础关税 + 301 条款关税 + 适用对等/IEEPA 关税及正式报关 `MPF` 规费。
- **墨西哥（`MX`）：** 墨西哥 B2B 进口商**仅在使用自身税号 `RFC` 与进口商名录资质（`Padrón de Importadores`）正式申报 `Pedimento A1` 报关单时**，方可全额抵扣 **`16% 进口增值税（IVA）`** 并开具合规 `CFDI` 销售发票；走灰色双清包税渠道将导致 16% 进项税彻底沉淀为净成本。
- **全球 9 国第三方包税 DDP 进项税陷阱（`DE, GB, SA, IN, BR, JP, ID, RU, MX`）：** 除美国无联邦进口增值税外，其余 9 大市场（10%–20% 进口增值税）正规注册经销商只有以自身税号（`EORI`、`GB EORI` PVA、`RFC`、`IEC+GSTIN`、沙特 `CR`、日本实质进口商 `ACP/IOR`、印尼 `NIB/PKP`、俄罗斯 `ОСНО ДТ`）清关才能全额抵扣进项税。

---

## 4. 开发者调用与本地自动化校验

仅需 **Node.js ≥ 18**（零第三方 `npm` 运行时依赖）。

```bash
# 1. 重新同步节假日停工窗口与 GB/T 2260 出口制造产业带前缀
npm run sync

# 2. 校验全部 JSON 结构、RFC-4180 CSV 行列完整性、11 语种 README 及合规用词红线
npm run verify
```

### Node.js（ESM）直接读取示例

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`2027 春节建议安全截关日: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const mx = markets.markets.find((m) => m.countryCode === 'MX');
console.log(`${mx.countryName}: ${mx.standardVatGstPct}% IVA (${mx.customsValuationBase} 计税基准)`);
```

---

## 5. 更新机制、隐私准则与中国落地团队履约衔接

- **更新频率：** 工厂停工与港口截关日历于每年 11–12 月国务院办公厅发布次年节假日安排后即刻更新，并滚动维护未来 24 个月农历窗口预测（`-est`）；10 国关税与小额免税矩阵按季度及重大海关新规实时修订。
- **隐私红线与线下履约：** 本仓库绝不公开任何非脱敏私人信息或未经核验的外部工厂名录。如需由 **ChinaBrandPath 中国落地团队** 协助完成中国品牌与工厂实地核验、多品牌小批量合单寄样、装船前 AQL 验货或对接合规中国品牌区域经销授权，请访问 [chinabrandpath.com/zh-cn/for-distributors/](https://chinabrandpath.com/zh-cn/for-distributors/) 或浏览 [全球区域经销招商机会](https://chinabrandpath.com/zh-cn/distributor-opportunities/)。

---

## 6. 学术与工程引用格式（Citation）

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Retrieved from https://tools.chinabrandpath.com/?lang=zh-cn and https://chinabrandpath.com/zh-cn/for-distributors/
