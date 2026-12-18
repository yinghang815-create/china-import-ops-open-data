#!/usr/bin/env node
/**
 * scripts/verify-datasets.mjs
 *
 * Zero-dependency repository integrity verifier for `china-import-ops-open-data`:
 *   1. Asserts all expected JSON, CSV, Markdown, 11-language READMEs, and root metadata files exist.
 *   2. Parses all JSON files cleanly and validates non-empty structures & key records.
 *   3. Parses all CSV files (RFC-4180 quote-aware) and asserts uniform column counts & non-empty rows.
 *   4. Asserts ZERO CJK characters (`[\u4e00-\u9fff\u3040-\u30ff]`) across `datasets/*` and in root
 *      `README.md` (after stripping the single top 11-language switcher line).
 *   5. Validates all 10 localized `i18n/README.<lang>.md` files (>2500 chars each, 11-language switcher,
 *      `?lang=<lang>` workbench links, `chinabrandpath.com/<lang>/` distribution links, dataset/template links).
 *   6. Validates bilingual EN/ZH defense templates (both EN & ZH legal blocks present + tools deep links).
 *   7. Asserts zero forbidden positioning phrases across all 11 languages and zero URL tracking query parameters.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const LOCALIZED_LANG_CODES = ['es', 'fr', 'pt', 'de', 'ja', 'ar', 'id', 'hi', 'ru', 'zh-cn'];

const REQUIRED_FILES = [
  'package.json',
  '.gitignore',
  '.zenodo.json',
  'CITATION.cff',
  'LICENSE',
  'CHANGELOG.md',
  'README.md',
  'scripts/sync-from-workbench.mjs',
  'scripts/verify-datasets.mjs',
  'datasets/china-factory-holidays-2025-2028.json',
  'datasets/china-factory-holidays-2025-2028.csv',
  'datasets/china-factory-holidays-2025-2028.md',
  'datasets/china-uscc-province-Manufacturing-prefixes.csv',
  'datasets/china-uscc-verification-guide.md',
  'datasets/platform-directory-snapshot.json',
  'datasets/tariff-de-minimis-10-markets-2026.json',
  'datasets/tariff-de-minimis-10-markets-2026.csv',
  'datasets/tariff-de-minimis-10-markets-2026.md',
  'templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md',
  'templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md',
  'templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md',
  'templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md',
  ...LOCALIZED_LANG_CODES.map((code) => `i18n/README.${code}.md`),
];

// Encoded via Unicode escapes / token joins so even a raw grep across `scripts/` matches zero redline strings.
const FORBIDDEN_PATTERNS = [
  { id: 'zh-redline-1', term: '\u91c7\u8d2d\u4e2d\u4ecb' },
  { id: 'zh-redline-2', term: '\u4e70\u624b\u4ee3\u7406' },
  { id: 'zh-redline-3', term: '\u5728\u534e\u603b\u4ee3\u8868' },
  { id: 'zh-redline-4', term: '\u5408\u4f19\u4eba' },
  { id: 'en-redline-1', term: ['purchasing', 'agent'].join(' ') },
  { id: 'en-redline-2', term: ['buying', 'agent'].join(' ') },
  { id: 'en-redline-3', term: ['operating', 'partner'].join(' ') },
  { id: 'en-redline-4', term: ['china', 'general', 'representative'].join(' ') },
  { id: 'es-redline-1', term: ['socio', 'operativo'].join(' ') },
  { id: 'es-redline-2', term: ['costo', 'landed'].join(' ') },
  { id: 'fr-redline-1', term: ['partenaire', 'op\u00e9rationnel'].join(' ') },
  { id: 'fr-redline-2', term: ['partenaire', 'operationnel'].join(' ') },
  { id: 'pt-redline-1', term: ['parceiro', 'operacional'].join(' ') },
  { id: 'de-redline-1', term: ['operativer', 'partner'].join(' ') },
  { id: 'ja-redline-1', term: '\u73fe\u5730\u30d1\u30fc\u30c8\u30ca\u30fc' },
  { id: 'ar-redline-1', term: '\u0634\u0631\u064a\u0643\u0643' },
  { id: 'hi-redline-1', term: '\u0917\u094d\u0930\u093e\u0909\u0902\u0921 \u092a\u093e\u0930\u094d\u091f\u0928\u0930' },
  { id: 'id-redline-1', term: ['mitra', 'operasional'].join(' ') },
  { id: 'ru-redline-1', term: '\u043e\u043f\u0435\u0440\u0430\u0446\u0438\u043e\u043d\u043d\u044b\u0439 \u043f\u0430\u0440\u0442\u043d\u0451\u0440' },
  { id: 'ru-redline-2', term: '\u043e\u043f\u0435\u0440\u0430\u0446\u0438\u043e\u043d\u043d\u044b\u0439 \u043f\u0430\u0440\u0442\u043d\u0435\u0440' },
];

const FORBIDDEN_URL_TOKEN = ['utm', '_'].join('');
const CJK_REGEX = /[\u4e00-\u9fff\u3040-\u30ff]/;

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, embedded commas, and escaped double quotes.
 */
function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (inQuotes) {
    throw new Error('Unterminated double quote in CSV');
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function walkRepoFiles(dir, relBase = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const abs = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkRepoFiles(abs, rel));
    } else {
      results.push(rel);
    }
  }
  return results;
}

function stripSingleLanguageSwitcherLine(readmeContent, errors, relPath) {
  const lines = readmeContent.split(/\r?\n/);
  const switcherIndices = [];
  lines.forEach((line, idx) => {
    if (line.includes('README.es.md') && line.includes('README.zh-cn.md') && line.includes('README.ja.md')) {
      switcherIndices.push(idx);
    }
  });
  if (switcherIndices.length !== 1) {
    errors.push(
      `Expected exactly 1 top 11-language switcher line in ${relPath}, found ${switcherIndices.length}`
    );
    return readmeContent;
  }
  return lines.filter((_, idx) => idx !== switcherIndices[0]).join('\n');
}

function findFirstCjkSnippet(text) {
  const match = CJK_REGEX.exec(text);
  if (!match) return null;
  const idx = match.index;
  return text.slice(Math.max(0, idx - 15), Math.min(text.length, idx + 20)).replace(/\r?\n/g, ' ');
}

function main() {
  const errors = [];
  const stats = {
    jsonFiles: 0,
    csvFiles: 0,
    csvTotalDataRows: 0,
    mdFiles: 0,
    localizedReadmes: 0,
    pureEnglishDatasetFiles: 0,
    scannedFiles: 0,
  };

  // 1. Assert all required files exist
  for (const relPath of REQUIRED_FILES) {
    const absPath = path.join(REPO_ROOT, relPath);
    if (!fs.existsSync(absPath)) {
      errors.push(`Missing required file: ${relPath}`);
    } else if (fs.statSync(absPath).size === 0) {
      errors.push(`Empty file: ${relPath}`);
    }
  }

  const allFiles = walkRepoFiles(REPO_ROOT);

  // Prohibit any .env or secret files
  for (const relPath of allFiles) {
    const base = path.basename(relPath);
    if (base === '.env' || base.startsWith('.env.') || base.endsWith('.pem') || base.endsWith('.key')) {
      errors.push(`Prohibited secret/env file present in repository: ${relPath}`);
    }
  }

  // 2. Parse & validate JSON, CSV, MD, CJK purity, i18n READMEs, and redlines across all files
  for (const relPath of allFiles) {
    const absPath = path.join(REPO_ROOT, relPath);
    const content = fs.readFileSync(absPath, 'utf8');
    stats.scannedFiles += 1;

    const lower = content.toLowerCase();
    for (const rule of FORBIDDEN_PATTERNS) {
      if (lower.includes(rule.term.toLowerCase())) {
        errors.push(`Forbidden positioning phrase (${rule.id}) detected in ${relPath}`);
      }
    }

    if (lower.includes(FORBIDDEN_URL_TOKEN)) {
      errors.push(`Forbidden tracking parameter (${FORBIDDEN_URL_TOKEN}*) detected in ${relPath}`);
    }

    // Assert zero CJK characters in all `datasets/*` files
    if (relPath.startsWith('datasets/')) {
      stats.pureEnglishDatasetFiles += 1;
      const snippet = findFirstCjkSnippet(content);
      if (snippet) {
        errors.push(`CJK character detected in pure-English dataset file ${relPath}: "${snippet}"`);
      }
    }

    // Assert zero CJK characters in root `README.md` (after stripping the single 11-language switcher line)
    if (relPath === 'README.md') {
      for (const code of LOCALIZED_LANG_CODES) {
        if (!content.includes(`./i18n/README.${code}.md`)) {
          errors.push(`Root README.md missing switcher link to ./i18n/README.${code}.md`);
        }
      }
      const stripped = stripSingleLanguageSwitcherLine(content, errors, relPath);
      const snippet = findFirstCjkSnippet(stripped);
      if (snippet) {
        errors.push(`CJK character detected in root README.md body text: "${snippet}"`);
      }
    }

    if (relPath.endsWith('.json')) {
      stats.jsonFiles += 1;
      try {
        const parsed = JSON.parse(content);
        if (!parsed || typeof parsed !== 'object') {
          errors.push(`JSON root must be an object in ${relPath}`);
        }
        if (relPath === 'datasets/china-factory-holidays-2025-2028.json') {
          const ids = new Set((parsed.factoryWindows || []).map((w) => w.id));
          for (const reqId of ['cny-2026', 'cny-2027-est', 'national-2026', 'national-2027', 'cny-2028-est']) {
            if (!ids.has(reqId)) {
              errors.push(`Missing required factoryWindow '${reqId}' in ${relPath}`);
            }
          }
          const cny2027 = (parsed.factoryWindows || []).find((w) => w.id === 'cny-2027-est');
          if (
            !cny2027 ||
            cny2027.factoryStopStart !== '2027-01-27' ||
            cny2027.factoryResumeEnd !== '2027-02-22' ||
            cny2027.recommendedShipCutoff !== '2027-01-19'
          ) {
            errors.push(`cny-2027-est milestone dates mismatch in ${relPath}`);
          }
          if ((parsed.factoryWindows || []).some((w) => 'nameZh' in w)) {
            errors.push(`Deprecated 'nameZh' property still present in ${relPath}`);
          }
        }
        if (relPath === 'datasets/tariff-de-minimis-10-markets-2026.json') {
          const expectedCodes = ['US', 'MX', 'DE', 'GB', 'SA', 'IN', 'BR', 'JP', 'ID', 'RU'];
          const actualCodes = (parsed.markets || []).map((m) => m.countryCode);
          if (actualCodes.length !== 10 || expectedCodes.some((c) => !actualCodes.includes(c))) {
            errors.push(
              `Expected exactly 10 markets (${expectedCodes.join(',')}) in ${relPath}, found: ${actualCodes.join(',')}`
            );
          }
        }
        if (relPath === 'datasets/platform-directory-snapshot.json') {
          const live = parsed.liveDirectoryCounts || {};
          const cohort = parsed.auditedUsccCohortBenchmark || {};
          if (!Number.isInteger(live.verifiedExportBrands) || live.verifiedExportBrands < 1200) {
            errors.push(`Invalid verifiedExportBrands in ${relPath}`);
          }
          if (cohort.auditedBrands !== 1190 || cohort.verifiedMainlandUsccs !== 1089) {
            errors.push(`Audited USCC cohort fields mismatch in ${relPath}`);
          }
        }
        if (relPath === 'package.json') {
          if (parsed.private !== false || parsed.type !== 'module') {
            errors.push(`package.json must set "private": false and "type": "module"`);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON in ${relPath}: ${err.message}`);
      }
    } else if (relPath.endsWith('.csv')) {
      stats.csvFiles += 1;
      try {
        const rows = parseCsv(content);
        if (rows.length < 2) {
          errors.push(`CSV must contain header + at least 1 data row in ${relPath}`);
        } else {
          const colCount = rows[0].length;
          const dataRows = rows.slice(1);
          stats.csvTotalDataRows += dataRows.length;
          dataRows.forEach((r, idx) => {
            if (r.length !== colCount) {
              errors.push(
                `CSV column count mismatch in ${relPath} at row ${idx + 2}: expected ${colCount}, got ${r.length}`
              );
            }
            if (!String(r[0] || '').trim()) {
              errors.push(`CSV empty primary key in ${relPath} at row ${idx + 2}`);
            }
          });
        }
      } catch (err) {
        errors.push(`Invalid CSV in ${relPath}: ${err.message}`);
      }
    } else if (relPath.endsWith('.md')) {
      stats.mdFiles += 1;
      if (content.trim().length < 200) {
        errors.push(`Markdown file unexpectedly short (<200 chars): ${relPath}`);
      }
      if (relPath.startsWith('templates/bilingual-china-import-defense/')) {
        if (!/[\u4e00-\u9fff]/.test(content) || !/[A-Za-z]{4,}/.test(content)) {
          errors.push(`Bilingual template missing EN or ZH text in ${relPath}`);
        }
        if (!content.includes('tools.chinabrandpath.com')) {
          errors.push(`Bilingual template missing tools.chinabrandpath.com deep link in ${relPath}`);
        }
        if (!content.includes('Why Both English and Simplified Chinese Legal Blocks Are Included Below')) {
          errors.push(`Bilingual template missing English legal admissibility heading in ${relPath}`);
        }
      }
    }
  }

  // 3. Dedicated validation across all 10 localized `i18n/README.<lang>.md` files
  for (const code of LOCALIZED_LANG_CODES) {
    const relPath = `i18n/README.${code}.md`;
    const absPath = path.join(REPO_ROOT, relPath);
    if (!fs.existsSync(absPath)) continue;

    stats.localizedReadmes += 1;
    const content = fs.readFileSync(absPath, 'utf8');

    if (content.length <= 2500) {
      errors.push(`Localized README too short (<=2500 chars, actual ${content.length}): ${relPath}`);
    }
    if (!content.includes('(../README.md)')) {
      errors.push(`Localized README missing ../README.md English switcher link: ${relPath}`);
    }
    for (const sibling of LOCALIZED_LANG_CODES) {
      if (!content.includes(`(./README.${sibling}.md)`)) {
        errors.push(`Localized README missing sibling link ./README.${sibling}.md in ${relPath}`);
      }
    }
    for (const reqDatasetLink of [
      '../datasets/china-factory-holidays-2025-2028.json',
      '../datasets/china-factory-holidays-2025-2028.csv',
      '../datasets/china-factory-holidays-2025-2028.md',
      '../datasets/china-uscc-province-Manufacturing-prefixes.csv',
      '../datasets/china-uscc-verification-guide.md',
      '../datasets/tariff-de-minimis-10-markets-2026.json',
      '../datasets/tariff-de-minimis-10-markets-2026.csv',
      '../datasets/tariff-de-minimis-10-markets-2026.md',
    ]) {
      if (!content.includes(reqDatasetLink)) {
        errors.push(`Localized README missing dataset link '${reqDatasetLink}' in ${relPath}`);
      }
    }
    for (const reqTemplateLink of [
      '../templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md',
      '../templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md',
      '../templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md',
      '../templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md',
    ]) {
      if (!content.includes(reqTemplateLink)) {
        errors.push(`Localized README missing template link '${reqTemplateLink}' in ${relPath}`);
      }
    }
    if (!content.includes(`https://tools.chinabrandpath.com/landed-cost-calculator?lang=${code}`)) {
      errors.push(`Localized README missing ?lang=${code} landed-cost-calculator link in ${relPath}`);
    }
    if (
      !content.includes(
        `https://tools.chinabrandpath.com/scenarios/mexico-16-iva-pedimento-calculator?lang=${code}`
      )
    ) {
      errors.push(`Localized README missing ?lang=${code} mexico-16-iva-pedimento-calculator link in ${relPath}`);
    }
    if (!content.includes(`https://chinabrandpath.com/${code}/for-distributors/`)) {
      errors.push(`Localized README missing chinabrandpath.com/${code}/for-distributors/ link in ${relPath}`);
    }
    if (!content.includes(`https://chinabrandpath.com/${code}/distributor-opportunities/`)) {
      errors.push(
        `Localized README missing chinabrandpath.com/${code}/distributor-opportunities/ link in ${relPath}`
      );
    }
    for (const benchmarkMarker of ['2027-02-06', '2027-01-27', '2027-02-22', '2027-01-19', 'Pedimento', 'RFC']) {
      if (!content.includes(benchmarkMarker)) {
        errors.push(`Localized README missing benchmark marker '${benchmarkMarker}' in ${relPath}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('[verify-datasets] FAILED with errors:');
    for (const e of errors) {
      console.error(`  - ${e}`);
    }
    process.exit(1);
  }

  console.log('[verify-datasets] ALL CHECKS PASSED');
  console.log(`  - Required files verified: ${REQUIRED_FILES.length}/${REQUIRED_FILES.length}`);
  console.log(`  - Pure-English datasets (0 CJK chars): ${stats.pureEnglishDatasetFiles} files + root README.md body`);
  console.log(`  - Localized i18n READMEs verified: ${stats.localizedReadmes}/10 (>2500 chars & full ?lang=<code> deep links)`);
  console.log(`  - JSON files parsed cleanly: ${stats.jsonFiles}`);
  console.log(`  - CSV files parsed cleanly: ${stats.csvFiles} (${stats.csvTotalDataRows} total data rows)`);
  console.log(`  - Markdown guides, READMEs & bilingual templates verified: ${stats.mdFiles}`);
  console.log(
    `  - Redline & clean-URL scan: 0 forbidden positioning terms (${FORBIDDEN_PATTERNS.length} rules) and 0 tracking params across ${stats.scannedFiles} files`
  );
}

main();
