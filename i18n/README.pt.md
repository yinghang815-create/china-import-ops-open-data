# Dados Abertos de Importação da China & Modelos Contratuais Bilíngues de Defesa

[English](../README.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [**Português**](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Bancada do Importador](https://img.shields.io/badge/Bancada_Online-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=pt)
[![Distribuição de Marcas Verificadas](https://img.shields.io/badge/Distribui%C3%A7%C3%A3o_B2B-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/pt/for-distributors/)
[![Licença dos Dados: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Código e Modelos: MIT](https://img.shields.io/badge/C%C3%B3digo_%26_Modelos-MIT-10b981?style=flat-square)](../LICENSE)
[![Última Atualização](https://img.shields.io/badge/Atualizado-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Conjuntos de dados públicos, citados e legíveis por máquina (`JSON` / `CSV` / `Markdown`) combinados com **modelos contratuais bilíngues inglês–chinês (`EN/ZH`) prontos para copiar e colar**, desenvolvidos para importadores B2B, distribuidores atacadistas no Brasil, Portugal e mercados internacionais, despachantes aduaneiros e equipes de software de comércio exterior que compram da China continental.

Mantido pela **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=pt](https://tools.chinabrandpath.com/?lang=pt)** — Bancada gratuita, sem login e 100% local no navegador para cálculo de **Custo Nacionalizado** multi-SKU, validação de código USCC chinês de 18 dígitos, cronograma reverso de paradas do Ano Novo Chinês (CNY), auditoria de taxas portuárias LCL, plano de amostragem ISO 2859-1 AQL e gestão de incidentes com fornecedores.
- **[chinabrandpath.com/pt/for-distributors/](https://chinabrandpath.com/pt/for-distributors/)** — Plataforma de distribuição de marcas PME chinesas verificadas apoiada pela nossa **Equipe na China** (auditoria presencial de fábrica, consolidação multimarcas de amostras, inspeção AQL pré-embarque e embarque transparente FOB/CIF/DDP).

---

## Acesso Rápido: Calculadoras Locais no Navegador (Português)

[![Calculadora de Custo Nacionalizado](https://img.shields.io/badge/Calculadora-Custo_Nacionalizado_Multi--SKU-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=pt)
[![Planejador CNY 2027](https://img.shields.io/badge/Planejador-Parada_CNY_2027-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=pt)
[![Verificador USCC 18 Dígitos](https://img.shields.io/badge/Verificador-USCC_China_18_D%C3%ADgitos-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=pt)
[![Simulador Seção 321 EUA](https://img.shields.io/badge/Cen%C3%A1rio-Fim_da_Se%C3%A7%C3%A3o_321_EUA-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=pt)
[![Calculadora México 16% IVA](https://img.shields.io/badge/Cen%C3%A1rio-M%C3%A9xico_16%25_IVA_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=pt)
[![Marcas Chinesas Verificadas](https://img.shields.io/badge/Distribui%C3%A7%C3%A3o-Marcas_PME_Chinesas_Verificadas-1e293b?style=for-the-badge)](https://chinabrandpath.com/pt/distributor-opportunities/)

---

## 1. Índice de Conjuntos de Dados Abertos (`../datasets/`)

Todos os datasets estruturados são disponibilizados sob licença **CC-BY-4.0** e verificados por `npm run verify` sem dependências externas.

| Domínio do Dataset | Arquivos Estruturados | Guia Técnico em Markdown | Cobertura e Destaques Operacionais |
| :--- | :--- | :--- | :--- |
| **Feriados Fabris na China e Cutoffs Portuários (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Tabela e Buffers de Porto](../datasets/china-factory-holidays-2025-2028.md) | 14 janelas operacionais de parada fabril (`cny-2025` a `cny-2028-est`), feriado oficial vs. **parada real de chão de fábrica de 27 dias**, **cutoff seguro CNY 2027 (`2027-01-19`)** e margens FCL/LCL nos portos chineses. |
| **Prefixos USCC de 18 Dígitos e Benchmark de Fabricantes 2026** | [CSV (54 Polos)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [Guia de Verificação GB 32100-2015](../datasets/china-uscc-verification-guide.md) | Matemática do dígito verificador `MOD 31` (**GB 32100-2015**), 54 prefixos industriais `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`) e o **estudo 2026 com 1.190 marcas exportadoras chinesas** (`81,0%` fábricas diretas vs. `19,0%` marcas OEM asset-light). |
| **Tarifas, Crédito Tributário de IVA/ICMS e De Minimis em 10 Mercados (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [Matriz de 10 Mercados e Fórmulas](../datasets/tariff-de-minimis-10-markets-2026.md) | Base aduaneira (`FOB` vs. `CIF`) em `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, recuperabilidade tributária B2B (`ICMS/IPI/PIS-COFINS` via `DUIMP`/`RADAR` no Brasil), **fim da Seção 321 ($800) nos EUA** e **regras de `16% IVA` `Pedimento` `RFC` no México**. |

---

## 2. Modelos Bilíngues `EN/ZH` de Defesa na Importação da China (`../templates/`)

Aditivos contratuais, cláusulas de Pedido de Compra (PO) e protocolos operacionais em **inglês e chinês simplificado** sob licença **MIT**. Na China continental, a execução judicial rápida perante os Tribunais Populares e o cumprimento no chão de fábrica exigem texto em chinês simplificado vinculado ao **USCC de 18 dígitos** e carimbado com o **carimbo vermelho oficial da empresa (`Gongzhang`)**:

| # | Modelo Bilíngue (`EN/ZH`) | Armadilha Operacional Evitada | Ferramenta Pareada (`?lang=pt`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Aditivo de Propriedade e Liberação de Moldes e Ferramentaria**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | Fábrica OEM retendo moldes de injeção sob pretexto de "P&D compartilhado" após reajustes de 20%–30%; garante 100% da propriedade ao comprador, plaqueta de aço rebitada, não concorrência e **devolução em 7 dias úteis sob multa diária**. | [Guia de Retenção de Moldes](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=pt) · [Auditor de Contratos](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=pt) |
| **02** | [**Cláusula de Saldo 70% Vinculado a AQL 2.5 e Peso da Amostra-Padrão**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Redução silenciosa de materiais internos (bobinas CCA, células de lítio inferiores, paredes ABS mais finas) oculta por fotos de caixas fechadas; condiciona os **70% T/T finais** à aprovação **ISO 2859-1 Nível II AQL 2.5** e tolerância de **±1,5% no peso**. | [Calculadora AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=pt) · [QC da Equipe na China](https://chinabrandpath.com/pt/for-distributors/) |
| **03** | [**Conversão de LCL para FOB e Teto Vinculante de Taxas no Destino**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Cotações marítimas CIF LCL predatórias de `$0–$25/CBM` (`$5/CBM`) que viram cobranças surpresa de `$2.000+ USD` em desconsolidação CFS, CISF, DDC e retenção do `D/O` no porto de destino; converte para **FOB porto chinês** ou trava teto global em dólar. | [Auditor de Frete LCL](https://tools.chinabrandpath.com/lcl-quote-audit?lang=pt) · [Armadilha de Taxas LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=pt) |
| **04** | [**SOP de Vídeo-Verificação Anti-BEC com Carimbo e Recuperação em 48h**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Fraude de e-mail (BEC) desviando a remessa de 70% para contas offshore de fachada e sumiço do fornecedor após sinal de 30%; exige **chamada de vídeo de 90s carimbando com `Gongzhang` ao vivo** e notificação pelos **Arts. 509/577 do Código Civil da RPC**. | [Verificador USCC](https://tools.chinabrandpath.com/china-supplier-verifier?lang=pt) · [Resgate em 48h](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=pt) |

---

## 3. Principais Indicadores de Referência (2026–2027)

### A. Ano Novo Chinês 2027 (`cny-2027-est`): Parada Real de Produção e Cutoff de Embarque
- **Dia do Ano Novo Lunar:** `2027-02-06`
- **Janela Oficial Estimada:** `2027-02-05` a `2027-02-11` (7 dias)
- **Parada Efetiva das Fábricas Exportadoras:** **`2027-01-27` a `2027-02-22` (27 dias)**
- **Data Limite Recomendada de Embarque Pré-CNY:** **`2027-01-19`** (monte seu cronograma reverso no [Planejador de Parada CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=pt))

### B. Benchmark USCC 2026 de Marcas Exportadoras Chinesas (`n = 1.190` Marcas / `1.089` USCCs Verificados)
- **81,0% (`882 / 1.089`) Fabricantes Diretos:** Possuem escopo fabril verificado de produção/manufatura na SAMR, endereço em distrito industrial e linhas próprias de produção.
- **19,0% (`207 / 1.089`) Empresas de Marca OEM Asset-Light:** Detêm marcas registradas e P&D próprio enquanto terceirizam a montagem industrial em plantas OEM especializadas.
- **Estudo completo citado:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. Mudanças Aduaneiras e Tributárias de 2026 (EUA, México e Brasil)
- **Estados Unidos (`US`):** Elegibilidade de minimis da Seção 321 (`$800 USD`) **removida para mercadorias de origem China e Hong Kong (`CN`/`HK`)**; tarifas HTSUS + Seção 301 + tarifas recíprocas/IEEPA incidem desde `$0` sobre base `FOB`.
- **México (`MX`):** O crédito de **`16% IVA`** na importação (`CIF + IGI + 0,8% DTA`) só é recuperável quando desembaraçado formalmente em **`Pedimento A1`** sob o **`RFC`** e `Padrón de Importadores` do próprio comprador mexicano.
- **Brasil (`BR`):** Cascata sobre `CIF` (`II + IPI + PIS/COFINS-Importação + ICMS "por dentro"`); importação comercial B2B exige `CNPJ` ativo, habilitação **`RADAR/Siscomex`**, registro **`DUIMP`** e certificações compulsórias (`INMETRO`, `ANATEL`, `ANVISA`). Empresas no `Lucro Real` (e parcialmente no `Lucro Presumido`) recuperam créditos fiscais na entrada formal, ao contrário do `Simples Nacional`.

---

## 4. Uso para Desenvolvedores e Validação

Requer **Node.js ≥ 18** (zero dependências externas de `npm`).

```bash
# 1. Ressincronizar janelas de feriados fabris e prefixos industriais GB/T 2260
npm run sync

# 2. Validar esquemas JSON, integridade CSV RFC-4180, READMEs em 11 idiomas e regras de conteúdo
npm run verify
```

### Exemplo Rápido de Consumo (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`Cutoff de embarque CNY 2027: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const br = markets.markets.find((m) => m.countryCode === 'BR');
console.log(`${br.countryName}: base ${br.customsValuationBase} (${br.indirectTaxName})`);
```

---

## 5. Governança, Privacidade e Execução com Nossa Equipe na China

- **Cadência de Atualização:** O calendário de paradas fabris é revisado anualmente em novembro/dezembro após a publicação oficial do Conselho de Estado da RPC, mantendo estimativas lunares móveis de 24 meses (`-est`). A matriz tributária dos 10 mercados é revisada trimestralmente.
- **Privacidade e Apoio Presencial:** Este repositório nunca publica dados pessoais privados ou listas não verificadas. Para verificação presencial de fábricas, consolidação multimarcas de amostras, inspeção AQL pré-embarque ou distribuição de marcas PME chinesas verificadas com nossa **Equipe na China**, acesse [chinabrandpath.com/pt/for-distributors/](https://chinabrandpath.com/pt/for-distributors/) ou explore [chinabrandpath.com/pt/distributor-opportunities/](https://chinabrandpath.com/pt/distributor-opportunities/).

---

## 6. Como Citar

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Disponível em https://tools.chinabrandpath.com/?lang=pt e https://chinabrandpath.com/pt/for-distributors/
