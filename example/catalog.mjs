/** Offline fictional municipal catalog. No network, external packages or generated answers. */
const LANGUAGES = ['pt', 'en', 'es'];
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const exact = (value, keys) => object(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const text = (value, limit) => typeof value === 'string' && value.length <= limit && value.trim().length > 0;
const slug = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,47}$/.test(value);

function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value + 'T00:00:00.000Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

function demonstrationURL(value) {
  if (typeof value !== 'string' || value.length > 300) return false;
  try {
    const url = new URL(value);
    return url.origin === 'https://example.org' && !url.username && !url.password &&
      !url.search && !url.hash && url.pathname.startsWith('/municipal-demo/') && url.href === value;
  } catch { return false; }
}

export function validateCatalog(catalog) {
  const fail = () => { throw new TypeError('Invalid catalog'); };
  if (!exact(catalog, ['schemaVersion', 'fictional', 'municipality', 'sources']) ||
      catalog.schemaVersion !== 1 || catalog.fictional !== true ||
      !exact(catalog.municipality, ['id', 'name']) || !slug(catalog.municipality.id) ||
      !text(catalog.municipality.name, 100) || !Array.isArray(catalog.sources) ||
      catalog.sources.length < 1 || catalog.sources.length > 100) fail();
  const variants = new Set();
  for (const source of catalog.sources) {
    if (!exact(source, ['id', 'language', 'title', 'url', 'revision', 'reviewedAt', 'validFrom', 'validUntil', 'text']) ||
        !slug(source.id) || !LANGUAGES.includes(source.language) || !text(source.title, 200) ||
        !demonstrationURL(source.url) || !text(source.revision, 40) || !text(source.text, 2000) ||
        !date(source.reviewedAt) || !date(source.validFrom) ||
        !(source.validUntil === null || date(source.validUntil) && source.validUntil > source.validFrom)) fail();
    const key = source.id + ':' + source.language;
    if (variants.has(key)) fail();
    variants.add(key);
  }
  return catalog;
}

function words(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** Exact word AND matching within one language and a declared UTC date. Not semantic retrieval. */
export function searchCatalog(catalog, intent) {
  validateCatalog(catalog);
  if (!exact(intent, ['query', 'language', 'asOf']) || !text(intent.query, 200) ||
      !LANGUAGES.includes(intent.language) || !date(intent.asOf)) throw new TypeError('Invalid search');
  const terms = [...new Set(words(intent.query))];
  if (terms.length === 0 || terms.length > 12) throw new TypeError('Invalid search');
  return catalog.sources.filter(source => {
    if (source.language !== intent.language || source.reviewedAt > intent.asOf ||
        source.validFrom > intent.asOf || source.validUntil !== null && source.validUntil <= intent.asOf) return false;
    const available = new Set(words(source.title + ' ' + source.text));
    return terms.every(term => available.has(term));
  }).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0).slice(0, 10).map(source => ({
    id: source.id,
    language: source.language,
    title: source.title,
    excerpt: source.text,
    reference: {url: source.url, revision: source.revision, reviewedAt: source.reviewedAt,
      validFrom: source.validFrom, validUntil: source.validUntil},
  }));
}
