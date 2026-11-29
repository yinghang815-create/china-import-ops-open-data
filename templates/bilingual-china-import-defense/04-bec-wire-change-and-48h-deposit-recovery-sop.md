# Bilingual Anti-BEC Wire Change Video-Chop SOP & 48-Hour Deposit Recovery Notice

> **Template ID:** `04-bec-wire-change-and-48h-deposit-recovery-sop` · **Format:** Bilingual English + Simplified Chinese (`EN/ZH`) · **License:** MIT  
> **Risks Covered:**  
> 1. **Business Email Compromise (BEC) Wire Interception:** Man-in-the-middle attackers registering lookalike domains (e.g., `@shenzhen-brand.co` instead of `@shenzhen-brand.com`) right before the 70% T/T balance wire and instructing buyers to wire funds to an unlinked Hong Kong, Singapore, or US shell account *"due to mainland tax audit or FX limit."*  
> 2. **30% Deposit Non-Delivery / Supplier Ghosting:** Factory or trading intermediary missing shipment deadlines and ceasing responses after receiving a T/T deposit.  
> **Companion Workbench Tools:** [China Supplier 18-Digit USCC & Beneficiary Verifier](https://tools.chinabrandpath.com/china-supplier-verifier) · [Sourcing Pitfall & 48h Deposit Rescue Triage](https://tools.chinabrandpath.com/sourcing-pitfall-rescue) · [BEC Bank Switch Guide](https://tools.chinabrandpath.com/pitfalls/bec-bank-account-switch) · [Deposit Non-Delivery Recovery Guide](https://tools.chinabrandpath.com/pitfalls/deposit-non-delivery-recovery)

---

## Why Both English and Simplified Chinese Legal Blocks Are Included Below

Both bank-account verification and pre-litigation deposit recovery in mainland China depend on Simplified Chinese statutory instruments: Chinese corporate banks, SAMR `12315` market regulators, CCPIT mediators, and PRC People's Courts require formal notices citing the supplier's exact Chinese legal name, **18-digit USCC**, **official red company chop (`Gongzhang`)**, and **PRC Civil Code Articles 509, 563, and 577**. Retaining the **Simplified Chinese legal blocks** below ensures immediate evidentiary admissibility in China without translation disputes.

## PART 1: Zero-Trust Anti-BEC Bank Account Change SOP (Live Red-Chop Video Protocol)

### Mandatory Finance Rule for Importers

**Email PDFs, scanned stamps, and text messages NEVER authorize a beneficiary bank change.** Compromised supplier webmail accounts give attackers years of real invoice templates and Photoshop-ready red chops. Enforce all **4 gates** below before releasing any T/T deposit or 70% balance wire to a newly introduced beneficiary account:

| Gate | Verification Action | Pass / Fail Standard |
| :---: | :--- | :--- |
| **Gate 1**<br>Email Header & Domain Audit | Inspect raw `Reply-To`, `Return-Path`, and character-by-character domain spelling (`rn` vs `m`, `l` vs `1`, added hyphen). | **STOP IMMEDIATELY** if `Reply-To` differs from `From` or domain was registered within the last 180 days. |
| **Gate 2**<br>18-Digit USCC & Pinyin Alignment | Run the supplier's Chinese Business License (`营业执照`) through [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier). Compare the mainland company's official Pinyin tokens (`City + Core Trade Name + Industry`) against the USD Beneficiary Name. | **HIGH RISK** if a mainland factory (`9144...` / `9133...`) suddenly switches from an onshore mainland corporate USD account (`OSA/NRA/Onshore BOC/ICBC/CMB`) to an unlinked offshore `HK / SG / UK / US Limited` shell company claiming *"annual tax audit."* |
| **Gate 3**<br>Live 90-Second Wet Red-Chop Video Call | Initiate an **out-of-band live video call** (WeChat / WhatsApp / Teams using the phone number verified at initial onboarding—**never** a phone number printed on the new PDF) with the Legal Representative (`法定代表人`) or key account director inside the factory/office. | On live camera, the representative must:<br>1. Read aloud the **PO number, USD amount, and last 6 digits of the IBAN/Account**;<br>2. Physically stamp the printed bilingual *Bank Account Confirmation Notice* below on camera using the **physical official Red Company Chop (`公章`, bearing the 18-digit USCC)**; and<br>3. Hold the freshly stamped paper plus Business License up to the lens for a screenshot. |
| **Gate 4**<br>Contractual Beneficiary Lock | Archive the screenshot, raw video, and dual-signed confirmation below before instructing treasury to release SWIFT MT103. | Any payment sent to an account **not** validated through Gates 1–3 does not discharge Buyer's or Seller's liability until confirmed settled. |

---

### Copy-Paste Bilingual Bank Account Confirmation Letter (For Live Video Stamping)
### 《收款银行账户唯一性及变更视频核验确认函》

**Purchase Order No. / 订单编号:** `[PO-2026-XXXX]` · **Amount / 本次汇款金额:** `USD $[XX,XXX.XX]`

**EN:** Seller (`[中文法定全称]`, USCC: `[91XXXXXXXXXXXXXXXX]`) hereby formally confirms that the ONLY authorized USD beneficiary bank account for Purchase Order `[PO-2026-XXXX]` is listed below. Seller confirms that any email or message requesting remittance to an unverified personal or unrelated third-party offshore account is unauthorized. Upon Buyer's SWIFT MT103 remittance to the account below, Buyer's payment obligation for the corresponding amount is 100% legally discharged.

**ZH：** 卖方（法定中文全称：`[乙方营业执照中文全称]`，统一社会信用代码：`[91XXXXXXXXXXXXXXXX]`）在此正式确认：本订单（编号：`[PO-2026-XXXX]`）项下唯一合法授权的美元收款银行账户信息如下表所示。除经双方通过实时视频当面加盖卖方公章并由法定代表人确认外，任何通过电子邮件单方通知要求汇入个人账户或无关联境外第三方账户的指令均属无效。买方按下列账户汇出款项（凭 SWIFT MT103 水单）即视为已足额、合法履行相应付款义务。

- **Beneficiary Name / 收款人英文全称:** `[Exact Beneficiary Name Matching Bank Record]`
- **Beneficiary Bank & Branch / 开户银行名称及支行:** `[Bank Name, City, China]`
- **SWIFT / BIC Code:** `[8 or 11-char SWIFT Code]`
- **USD Account Number / 美元账号:** `[XXXX-XXXX-XXXX-XXXX]`
- **Relationship to Seller (if affiliated HK export subsidiary) / 与卖方主体关系:** `[100% Same Mainland Legal Entity / Wholly-Owned HK Subsidiary — Attach Shareholding Proof]`

**Stamped Live on Video Call / 实时视频连线当面签署盖章：**  
- Legal Representative / Authorized Signatory (`签字`): `________________________`  
- Official Red Company Chop with 18-Digit USCC (`加盖带18位信用代码之实体公章`): `[现场盖章处]`  
- Live Video Verification Timestamp (`视频核验时间`): `[YYYY-MM-DD HH:MM UTC+8]`

---

## PART 2: 48-Hour Deposit Recovery Protocol & PRC Civil Code Demand Notice

When a Chinese supplier misses the agreed production/shipping date by `>14 days` and stops answering messages—or demands an extortionate price hike while holding your 30% deposit—**speed during the first 48 hours determines recoverability**:

### Hour 0–48 Emergency Triage Checklist

1. **Hour 0–6 (SWIFT Recall / Bank Freeze):** If the T/T wire was sent within the last **24–72 hours** (especially in a BEC fraud event), immediately instruct your sending bank's wire-fraud desk to transmit an urgent **SWIFT `MT199` / `camt.056` Recall & Fraud Freeze Request** to the correspondent and beneficiary bank.
2. **Hour 6–18 (Forensic Evidence Preservation):** Export original `.eml` files with full RFC-5322 headers, SWIFT `MT103` copy (`UETR` tracking code), stamped Proforma Invoice / Sales Contract PDFs, and full unedited WeChat/WhatsApp chat histories showing the counterparty's bound phone/WeChat ID.
3. **Hour 18–30 (USCC Survival & Asset Triage):** Score your recoverability in [Sourcing Pitfall & Deposit Rescue Triage](https://tools.chinabrandpath.com/sourcing-pitfall-rescue) and verify the 18-digit USCC in [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier):
   - **Active factory (`存续/在业`) with social-insured staff & real workshop:** High leverage! Active manufacturers fear **SAMR 12315 administrative investigation**, **CCPIT foreign-trade credit blacklisting**, and **PRC People's Court pre-litigation bank-account freezing (`诉前财产保全`)**, which paralyzes their basic RMB payroll and export tax-rebate account.
   - **Deregistered / shell entity or unlinked offshore account:** Escalate immediately to Hong Kong Police `ADCC` / `e-Report Centre` (if HK bank) and local PRC Public Security Economic Crime Investigation (`经侦`) via PRC counsel.
4. **Hour 30–48 (Serve Formal Bilingual PRC Civil Code Demand Notice):** Deliver the notice below simultaneously via **Email**, **WeChat/WhatsApp**, and **tracked international courier (`SF Express / DHL`)** addressed to the Legal Representative (`法定代表人`) at the **exact SAMR registered domicile (`营业执照注册地址`)**.

---

### Copy-Paste Bilingual Formal Demand & Cure Notice (PRC Civil Code Art. 509 / 563 / 577)
### 《关于严重逾期违约之限期履约/全额退还预付款正式催告函（律师诉讼前最后通知）》

**TO (Respondent / 被催告人):**  
- Chinese Legal Entity Name / 公司法定中文全称: `[被催告方营业执照中文全称]`  
- Unified Social Credit Code / 统一社会信用代码: `[91XXXXXXXXXXXXXXXX]`  
- Legal Representative / 法定代表人: `[法定代表人姓名]`  
- Registered SAMR Address / 工商注册地址: `[省/市/区/详细注册地址]`  

**FROM (Claimant / 催告权利人):**  
- Company Legal Name / 买方法定名称: `[Buyer Full Legal Name, Country]`  
- Reference Contract / PI No. / 合同及形式发票编号: `[PI/PO Number, dated YYYY-MM-DD]`  
- Remitted Deposit & SWIFT UETR / 已付预付款金额及水单号: `USD $[XX,XXX.00]` (Value Date: `[YYYY-MM-DD]`, SWIFT Ref: `[XXXXXXXX]`)  

**Date of Notice / 发函日期:** `[YYYY-MM-DD]`

---

#### 1. Statement of Material Breach / 一、违约事实陈述

**EN:** Pursuant to Purchase Order / Proforma Invoice `[PI/PO No.]` dated `[YYYY-MM-DD]`, Claimant remitted **USD `$[XX,XXX.00]`** to Respondent's designated account on `[YYYY-MM-DD]` for the manufacture and delivery of `[Product Description & Qty]`, with a binding shipment/PSI readiness deadline of **`[Agreed Ship Date]`**. As of the date of this Notice, Respondent is **`[XX]` calendar days overdue**, has failed to present compliant finished goods for inspection, and has failed to provide a verifiable cure schedule despite repeated written inquiries.

**ZH：** 依据贵我双方于 `[YYYY-MM-DD]` 签署确认之编号为 `[PI/PO No.]` 的《购销合同/形式发票》，我方已于 `[YYYY-MM-DD]` 按约向贵司指定账户足额汇付预付款 **美元 `[XX,XXX.00]` 元**（SWIFT 水单号：`[XXXXXXXX]`），用于采购 `[货物名称及数量]`，约定最迟完工待检/装船交货期限为 **`[约定交货日期]`**。截至本催告函发出之日，贵司已无故逾期达 **`[XX]` 个自然日**，既未交付符合约定标准之合格货物供检验，亦未对我方多次书面问询给出任何可核实的履约排期，已构成根本性违约。

---

#### 2. Statutory Liability Under the PRC Civil Code / 二、《中华人民共和国民法典》法律依据

**EN:** Under **Articles 509, 563, 577, and 584 of the Civil Code of the People's Republic of China (`《中华人民共和国民法典》`)**:
- Parties shall fully perform their obligations in accordance with contract terms and the principle of good faith (**Article 509**);
- Where one party delays performance of principal obligations and fails to perform within a reasonable cure period after demand, rendering the purpose of the contract frustrated, the non-breaching party has the statutory right to **rescind the contract (`解除合同`, Article 563)** and demand **100% restitution of all prepaid amounts plus statutory LPR interest, liquidated damages, and foreseeable commercial losses (`承担违约及损失赔偿责任`, Articles 577 & 584)**.

**ZH：** 依据 **《中华人民共和国民法典》第五百零九条、第五百六十三条、第五百七十七条及第五百八十四条** 之明确规定：
- 当事人应当按照约定全面履行自己的义务，并遵循诚信原则（**第五百零九条**）；
- 当事人一方迟延履行主要债务，经催告后在合理期限内仍未履行，或者有其他违约行为致使不能实现合同目的的，守约方依法享有**单方通知解除合同权**（**第五百六十三条**），并有权要求违约方**100% 全额返还已收取的全部预付款项、支付自收款之日起按全国银行间同业拆借中心公布之贷款市场报价利率（LPR）计算的资金占用利息，并赔偿由此给守约方造成的全部可得利益及商业损失**（**第五百七十七条、第五百八十四条**）。

---

#### 3. Final 5-Business-Day Deadline & Escalation Actions / 三、最后五（5）个工作日限期整改/退款要求及后续升级措施

**EN:** Claimant hereby issues this **Final Formal Demand**. Within **five (5) business days** from receipt of this Notice (no later than **`[Deadline Date YYYY-MM-DD]` 17:00 Beijing Time**), Respondent MUST either:
1. Present 100% completed, compliant goods at Respondent's plant for immediate independent ISO 2859-1 AQL inspection on `[Proposed Date]`; **OR**
2. Execute a **100% full refund of USD `$[XX,XXX.00]`** back to Claimant's originating bank account and transmit the irreversible SWIFT `MT103` copy.

If Respondent fails to comply before the deadline above, Claimant will proceed **immediately and without further warning** to:
- File formal cross-border contract-breach complaints with the local **Administration for Market Regulation (`市场监督管理局 12315`)**, the **Municipal Bureau of Commerce (`商务局外贸诚信档案`)**, and the **CCPIT Commercial Mediation Center (`中国贸促会商事调解中心`)**; and
- Instruct retained PRC litigation counsel to file for **pre-litigation / litigation bank account property preservation (`财产保全冻结基本户及外汇结算户`)** and civil judgment before the competent PRC People's Court, seeking principal, interest, court costs, and preservation bond fees, with any unperformed judgment enforced on the Supreme People's Court Dishonest Judgment Debtor List (`失信被执行人及限制高消费名单`).

**ZH：** 我方特此向贵司及法定代表人发出**最后正式书面催告**。请贵司务必在收到本函之日起 **五（5）个工作日内**（即北京时间 **`[截止日期 YYYY-MM-DD]` 17:00 前**），择一履行以下义务：
1. 完成本订单 100% 合格成品备货，并书面确认接受我方指定检验员于 `[拟定日期]` 进厂执行 ISO 2859-1 装船前抽检；**或者**
2. 将已收取的全部预付款 **美元 `[XX,XXX.00]` 元**原路 100% 全额电汇退回我方付款银行账户，并向我方发送不可撤销之银行 SWIFT `MT103` 汇款水单。

若贵司在前述期限届满前仍未妥善解决，我方将**不再另行通知**，立即启动以下全部维权与法律追偿程序：
- 向贵司注册地**市场监督管理局（12315）**、地方**商务局外贸信用监管部门**及**中国国际贸易促进委员会（CCPIT）商事调解中心**提交涉外履约违约实名投诉及完整证据链；
- 正式委托中国大陆执业律师向贵司所在地有管辖权的人民法院提起诉讼，并同步申请**财产保全（依法查封、冻结贵司对公基本存款账户、一般户及外汇结算账户）**，全额追索本金、利息、违约金、诉讼费、保全费及保全保险费；如拒不履行生效判决，将依法申请纳入最高人民法院**失信被执行人名单并对法定代表人采取限制高消费措施**。

特此函告，望贵司审慎评估法律后果，立即妥善处理！

**Issued by Claimant / 催告权利人签署：**  
- Authorized Signatory & Company Stamp: `________________________`  
- Contact Email for Immediate Settlement / 唯一联系邮箱: `[Buyer Official Finance/Legal Email]`

---

## Prevent the Next Sourcing Pitfall Before Wiring Deposits

- Validate every prospective Chinese supplier's 18-digit USCC and beneficiary alignment in [China Supplier Verifier](https://tools.chinabrandpath.com/china-supplier-verifier).
- Run a step-by-step incident triage score in [Sourcing Pitfall & Deposit Rescue](https://tools.chinabrandpath.com/sourcing-pitfall-rescue).
- Prefer sourcing from pre-vetted Chinese SMB brands backed by on-the-ground factory verification and multi-brand consolidation? Explore [ChinaBrandPath for Distributors](https://chinabrandpath.com/for-distributors/) and [Distributor Opportunities](https://chinabrandpath.com/distributor-opportunities/).
