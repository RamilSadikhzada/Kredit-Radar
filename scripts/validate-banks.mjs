// Lightweight validator for src/data/banks.json
// - Validates JSON syntax with position -> line:col
// - Checks required fields and currencies
// - Warns if logo files are missing under public/

import fs from 'node:fs';
import path from 'node:path';

const file = path.join(process.cwd(), 'src', 'data', 'banks.json');
const publicDir = path.join(process.cwd(), 'public');

function posToLineCol(text, pos) {
  const upTo = text.slice(0, pos);
  const lines = upTo.split(/\r?\n/);
  const line = lines.length; // 1-based
  const col = (lines[lines.length - 1] || '').length + 1; // 1-based
  return { line, col };
}

function fail(msg) {
  console.error(`[validate-banks] ERROR: ${msg}`);
  process.exit(1);
}

function warn(msg) {
  console.warn(`[validate-banks] WARN: ${msg}`);
}

const requiredCurrencies = ['AZN', 'USD'];

let raw;
try {
  raw = fs.readFileSync(file, 'utf8');
} catch (e) {
  fail(`Cannot read ${file}: ${e.message}`);
}

let data;
try {
  data = JSON.parse(raw);
} catch (e) {
  const m = String(e.message).match(/position\s(\d+)/i);
  if (m) {
    const pos = Number(m[1]);
    const { line, col } = posToLineCol(raw, pos);
    fail(`Invalid JSON at ${path.relative(process.cwd(), file)}:${line}:${col} (pos ${pos}). ${e.message}`);
  }
  fail(`Invalid JSON: ${e.message}`);
}

if (!Array.isArray(data)) {
  fail('Root must be an array of bank objects');
}

const ids = new Set();
data.forEach((b, i) => {
  const where = `item ${i + 1}`;
  if (!b || typeof b !== 'object') fail(`${where}: must be an object`);
  if (!b.id || typeof b.id !== 'string') fail(`${where}: missing string id`);
  if (ids.has(b.id)) fail(`${where}: duplicate id "${b.id}"`);
  ids.add(b.id);
  if (!b.name || typeof b.name !== 'string') fail(`${where}: missing string name`);
  if (!b.logo || typeof b.logo !== 'string') fail(`${where}: missing string logo path`);
  if (!b.rates || typeof b.rates !== 'object') fail(`${where}: missing rates`);
  for (const c of requiredCurrencies) {
    if (typeof b.rates[c] !== 'number' || !Number.isFinite(b.rates[c])) {
      fail(`${where}: rates.${c} must be a finite number`);
    }
  }
  // Logo existence warning
  const logoPath = b.logo.startsWith('/') ? b.logo.slice(1) : b.logo;
  const absLogo = path.join(publicDir, logoPath);
  if (!fs.existsSync(absLogo)) {
    warn(`${where} (id=${b.id}): logo file not found at public/${logoPath}`);
  }
});

console.log(`[validate-banks] OK: ${data.length} banks validated`);
