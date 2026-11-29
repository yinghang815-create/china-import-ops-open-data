#!/usr/bin/env node
/**
 * scripts/verify-datasets.mjs
 *
 * Zero-dependency repository integrity verifier for `china-import-ops-open-data`:
 *   1. Asserts all expected JSON, CSV, Markdown, and root metadata files exist.
 *   2. Parses all JSON files cleanly and validates non-empty structures & key records.
 *   3. Parses all CSV files (RFC-4180 quote-aware) and asserts uniform column counts & non-empty rows.
 *   4. Validates Markdown guides and bilingual EN/ZH defense templates (non-empty, bilingual presence, clean links).
 *   5. Asserts zero forbidden positioning phrases and zero URL tracking query parameters across ALL files.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const REQUIRED_FILES = [
  'package.json',
  '.gitignore',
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
  'datasets/tariff-de-minimis-10-markets-2026.json',
  'datasets/tariff-de-minimis-10-markets-2026.csv',
  'datasets/tariff-de-minimis-10-markets-2026.md',
  'templates/bilingual-china-import-defense/01-custom-mold-tooling-ownership-addendum.md',
  'templates/bilingual-china-import-defense/02-aql-25-pre-shipment-balance-clause.md',
  'templates/bilingual-china-import-defense/03-lcl-fob-destination-fee-cap-confirmation.md',
  'templates/bilingual-china-import-defense/04-bec-wire-change-and-48h-deposit-recovery-sop.md',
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
];

const FORBIDDEN_URL_TOKEN = ['utm', '_'].join('');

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

function main() {
  const errors = [];
  const stats = {
    jsonFiles: 0,
    csvFiles: 0,
    csvTotalDataRows: 0,
    mdFiles: 0,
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

  // 2. Parse & validate JSON, CSV, MD, and scan all files for redlines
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
  console.log(`  - JSON files parsed cleanly: ${stats.jsonFiles}`);
  console.log(`  - CSV files parsed cleanly: ${stats.csvFiles} (${stats.csvTotalDataRows} total data rows)`);
  console.log(`  - Markdown guides & bilingual templates verified: ${stats.mdFiles}`);
  console.log(
    `  - Redline & clean-URL scan: 0 forbidden positioning terms (${FORBIDDEN_PATTERNS.length} rules) and 0 tracking params across ${stats.scannedFiles} files`
  );
}

main();
