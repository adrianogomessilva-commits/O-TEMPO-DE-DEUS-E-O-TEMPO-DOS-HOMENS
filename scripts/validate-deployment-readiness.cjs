#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const errors = [];
const warnings = [];
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const exists = file => fs.existsSync(path.join(root, file));

function resolveLocalReference(reference) {
  const clean = reference.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith('#') || /^(?:[a-z]+:|\/\/)/i.test(clean)) return null;
  const decoded = decodeURIComponent(clean);
  const resolved = path.posix.normalize(path.posix.join('.', decoded.replace(/^\.\//, '')));
  if (resolved === '..' || resolved.startsWith('../') || path.posix.isAbsolute(resolved)) {
    errors.push(`Local path escapes repository root: ${reference}`);
    return null;
  }
  return resolved;
}

function requireFile(file, label) {
  if (!exists(file)) errors.push(`${label} is missing: ${file}`);
}

requireFile('index.html', 'Site entry point');
requireFile('styles.css', 'Main stylesheet');
requireFile('app.js', 'Application script');
requireFile('manifest.webmanifest', 'PWA manifest');
requireFile('service-worker.js', 'Service worker');

const html = read('index.html');
const readme = read('README.md');
if (!/GENIALIDADE PRODUÇÕES/.test(readme) || !/ARTES/.test(readme)) {
  errors.push('Project identity must preserve the GENIALIDADE PRODUÇÕES → ARTES editorial placement.');
}
if (/independente da GENIALIDADE PRODUÇÕES|projeto editorial e digital independente/i.test(readme)) {
  errors.push('Project documentation must not describe this work as independent from GENIALIDADE PRODUÇÕES.');
}
if (!/GENIALIDADE PRODUÇÕES/.test(html) || !/ARTES/.test(html)) {
  errors.push('The public site must visibly identify GENIALIDADE PRODUÇÕES and its ARTES area.');
}
for (const match of html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
  const tag = match[0].slice(0, match[0].indexOf('>') + 1);
  if (/rel=["'](?:manifest|stylesheet)["']/i.test(tag) || /^<script/i.test(tag)) {
    const local = resolveLocalReference(match[1]);
    if (local) requireFile(local, 'Required HTML dependency');
  }
}

const manifest = JSON.parse(read('manifest.webmanifest'));
if (manifest.lang !== 'pt-BR') errors.push('PWA manifest must declare lang=pt-BR.');
if (manifest.start_url !== './') errors.push('PWA start_url must remain relative to the deployment root.');
if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) errors.push('PWA manifest must declare at least one icon.');
for (const icon of manifest.icons || []) {
  const local = resolveLocalReference(icon.src);
  if (local) requireFile(local, 'PWA icon');
}

const sw = read('service-worker.js');
const shellMatch = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/);
if (!shellMatch) {
  errors.push('Could not inspect the service-worker app shell.');
} else {
  for (const match of shellMatch[1].matchAll(/["']([^"']+)["']/g)) {
    const local = resolveLocalReference(match[1]);
    if (local) requireFile(local, 'Precached app-shell resource');
  }
}

if (!exists('assets/capa-frente-tempo-de-deus.webp')) {
  warnings.push('Approved cover image is not present yet; the site must retain its explicit visual placeholder.');
}

const catalog = JSON.parse(read('bible/catalog.json'));
for (const edition of catalog.translations || []) {
  if (edition.importStatus !== 'not-imported' && edition.importStatus !== 'imported-and-verified') {
    errors.push(`Unrecognized import state for Bible edition: ${edition.id}`);
  }
  if (edition.importStatus === 'imported-and-verified' && !edition.contentHash) {
    errors.push(`Imported Bible edition has no content hash: ${edition.id}`);
  }
}

for (const warning of warnings) console.warn(`WARNING: ${warning}`);
for (const error of errors) console.error(`ERROR: ${error}`);
if (errors.length) {
  console.error(`Deployment preflight failed with ${errors.length} error(s).`);
  process.exitCode = 1;
} else {
  console.log('Deployment preflight passed: entry point, required dependencies, PWA manifest, precache and Bible catalog state are consistent.');
  console.log(`Warnings: ${warnings.length}. Production publication still requires human review and explicit authorization.`);
}
