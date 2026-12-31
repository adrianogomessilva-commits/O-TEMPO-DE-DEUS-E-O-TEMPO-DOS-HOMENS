'use strict';

const fs = require('node:fs');
const path = require('node:path');

const IMPORTED = 'imported-and-verified';
const NOT_IMPORTED = 'not-imported';

function validateBibleCatalog(catalog, registry) {
  const errors = [];
  const add = message => errors.push(message);
  if (!catalog || catalog.schemaVersion !== 1 || !Array.isArray(catalog.translations)) {
    return ['catalog: schemaVersion 1 and translations array are required'];
  }
  if (!registry || registry.schema_version !== 1 || !Array.isArray(registry.translations)) {
    return ['registry: schema_version 1 and translations array are required'];
  }
  const uniqueMap = (items, label) => {
    const map = new Map();
    for (const item of items) {
      if (!item || typeof item.id !== 'string' || !item.id.trim()) {
        add(label + ': every edition needs a non-empty id');
        continue;
      }
      if (map.has(item.id)) add(label + ': duplicate edition id ' + item.id);
      else map.set(item.id, item);
    }
    return map;
  };
  const catalogById = uniqueMap(catalog.translations, 'catalog');
  const registryById = uniqueMap(registry.translations, 'registry');
  for (const id of catalogById.keys()) if (!registryById.has(id)) add('registry: missing edition ' + id);
  for (const id of registryById.keys()) if (!catalogById.has(id)) add('catalog: missing edition ' + id);

  for (const [id, item] of catalogById) {
    const record = registryById.get(id);
    if (!record) continue;
    for (const [label, value] of [
      ['license URL', item.license?.url], ['source project URL', item.source?.project],
      ['source distribution URL', item.source?.distribution]
    ]) {
      if (typeof value !== 'string' || !/^https:\/\//i.test(value)) add(id + ': invalid HTTPS ' + label);
    }
    if (typeof item.name !== 'string' || !item.name.trim()) add(id + ': missing edition name');
    if (typeof item.locale !== 'string' || !/^[a-z]{2,3}-[A-Z]{2}$/.test(item.locale)) add(id + ': invalid locale');
    if (typeof item.attribution !== 'string' || !['Diego Santos', 'Mario Sérgio', 'Marco Teles'].every(author => item.attribution.includes(author))) add(id + ': incomplete attribution in catalog');
    if (typeof record.attribution !== 'string' || !['Diego Santos', 'Mario Sérgio', 'Marco Teles'].every(author => record.attribution.includes(author))) add(id + ': incomplete attribution in registry');
    if (typeof item.license?.name !== 'string' || !item.license.name.trim()) add(id + ': missing license name');
    if (typeof item.newTestamentTextualBasis !== 'string' || !item.newTestamentTextualBasis.trim()) add(id + ': missing New Testament textual basis');
    if (item.license?.spdxLikeId !== record.license) add(id + ': catalog and registry license mismatch');
    if (item.newTestamentTextualBasis !== record.new_testament_textual_basis) add(id + ': textual basis mismatch between catalog and registry');
    if (item.license?.url !== record.license_url) add(id + ': catalog and registry license URL mismatch');
    if (item.source?.project !== record.source_repository) add(id + ': catalog and registry source repository mismatch');
    if (item.source?.distribution !== record.distribution_source) add(id + ': catalog and registry distribution source mismatch');
    if (item.attribution !== record.attribution && !record.attribution.includes('Diego Santos')) add(id + ': attribution mismatch or incomplete');
    if (item.source?.version !== record.source_version) add(id + ': source version mismatch');
    if ((item.source?.sha256 ?? null) !== (record.source_sha256 ?? null)) add(id + ': source SHA-256 mismatch');

    if (item.importStatus === NOT_IMPORTED) {
      if (item.contentHash !== null || item.importedAt !== null) add(id + ': not-imported edition cannot have contentHash or importedAt');
      if (item.source?.sha256 != null) add(id + ': not-imported edition cannot claim a verified source SHA-256');
      if (record.status !== 'metadata-verified-text-not-imported') add(id + ': registry status must say text is not imported');
    } else if (item.importStatus === IMPORTED) {
      if (typeof item.contentHash !== 'string' || !/^[a-f0-9]{64}$/i.test(item.contentHash)) add(id + ': imported edition requires a SHA-256 contentHash');
      if (typeof item.source?.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(item.source.sha256)) add(id + ': imported edition requires a SHA-256 source hash');
      if (typeof item.importedAt !== 'string' || Number.isNaN(Date.parse(item.importedAt))) add(id + ': imported edition requires a valid importedAt timestamp');
      if (typeof item.source?.version !== 'string' || !item.source.version.trim()) add(id + ': imported edition requires a source version');
      if (record.status !== IMPORTED) add(id + ': registry status must match verified import state');
    } else {
      add(id + ': unsupported importStatus ' + String(item.importStatus));
    }
    if (!Array.isArray(item.modifications)) add(id + ': modifications must be an array');
  }
  if (registry.policy?.never_mix_translations !== true) add('registry policy must prohibit mixing translations');
  if (registry.policy?.record_source_version_and_sha256 !== true) add('registry policy must require source version and SHA-256 provenance');
  if (registry.policy?.never_claim_available_without_verified_corpus !== true) add('registry policy must require verified corpus before availability claims');
  if (registry.policy?.offline_requires_imported_corpus !== true) add('registry policy must require imported corpus for offline reading');
  return errors;
}

function validateFiles(root = path.resolve(__dirname, '..')) {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'bible/catalog.json'), 'utf8'));
  const registry = JSON.parse(fs.readFileSync(path.join(root, 'bible/translations.json'), 'utf8'));
  return validateBibleCatalog(catalog, registry);
}

if (require.main === module) {
  const errors = validateFiles();
  if (errors.length) {
    process.stderr.write('Bible catalog validation failed:\n' + errors.map(error => '- ' + error).join('\n') + '\n');
    process.exitCode = 1;
  } else {
    process.stdout.write('Bible catalog validation passed: edition IDs, provenance, licenses, textual bases and import states are consistent.\n');
  }
}

module.exports = { validateBibleCatalog, validateFiles };
