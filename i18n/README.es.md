# Datos Abiertos para Importar de China y Plantillas Bilingües de Defensa Contractual

[English](../README.md) · [**Español**](./README.es.md) · [Français](./README.fr.md) · [Português](./README.pt.md) · [Deutsch](./README.de.md) · [日本語](./README.ja.md) · [العربية](./README.ar.md) · [Bahasa Indonesia](./README.id.md) · [हिन्दी](./README.hi.md) · [Русский](./README.ru.md) · [简体中文](./README.zh-cn.md)

[![Mesa de Trabajo para Importadores](https://img.shields.io/badge/Workbench_en_Vivo-tools.chinabrandpath.com-0f766e?style=flat-square)](https://tools.chinabrandpath.com/?lang=es)
[![Distribución de Marcas Verificadas](https://img.shields.io/badge/Distribuci%C3%B3n_B2B-chinabrandpath.com-1d4ed8?style=flat-square)](https://chinabrandpath.com/es/for-distributors/)
[![Licencia de Datos: CC BY 4.0](https://img.shields.io/badge/Datasets-CC_BY_4.0-f59e0b?style=flat-square)](../LICENSE)
[![Código y Plantillas: MIT](https://img.shields.io/badge/C%C3%B3digo_y_Plantillas-MIT-10b981?style=flat-square)](../LICENSE)
[![Última Actualización](https://img.shields.io/badge/Actualizado-2026--11--29-475569?style=flat-square)](../CHANGELOG.md)

Conjuntos de datos públicos, citados y legibles por máquina (`JSON` / `CSV` / `Markdown`) junto con **plantillas operativas bilingües inglés–chino (`EN/ZH`) listas para copiar y pegar** diseñadas para importadores B2B, distribuidores regionales en Latinoamérica, EE. UU. y España, agentes aduanales y desarrolladores de software de comercio exterior que operan con fabricantes de China continental.

Mantenido por **ChinaBrandPath**:
- **[tools.chinabrandpath.com/?lang=es](https://tools.chinabrandpath.com/?lang=es)** — Mesa de trabajo gratuita, sin registro y 100% local en el navegador para calcular **Costo Puesto en Almacén** multi-SKU, validar códigos USCC chinos de 18 dígitos, planificar cortes de embarque previos al Año Nuevo Chino (CNY), auditar fletes marítimos LCL, calcular muestreo ISO 2859-1 AQL y gestionar disputas con proveedores.
- **[chinabrandpath.com/es/for-distributors/](https://chinabrandpath.com/es/for-distributors/)** — Plataforma de distribución de marcas PYME chinas verificadas respaldada por nuestro **Equipo en China** (verificación presencial de fábrica, consolidación multimarca de muestras, inspección AQL pre-embarque y despacho transparente FOB/CIF/DDP).

---

## Acceso Rápido: Calculadoras Locales en el Navegador (Español)

[![Calculadora de Costo Puesto](https://img.shields.io/badge/Calculadora-Costo_Puesto_Multi--SKU-0d9488?style=for-the-badge)](https://tools.chinabrandpath.com/landed-cost-calculator?lang=es)
[![Planificador CNY 2027](https://img.shields.io/badge/Planificador-Paro_CNY_2027-dc2626?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=es)
[![Verificador USCC 18 Dígitos](https://img.shields.io/badge/Verificador-USCC_China_18_D%C3%ADgitos-2563eb?style=for-the-badge)](https://tools.chinabrandpath.com/china-supplier-verifier?lang=es)
[![Simulador Sección 321 EE. UU.](https://img.shields.io/badge/Escenario-Eliminaci%C3%B3n_Secci%C3%B3n_321_EE._UU.-7c3aed?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=es)
[![Calculadora México 16% IVA Pedimento](https://img.shields.io/badge/Escenario-M%C3%A9xico_16%25_IVA_y_Pedimento-ea580c?style=for-the-badge)](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=es)
[![Marcas Chinas Verificadas](https://img.shields.io/badge/Distribuci%C3%B3n-Marcas_PYME_Chinas_Verificadas-1e293b?style=for-the-badge)](https://chinabrandpath.com/es/distributor-opportunities/)

---

## 1. Índice de Conjuntos de Datos Abiertos (`../datasets/`)

Todos los datos estructurados se publican bajo licencia **CC-BY-4.0** y son validados automáticamente mediante `npm run verify` sin dependencias externas.

| Dominio del Dataset | Archivos Legibles por Máquina | Guía Técnica en Markdown | Cobertura Principal y Puntos Clave |
| :--- | :--- | :--- | :--- |
| **Festivos de Fábricas en China y Cortes Portuarios (2025–2028)** | [JSON](../datasets/china-factory-holidays-2025-2028.json) · [CSV](../datasets/china-factory-holidays-2025-2028.csv) | [Tabla y Márgenes Portuarios](../datasets/china-factory-holidays-2025-2028.md) | 14 ventanas operativas de paro fabril (`cny-2025` a `cny-2028-est`), diferencia entre feriado oficial y **paro real de planta de 27 días**, **fecha límite segura CNY 2027 (`2027-01-19`)** y colchones FCL/LCL por puerto chino. |
| **Prefijos USCC de 18 Dígitos y Estudio de Fabricantes 2026** | [CSV (54 Polos)](../datasets/china-uscc-province-Manufacturing-prefixes.csv) | [Guía GB 32100-2015](../datasets/china-uscc-verification-guide.md) | Algoritmo de dígito verificador `MOD 31` (**GB 32100-2015**), 54 prefijos industriales `91XXXXXX` (`Shenzhen`, `Foshan`, `Taizhou`, `Yiwu`) y el **benchmark 2026 de 1,190 marcas exportadoras chinas** (`81.0%` fábricas directas vs. `19.0%` marcas OEM). |
| **Aranceles, Recuperación de IVA y De Minimis en 10 Mercados (2026)** | [JSON](../datasets/tariff-de-minimis-10-markets-2026.json) · [CSV](../datasets/tariff-de-minimis-10-markets-2026.csv) | [Matriz de 10 Mercados y Fórmulas](../datasets/tariff-de-minimis-10-markets-2026.md) | Base aduanera (`FOB` vs. `CIF`) en `US, MX, DE, GB, SA, IN, BR, JP, ID, RU`, acreditamiento fiscal B2B del IVA de importación, **eliminación de la Sección 321 ($800 USD) en EE. UU.** y **reglas de México 16% IVA con `Pedimento A1` y `RFC`**. |

---

## 2. Plantillas Bilingües `EN/ZH` de Defensa para Compras en China (`../templates/`)

Anexos contractuales, cláusulas para Órdenes de Compra (PO) y protocolos anti-fraude redactados en **inglés y chino simplificado** bajo licencia **MIT**. En China continental, los tribunales populares y los supervisores de taller exigen texto en chino simplificado vinculado al **USCC de 18 dígitos** y sellado con el **sello rojo oficial de la empresa (`Gongzhang`)** para su ejecución directa sin demoras de traducción pericial:

| # | Plantilla Bilingüe (`EN/ZH`) | Riesgo Operativo que Previene | Herramienta Vinculada (`?lang=es`) |
| :---: | :--- | :--- | :--- |
| **01** | [**Anexo de Propiedad y Liberación de Moldes y Herramentales**](../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md) | Fábricas OEM que alegan "derechos compartidos de desarrollo" y retienen moldes de inyección como rehén tras subir precios 20%–30%; blinda el 100% del título legal, placa remachada, no competencia y **liberación obligatoria en 7 días hábiles**. | [Guía de Secuestro de Moldes](https://tools.chinabrandpath.com/pitfalls/mold-tooling-ownership-hostage?lang=es) · [Auditor de Contratos](https://tools.chinabrandpath.com/distribution-agreement-auditor?lang=es) |
| **02** | [**Cláusula de Saldo 70% Sujeto a AQL 2.5 y Peso de Muestra Sellada**](../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md) | Sustitución silenciosa de materiales internos (bobinado de aluminio recubierto de cobre, celdas de menor capacidad mAh, paredes ABS más delgadas); condiciona el **70% T/T final** a aprobar **ISO 2859-1 Nivel II AQL 2.5** y tolerancia de **±1.5% en peso neto**. | [Calculadora AQL](https://tools.chinabrandpath.com/aql-inspection-audit?lang=es) · [QC del Equipo en China](https://chinabrandpath.com/es/for-distributors/) |
| **03** | [**Conversión de LCL a FOB y Tope Vinculante de Gastos en Destino**](../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md) | Cotizaciones LCL CIF engañosas de `$0–$25/CBM` (`$5/CBM`) que terminan en cobros sorpresa de `$2,000+ USD` por desconsolidación CFS, CISF, DDC y retención del `D/O` al arribar a Manzanillo, Veracruz, Callao o Los Ángeles. | [Auditor de Flete LCL](https://tools.chinabrandpath.com/lcl-quote-audit?lang=es) · [Trampa Portuaria LCL](https://tools.chinabrandpath.com/pitfalls/lcl-freight-port-fee-trap?lang=es) |
| **04** | [**SOP de Video-Verificación Anti-BEC y Recuperación de Anticipo en 48h**](../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md) | Correos interceptados (BEC) que desvían el pago del 70% a cuentas pantalla offshore y proveedores que desaparecen tras cobrar el 30% de anticipo; exige **videollamada de 90s sellando en vivo con `Gongzhang`** y requerimiento bajo **Art. 509/577 del Código Civil de la RPC**. | [Verificador USCC](https://tools.chinabrandpath.com/china-supplier-verifier?lang=es) · [Rescate en 48h](https://tools.chinabrandpath.com/sourcing-pitfall-rescue?lang=es) |

---

## 3. Indicadores de Referencia 2026–2027

### A. Año Nuevo Chino 2027 (`cny-2027-est`): Ventana Real de Paro y Fecha de Corte
- **Día del Año Nuevo Lunar:** `2027-02-06`
- **Feriado Oficial Estimado:** `2027-02-05` al `2027-02-11` (7 días)
- **Paro Efectivo en Plantas de Exportación:** **`2027-01-27` al `2027-02-22` (27 días)**
- **Fecha Límite Segura de Embarque Pre-CNY:** **`2027-01-19`** (calcule su cronograma inverso de PO e inspección en el [Planificador de Paro CNY 2027](https://tools.chinabrandpath.com/scenarios/china-cny-2027-factory-shutdown-planner?lang=es))

### B. Benchmark USCC 2026 de Marcas Exportadoras Chinas (`n = 1,190` Marcas / `1,089` USCC Verificados)
- **81.0% (`882 / 1,089`) Fabricantes Directos:** Cuentan con giro industrial verificado de producción/manufactura ante SAMR, domicilio en polígono industrial y líneas propias de ensamble.
- **19.0% (`207 / 1,089`) Marcas OEM de Activos Ligeros:** Poseen propiedad intelectual de marca e I+D mientras subcontratan el ensamble masivo a plantas OEM especializadas.
- **Estudio primario citado:** [Chinese Export Brands: Direct Manufacturer vs. OEM USCC Benchmark (2026)](https://chinabrandpath.com/guides/chinese-export-brands-direct-manufacturer-vs-oem-uscc-benchmark/)

### C. Cambios Aduaneros 2026 en De Minimis, `Pedimento` e IVA de Importación
- **México (`MX`) — Regla del `16% IVA`, `Pedimento A1` y `RFC`:** El `16% de IVA` de importación (calculado sobre `CIF + arancel IGI + 0.8% DTA`) es **100% acreditable** únicamente cuando el importador mexicano despacha formalmente mediante **`Pedimento A1`** bajo su propio **`RFC`** y **`Padrón de Importadores`** activo (permitiendo además emitir facturas `CFDI` legales). Comprar bajo esquemas informales "DDP todo incluido" hace perder el 16% de crédito fiscal de IVA y expone la carga a embargo. Compare ambos escenarios en la [Calculadora México 16% IVA y Pedimento](https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=es).
- **Estados Unidos (`US`) — Eliminación de la Sección 321 (`$800 USD`) para Origen China:** La franquicia libre de aranceles de `$800 USD` (Sección 321) **quedó eliminada para mercancía de origen China y Hong Kong (`CN`/`HK`)**; todo envío comercial paga aranceles HTSUS + Sección 301 + tarifas recíprocas/IEEPA desde `$0` sobre base `FOB`. Simule el impacto por SKU en la [Calculadora Sección 321 de EE. UU.](https://tools.chinabrandpath.com/scenarios/us-section-321-de-minimis-calculator?lang=es).

---

## 4. Uso para Desarrolladores y Validación Local

Requiere **Node.js ≥ 18** (cero dependencias externas de `npm`).

```bash
# 1. Sincronizar ventanas de festivos y prefijos industriales GB/T 2260
npm run sync

# 2. Validar esquemas JSON, integridad CSV RFC-4180, READMEs en 11 idiomas y reglas editoriales
npm run verify
```

### Ejemplo Rápido de Consumo (Node.js / ESM)

```javascript
import holidays from '../datasets/china-factory-holidays-2025-2028.json' with { type: 'json' };
import markets from '../datasets/tariff-de-minimis-10-markets-2026.json' with { type: 'json' };

const cny2027 = holidays.factoryWindows.find((w) => w.id === 'cny-2027-est');
console.log(`Corte de embarque CNY 2027: ${cny2027.recommendedShipCutoff}`); // 2027-01-19

const mx = markets.markets.find((m) => m.countryCode === 'MX');
console.log(`${mx.countryName}: ${mx.standardVatGstPct}% IVA (base ${mx.customsValuationBase})`);
```

---

## 5. Gobernanza, Privacidad y Ejecución en Origen

- **Cadencia de Actualización:** El calendario de paros fabriles se revisa cada noviembre/diciembre tras el anuncio oficial del Consejo de Estado de China, manteniendo proyecciones lunares a 24 meses (`-est`). La matriz arancelaria de 10 mercados se actualiza trimestralmente ante decretos del SAT/DOF, CBP/USTR y la UE.
- **Privacidad y Verificación en Terreno:** Este repositorio nunca publica datos personales privados ni listas no verificadas. Para solicitar verificación presencial de fábricas, consolidación multimarca de muestras, etiquetado `NOM-050` en origen, inspección AQL pre-embarque o distribución de marcas chinas verificadas con nuestro **Equipo en China**, visite [chinabrandpath.com/es/for-distributors/](https://chinabrandpath.com/es/for-distributors/) o explore [chinabrandpath.com/es/distributor-opportunities/](https://chinabrandpath.com/es/distributor-opportunities/).

---

## 6. Cómo Citar este Repositorio

> ChinaBrandPath Open Data (2026). *China Import Operations Open Data & Bilingual Defense Templates (v1.1.0)*. Disponible en https://tools.chinabrandpath.com/?lang=es y https://chinabrandpath.com/es/for-distributors/
