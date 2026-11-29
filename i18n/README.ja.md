# 中国輸入オペレーション公開データ ＆ 英中バイリンガル契約防衛テンプレート集

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [**日本語**](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![輸入実務ワークベンチ](https://img.shields.io/badge/Live_Workbench-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=ja)
[![審査済み中国ブランド代理](https://img.shields.io/badge/Brand_Distribution-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/ja/for-distributors/)
[![データライセンス: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![コード＆テンプレート: MIT](https://img.shields.io/badge/Code_%26_Templates-MIT-10b981?style=flat-square)](../LICENSE)
[![最終更新日](https://img.shields.io/badge/Updated-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

中国本土からの製品調達・ブランド輸入を行う海外輸入商社、地域ディストリビューター、通関・貿易実務担当者、およびサプライチェーン開発者向けの**出典明記・機械可読オープンデータ（`JSON` / `CSV` / `Markdown`）**と、発注書（PO）にそのまま貼り付けて使える**英中バイリンガル（`EN/ZH`）実務防衛テンプレート集**です。

運営・メンテナンス：**ChinaBrandPath**
- **[tools.chinabrandpath.com/?lang=ja](https://tools.chinabrandpath.com/?lang=ja)** — 無料・ログイン不要・100%ブラウザ内ローカル処理の輸入実務ワークベンチ（複数SKUの**総着地コスト**計算、中国18桁USCC企業コード検証、春節工場稼働停止からの逆算スケジューリング、LCL港湾諸掛診断、ISO 2859-1 AQL抜取検査計算、調達トラブル初動支援）。
- **[chinabrandpath.com/ja/for-distributors/](https://chinabrandpath.com/ja/for-distributors/)** — **中国現地チーム**が実務を支える審査済み中国中小ブランド流通プラットフォーム（現地工場の実在・製造ライン調査、複数ブランドのサンプル混載、出荷前AQL品質検品、透明性の高いFOB/CIF/DDP一貫手配）。

---

## クイック起動：ブラウザ完結の輸入実務計算ツール（日本語対応）

[![総着地コスト計算機](https://img.shields.io/badge/計算機-複数SKU_総着地コスト-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=ja)
[![2027年春節工場停止プランナー](https://img.shields.io/badge/逆算計画-2027年春節工場停止-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ja)
[![18桁USCC企業検証ツール](https://img.shields.io/badge/信用調査-中国18桁USCC検証-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ja)
[![米国Section 321撤廃試算](https://img.shields.io/badge/シナリオ-米国Section_321撤廃影響-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=ja)
[![メキシコ16% IVA・Pedimento試算](https://img.shields.io/badge/シナリオ-メキシコ16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=ja)
[![審査済み中国ブランド一覧](https://img.shields.io/badge/代理店募集-審査済み中国ブランド-1e293b?style=for-the-badge)](https://chinabrandpath.com/ja/distributor-opportunities/)

---

## 1. 公開データセット一覧（`../datasets/`）

すべての構造化データは **CC-BY-4.0** ライセンスで公開されており、外部依存ゼロの `npm run verify` によって整合性が自動検証されています。

| データ領域 | 機械可読ファイル | 解説ガイド（Markdown） | 主な収録内容・ハイライト |
| :--- | :--- | :--- | :--- |
| **中国工場休業期間＆港湾カットオフ（2025〜2028年）** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [一覧表＆港湾バッファ解説](../datasets/china-factory-holidays-2025-2028.md) | 14件の工場稼働停止ウィンドウ（`cny-2025`〜`cny-2028-est`）、法定休日と**実質27日間の生産ライン停止**の乖離、**2027年春節の推奨出荷カットオフ日（`2027-01-19`）**、主要輸出港別のFCL/LCLリードタイム。 |
| **中国18桁USCCプレフィックス＆2026年製造業ベンチマーク** | [CSV（54拠点）](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [GB 32100-2015 検証ガイド](../datasets/china-uscc-verification-guide.md) | 国家標準 **GB 32100-2015** の `MOD 31` チェックディジット計算式、主要54製造都市の `91XXXXXX` プレフィックス（深セン・仏山・台州・義烏など）、および**中国輸出ブランド1,190社の2026年実証調査**（自社工場保有 `81.0%` vs ファブレスOEMブランド `19.0%`）。 |
| **主要10市場の関税・輸入消費税控除・デミニミス規則（2026年）** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [10市場比較表＆計算式](../datasets/tariff-de-minimis-10-markets-2026.md) | `US, MX, DE, GB, SA, IN, BR, JP, ID, RU` の課税価格基準（`FOB` vs `CIF`）、B2B仕入税額控除の可否、**日本の輸入消費税（JCT 10%）と輸入者（ACP/IOR）名義要件**、**米国Section 321（$800）中国原産品適用除外**、**メキシコ16% IVA・`Pedimento`・`RFC`規則**。 |

---

## 2. 英中バイリンガル（`EN/ZH`）中国輸入契約防衛テンプレート（`../templates/`）

発注書（PO）やサプライヤー基本契約にそのまま組み込める **MITライセンス** の英語・簡体字中国語併記テンプレートです。中国本土の人民法院における証拠採用・財産保全や工場現場での確実な履行には、サプライヤーの**18桁統一社会信用コード（USCC）**と**会社公印（`Gongzhang` / 赤い丸印）**を伴う簡体字中国語条文が不可欠であるため、全テンプレートに英中両文を収録しています。

| # | バイリンガル契約テンプレート | 防止できる典型的な調達トラブル | 連携ワークベンチツール（`?lang=ja`） |
| :---: | :--- | :--- | :--- |
| **01** | [**カスタム金型・治具の所有権帰属および無条件返還覚書**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | 単価20〜30%値上げ交渉時にOEM工場が「共同開発費に過ぎない」と主張して金型を人質化するリスクを防止。100%買主所有権、ステンレス銘板リベット固定、競合流用禁止、**7営業日以内の無条件引渡しと遅延違約金**を明文化。 | [金型人質トラブル対策](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=ja) · [代理店・OEM契約監査](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=ja) |
| **02** | [**ISO 2859-1 AQL 2.5 出荷前検品合格＆封緘サンプル重量照合・残金70%支払条項**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | 外箱写真だけで残金70%を請求し、内部の銅線・リチウム電池容量・樹脂肉厚を無断でグレードダウンする「サイレント減配」を防止。**AQL 2.5合格レポート**と**封緘サンプル比±1.5%以内の重量一致**を残金送金の法的条件に設定。 | [AQL抜取サンプル計算機](https://tools.chinabrandpath.com/aql-inspection-audit?lang=ja) · [中国現地チームの出荷前検品](https://chinabrandpath.com/ja/for-distributors/) |
| **03** | [**LCL混載便のFOB切替および仕向港諸掛上限（キャップ）確認書**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | `$0〜$25/CBM`（`$5/CBM`）といった格安CIF LCL見積の裏で、日本や欧米の仕向港到着時に高額なCFS荷捌費・CISF・DDC・`D/O`交換料（$2,000超）を請求される罠を防止。**FOB中国港渡しへの転換**または仕向地費用総額の上限保証を拘束。 | [LCL見積＆港湾諸掛診断](https://tools.chinabrandpath.com/lcl-quote-audit?lang=ja) · [LCL格安運賃の罠解説](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=ja) |
| **04** | [**BEC送金口座改ざん防止ライブ公印動画SOP＆48時間前払金回収催告書**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | 類似ドメインのハッキングメールで残金70%を香港等のペーパーカンパニー口座へ誘導するBEC詐欺や、手付金30%送金後の音信不通に対処。**90秒間のライブ公印（`Gongzhang`）押印ビデオ確認手順**と**中国民法典第509条・第577条に基づく5営業日催告書**を収録。 | [18桁USCC・口座名義検証](https://tools.chinabrandpath.com/china-supplier-verifier?lang=ja) · [48時間トラブル初動診断](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=ja) |

---

## 3. 主要ベンチマーク指標（2026〜2027年）

### A. 2027年春節（`cny-2027-est`）工場稼働停止期間と出荷カットオフ
- **旧正月元日（春節）：** `2027-02-06`
- **法定休日ウィンドウ：** `2027-02-05` 〜 `2027-02-11`（7日間）
- **輸出工場の実質稼働停止期間：** **`2027-01-27` 〜 `2027-02-22`（27日間）**
- **推奨される春節前安全出荷カットオフ日：** **`2027-01-19`**（発注・検品日の逆算は [2027年春節工場停止プランナー](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=ja) をご利用ください）

### B. 2026年 中国輸出ブランドUSCC登記ベンチマーク（`1,190`ブランド／検証済みUSCC `1,089`社）
- **81.0%（`882 / 1,089`社）自社製造工場型ブランド：** 市場監督管理局（SAMR）の経営範囲に明確な製造・加工許可を持ち、工業団地内に自社製造ラインを保有。
- **19.0%（`207 / 1,089`社）アセットライトOEMブランド企業：** 商標権・製品企画・R&Dを自社保有し、量産組立を専門OEM工場に委託。
- **一次調査レポート：** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. 2026年 デミニミス撤廃・輸入消費税（JCT / IVA）仕入税額控除の重要変更
- **日本（`JP`）— 輸入消費税（JCT 10%）控除と輸入者（ACP/IOR）名義：** インボイス制度および2025〜2026年の税関審査厳格化により、日本の法人買主が10%の輸入消費税を仕入税額控除するには、輸入許可通知書上の実質的な**輸入者（IOR / 税関事務管理人ACP経由を含む）**として自社が記載されていることが必須です。海外売主任せの不明朗なDDP通関では消費税10%が控除不能なサンクコストとなります。
- **米国（`US`）— 中国・香港原産品に対するSection 321（`$800 USD`）免税撤廃：** 中国本土および香港（`CN`/`HK`）原産品は`$800`デミニミス免税の対象外となり、`$0`から`FOB`課税価格に対してHTSUS関税＋301条関税＋相互関税/IEEPA関税が課されます。
- **メキシコ（`MX`）— `16% IVA`・`Pedimento A1`・`RFC`要件：** 輸入時の`16% IVA`を仕入税額控除するには、メキシコ輸入者自身の**`RFC`**および輸入業者登録（`Padrón de Importadores`）に基づく正式な**`Pedimento A1`**通関が必須です。

---

## 4. 開発者向け利用方法＆データ検証

**Node.js 18以上**で動作します（外部 `npm` パッケージ依存ゼロ）。

```bash
# 1. 工場休日ウィンドウおよび GB/T 2260 製造拠点プレフィックスを再同期
npm run sync

# 2. JSONスキーマ、RFC-4180 CSV整合性、11言語README、および表記ルールを一括検証
npm run verify
```

### Node.js（ESM）からの読み込み例

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`2027年春節前 出荷カットオフ: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const jp = markets.markets.find((m) => m.countryCode === 'JP');
console.log(`${jp.countryName}: ${jp.standardVatGstPct}% JCT (${jp.customsValuationBase}基準)`);
```

---

## 5. 更新体制・プライバシー方針・中国現地チームによる実務支援

- **更新サイクル：** 工場稼働停止・港湾カットオフデータは毎年11〜12月の中国国務院弁公庁による翌年法定休日発表時に更新し、向こう24ヶ月分の旧暦推計値（`-est`）を維持します。10市場の関税・デミニミス表は四半期ごとに改訂します。
- **プライバシー保護と現地実行支援：** 本リポジトリは非公開の個人情報や未検証の工場連絡先リストを一切公開しません。**中国現地チーム**による工場実地確認、複数ブランドのサンプル混載、PSE/食品衛生法ラベル確認、出荷前AQL検品、および審査済み中国ブランドの地域代理店提携については、[chinabrandpath.com/ja/for-distributors/](https://chinabrandpath.com/ja/for-distributors/) または [chinabrandpath.com/ja/distributor-opportunities/](https://chinabrandpath.com/ja/distributor-opportunities/) をご覧ください。

---

## 6. 引用・出典表記

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Retrieved from https://tools.chinabrandpath.com/?lang=ja and https://chinabrandpath.com/ja/for-distributors/
