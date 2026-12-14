import { readFile } from 'node:fs/promises';
import { searchCatalog } from './catalog.mjs';

const [language, query, asOf, ...extra] = process.argv.slice(2);
try {
  if (!language || !query || !asOf || extra.length) throw new TypeError('Invalid search');
  const catalog = JSON.parse(await readFile(new URL('./sources.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify({fictional: true, query, language, asOf,
    results: searchCatalog(catalog, {query, language, asOf})}, null, 2));
} catch {
  console.error('Usage: node example/search.mjs <pt|en|es> "keywords" <YYYY-MM-DD>');
  process.exitCode = 1;
}
