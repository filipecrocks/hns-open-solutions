import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateCatalog, searchCatalog } from './catalog.mjs';

const sample = JSON.parse(await readFile(new URL('./sources.json', import.meta.url), 'utf8'));
const copy = () => structuredClone(sample);

test('the fictional sample validates and has explicit language variants', () => {
  assert.equal(validateCatalog(sample), sample);
  assert.deepEqual([...new Set(sample.sources.map(source => source.language))].sort(), ['en', 'es', 'pt']);
});

test('invalid metadata, accidental real URLs and duplicate variants are rejected', () => {
  for (const change of [
    c => { c.fictional = false; },
    c => { c.sources[0].url = 'https://municipality.invalid/library'; },
    c => { c.sources[0].url = 'https://person:password@example.org/municipal-demo/library'; },
    c => { c.sources[0].reviewedAt = '2026-02-30'; },
    c => { c.sources[0].validUntil = c.sources[0].validFrom; },
    c => { c.sources[0].language = 'fr'; },
    c => { c.sources[0].text = ' '.repeat(2001); },
    c => { c.sources[0].email = 'fictional@example.org'; },
    c => { c.sources.push(structuredClone(c.sources[0])); },
  ]) {
    const catalog = copy(); change(catalog);
    assert.throws(() => validateCatalog(catalog), /Invalid catalog/);
  }
});

test('search is accent-insensitive AND matching and returns references, not generated answers', () => {
  const results = searchCatalog(sample, {query: 'BIBLIOTECA terça', language: 'pt', asOf: '2027-01-01'});
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'library');
  assert.equal(results[0].reference.url, 'https://example.org/municipal-demo/library');
  assert.equal(results[0].reference.revision, 'demo-1');
  assert.equal(results[0].excerpt, sample.sources[0].text);
  assert.equal(Object.hasOwn(results[0], 'answer'), false);
  assert.deepEqual(searchCatalog(sample, {query: 'biblioteca reciclagem', language: 'pt', asOf: '2027-01-01'}), []);
});

test('language is explicit and search does not silently translate or broaden the query', () => {
  assert.equal(searchCatalog(sample, {query: 'library', language: 'en', asOf: '2027-01-01'}).length, 1);
  assert.equal(searchCatalog(sample, {query: 'biblioteca', language: 'es', asOf: '2027-01-01'}).length, 1);
  assert.deepEqual(searchCatalog(sample, {query: 'library', language: 'pt', asOf: '2027-01-01'}), []);
  assert.deepEqual(searchCatalog(sample, {query: 'missingtopic', language: 'en', asOf: '2027-01-01'}), []);
});

test('validity is [validFrom, validUntil), and future reviews are excluded', () => {
  const intent = {query: 'biblioteca', language: 'pt', asOf: '2026-01-01'};
  assert.equal(searchCatalog(sample, intent).length, 1);
  assert.equal(searchCatalog(sample, {...intent, asOf: '2025-12-31'}).length, 0);
  assert.equal(searchCatalog(sample, {...intent, asOf: '2030-01-01'}).length, 0);
  const futureReview = copy(); futureReview.sources[0].reviewedAt = '2027-01-02';
  assert.equal(searchCatalog(futureReview, {...intent, asOf: '2027-01-01'}).length, 0);
});

test('unbounded validity is explicit null and inputs are closed and bounded', () => {
  assert.equal(searchCatalog(sample, {query: 'reciclagem', language: 'pt', asOf: '2035-01-01'}).length, 1);
  for (const intent of [
    {query: '', language: 'pt', asOf: '2027-01-01'},
    {query: '!!!', language: 'pt', asOf: '2027-01-01'},
    {query: 'word '.repeat(100), language: 'pt', asOf: '2027-01-01'},
    {query: 'library', language: 'fr', asOf: '2027-01-01'},
    {query: 'library', language: 'en', asOf: '2026-02-30'},
    {query: 'library', language: 'en', asOf: '2027-01-01', municipality: 'other'},
  ]) assert.throws(() => searchCatalog(sample, intent), /Invalid search/);
});
