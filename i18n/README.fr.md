# Données Ouvertes d’Importation depuis la Chine & Modèles Contractuels Bilingues

[English](../README.md) · [Español](./README.es.md) · [**Français**](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Outils Importateurs](https://img.shields.io/badge/Workbench_en_Ligne-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=fr)
[![Distribution de Marques Vérifiées](https://img.shields.io/badge/Distribution_B2B-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/fr/for-distributors/)
[![Licence des Données : CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Code & Modèles : MIT](https://img.shields.io/badge/Code_%26_Mod%C3%A8les-MIT-10b981?style=flat-square)](../LICENSE)
[![Dernière Mise à Jour](https://img.shields.io/badge/Mis_%C3%A0_jour-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Jeux de données publics, sourcés et lisibles par machine (`JSON` / `CSV` / `Markdown`) accompagnés de **modèles contractuels bilingues anglais–chinois (`EN/ZH`) prêts à copier-coller** pour les importateurs B2B, distributeurs régionaux, déclarants en douane et développeurs supply-chain travaillant avec des fabricants en Chine continentale.

Maintenu par **ChinaBrandPath** :
- **[tools.chinabrandpath.com/?lang=fr](https://tools.chinabrandpath.com/?lang=fr)** — Boîte à outils gratuite, sans inscription et 100 % locale dans votre navigateur : calcul du **Coût Rendu** multi-SKU, vérification du code USCC chinois à 18 chiffres, rétroplanning des fermetures d’usines pour le Nouvel An chinois (CNY), audit des frais portuaires LCL, plan d’échantillonnage ISO 2859-1 AQL et gestion des litiges fournisseurs.
- **[chinabrandpath.com/fr/for-distributors/](https://chinabrandpath.com/fr/for-distributors/)** — Plateforme de distribution de marques PME chinoises vérifiées appuyée par notre **Équipe en Chine** (vérification physique d’usine, groupage d’échantillons multi-marques, inspection qualité AQL avant embarquement et exécution transparente FOB/CIF/DDP).

---

## Accès Rapide : Calculateurs Locaux dans le Navigateur (Français)

[![Calculateur de Coût Rendu](https://img.shields.io/badge/Calculateur-Co%C3%BBt_Rendu_Multi--SKU-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=fr)
[![Rétroplanning CNY 2027](https://img.shields.io/badge/Planificateur-Arr%C3%AAt_Usines_CNY_2027-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=fr)
[![Vérificateur USCC 18 Chiffres](https://img.shields.io/badge/V%C3%A9rificateur-USCC_Chine_18_Chiffres-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=fr)
[![Simulateur Section 321 USA](https://img.shields.io/badge/Sc%C3%A9nario-Suppression_Section_321_USA-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=fr)
[![Simulateur Mexique 16% IVA](https://img.shields.io/badge/Sc%C3%A9nario-Mexique_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=fr)
[![Marques Chinoises Vérifiées](https://img.shields.io/badge/Distribution-Marques_PME_Chinoises_V%C3%A9rifi%C3%A9es-1e293b?style=for-the-badge)](https://chinabrandpath.com/fr/distributor-opportunities/)

---

## 1. Index des Jeux de Données Ouverts (`../datasets/`)

Tous les jeux de données structurés sont publiés sous licence **CC-BY-4.0** et validés automatiquement via `npm run verify` sans aucune dépendance externe.

| Domaine de Données | Fichiers Machine | Guide Technique Markdown | Couverture & Points Clés |
| :--- | :--- | :--- | :--- |
| **Fermetures d’Usines en Chine & Cutoffs Portuaires (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Tableau & Marges Portuaires](../datasets/china-factory-holidays-2025-2028.md) | 14 périodes d’arrêt industriel (`cny-2025` à `cny-2028-est`), écart entre jours fériés légaux et **arrêt réel de 27 jours**, **date limite d’expédition CNY 2027 (`2027-01-19`)** et délais FCL/LCL par cluster portuaire. |
| **Préfixes USCC à 18 Chiffres & Benchmark Fabricants 2026** | [CSV (54 Pôles)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [Guide de Vérification GB 32100-2015](../datasets/china-uscc-verification-guide.md) | Algorithme de clé de contrôle `MOD 31` (**GB 32100-2015**), 54 préfixes manufacturiers `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`) et **étude 2026 sur 1 190 marques exportatrices chinoises** (`81,0 %` d’usines directes contre `19,0 %` de marques OEM). |
| **Droits de Douane, Récupération de TVA & De Minimis sur 10 Marchés (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [Matrice 10 Marchés & Formules](../datasets/tariff-de-minimis-10-markets-2026.md) | Base en douane (`FOB` vs `CIF`) sur `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, déductibilité de la TVA à l’importation B2B, **suppression du seuil Section 321 ($800) aux États-Unis**, **règles Mexique 16 % IVA `Pedimento` `RFC`** et conformité `CE` / `EU GPSR`. |

---

## 2. Modèles Bilingues `EN/ZH` de Protection Contractuelle (`../templates/`)

Avenants, clauses de bons de commande (PO) et procédures d’urgence rédigés en **anglais et chinois simplifié** sous licence **MIT**. En Chine continentale, l’opposabilité directe devant les tribunaux populaires et l’exécution immédiate en atelier exigent une version chinoise mentionnant le **code USCC à 18 chiffres** et revêtue du **cachet rouge officiel de l’entreprise (`Gongzhang`)** :

| # | Modèle Bilingue (`EN/ZH`) | Piège Opérationnel Évité | Outil Associé (`?lang=fr`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Avenant de Propriété et Restitution des Moules & Outillages**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | Usine OEM retenant vos moules d’injection en otage lors d’une hausse tarifaire de 20 % à 30 % ; verrouille 100 % de la propriété acheteur, plaque acier rivetée, non-concurrence et **restitution sous 7 jours ouvrés sous astreinte**. | [Guide Rétention de Moules](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=fr) · [Auditeur de Contrats](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=fr) |
| **02** | [**Clause de Solde 70 % Conditionné à l’AQL 2.5 & au Poids de l’Échantillon Scellé**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Dégradation silencieuse des composants internes (bobinage CCA, cellules batterie réduites, parois ABS amincies) masquée par de simples photos de cartons ; lie le **solde T/T de 70 %** à un rapport **ISO 2859-1 Niveau II AQL 2.5 réussi** et un écart de poids **±1,5 %**. | [Calculateur AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=fr) · [Contrôle QC Équipe en Chine](https://chinabrandpath.com/fr/for-distributors/) |
| **03** | [**Conversion LCL en FOB & Plafonnement des Frais Portuaires à Destination**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Offres maritimes CIF LCL prédatrices à `$0–$25/CBM` (`$5/CBM`) générant plus de `$2 000` de frais surprises à l’arrivée (dégroupage CFS, CISF, DDC et blocage du bon à délivrer `D/O`) ; bascule en **FOB port chinois** ou fixe un plafond ferme. | [Auditeur Devis LCL](https://tools.chinabrandpath.com/lcl-quote-audit?lang=fr) · [Piège des Frais LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=fr) |
| **04** | [**SOP Vidéo Anti-Fraude BEC au Cachet Rouge & Recouvrement d’Acompte 48h**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Piratage d’e-mails (BEC) détournant le virement de 70 % vers un compte écran offshore et silence fournisseur après l’acompte de 30 % ; impose un **appel vidéo de 90s avec apposition du `Gongzhang` en direct** et une mise en demeure selon les **art. 509/577 du Code civil chinois**. | [Vérificateur USCC](https://tools.chinabrandpath.com/china-supplier-verifier?lang=fr) · [Recouvrement 48h](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=fr) |

---

## 3. Repères Chiffrés 2026–2027

### A. Nouvel An Chinois 2027 (`cny-2027-est`) : Arrêt des Usines & Cutoff Portuaire
- **Jour du Nouvel An Lunaire :** `2027-02-06`
- **Congé Légal Estimé :** `2027-02-05` au `2027-02-11` (7 jours)
- **Fermeture Effective des Usines Export :** **`2027-01-27` au `2027-02-22` (27 jours)**
- **Date Limite Recommandée d’Expédition Pré-CNY :** **`2027-01-19`** (planifiez vos commandes à rebours dans le [Planificateur CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=fr))

### B. Benchmark USCC 2026 des Marques Exportatrices Chinoises (`n = 1 190` Marques / `1 089` USCC Vérifiés)
- **81,0 % (`882 / 1 089`) Fabricants Directs :** Détiennent un périmètre d’activité manufacturier officiel auprès de la SAMR, une implantation en zone industrielle et leurs propres lignes de production.
- **19,0 % (`207 / 1 089`) Marques OEM à Actifs Légers :** Détiennent les marques déposées et la R&D tout en confiant l’assemblage à des usines partenaires spécialisées.
- **Étude de référence :** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. Évolutions Douanières 2026 : De Minimis & Récupération de la TVA à l’Importation
- **États-Unis (`US`) :** Suppression du seuil de franchise Section 321 (`$800 USD`) **pour les marchandises d’origine Chine et Hong Kong (`CN`/`HK`)** ; droits HTSUS + Section 301 + droits réciproques/IEEPA applicables dès `$0` sur base `FOB`.
- **Mexique (`MX`) :** La TVA à l’importation de **`16 % IVA`** (sur `CIF + IGI + 0,8 % DTA`) n’est récupérable par un importateur B2B **que** lors d’un dédouanement formel via **`Pedimento A1`** sous son propre **`RFC`** et inscription au `Padrón de Importadores`.
- **Union Européenne (`DE/UE`) :** Seuil TVA à `0 €`, pré-déclaration sûreté `ICS2 Release 3` obligatoire, étiquetage personne responsable **`EU GPSR 2023/988`** et perte de déduction de la TVA à l’importation en cas de DDP opaque dédouané sous un numéro `EORI` tiers.

---

## 4. Utilisation Développeur & Vérification

Nécessite **Node.js ≥ 18** (zéro dépendance `npm` à l’exécution).

```bash
# 1. Resynchroniser les calendriers d’arrêt industriel et les préfixes GB/T 2260
npm run sync

# 2. Valider tous les schémas JSON, l’intégrité CSV RFC-4180, les 11 README et les règles éditoriales
npm run verify
```

### Exemple d’Intégration Rapide (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`Cutoff expédition CNY 2027 : ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const mx = markets.markets.find((m) => m.countryCode === 'MX');
console.log(`${mx.countryName} : ${mx.standardVatGstPct}% IVA (base ${mx.customsValuationBase})`);
```

---

## 5. Gouvernance, Confidentialité & Exécution Terrain en Chine

- **Fréquence de Mise à Jour :** Le calendrier des fermetures d’usines est révisé chaque année en novembre/décembre dès publication des congés officiels par le Conseil des affaires d’État de la RPC, avec projections lunaires glissantes sur 24 mois (`-est`). La matrice douanière des 10 marchés est actualisée chaque trimestre.
- **Confidentialité & Accompagnement Terrain :** Ce dépôt ne publie jamais de données personnelles ni de listes d’usines non vérifiées. Pour la vérification physique d’usines, le groupage d’échantillons multi-marques, l’inspection qualité AQL avant expédition ou la distribution de marques PME chinoises vérifiées avec notre **Équipe en Chine**, rendez-vous sur [chinabrandpath.com/fr/for-distributors/](https://chinabrandpath.com/fr/for-distributors/) ou consultez [chinabrandpath.com/fr/distributor-opportunities/](https://chinabrandpath.com/fr/distributor-opportunities/).

---

## 6. Citation

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Consulté sur https://tools.chinabrandpath.com/?lang=fr et https://chinabrandpath.com/fr/for-distributors/
