/* Lightweight helper checks. Run: node scripts/test-helpers.js */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadEsm(rel, exportNames, stubs = {}) {
  const file = path.join(__dirname, '..', rel);
  let src = fs.readFileSync(file, 'utf8');
  src = src.replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?\n/gm, '');
  src = src.replace(/export function /g, 'function ');
  src = src.replace(/export const /g, 'const ');
  src = src.replace(/export default .*;?/g, '');
  const module = { exports: {} };
  const context = {
    module,
    exports: module.exports,
    require,
    console,
    ...stubs,
  };
  vm.createContext(context);
  vm.runInContext(`${src}\nmodule.exports = { ${exportNames.join(', ')} };`, context, { filename: file });
  return module.exports;
}

const api = loadEsm('src/api.js', ['listingId', 'normalizeListing', 'normalizeListings', 'mediaUrl', 'firstPhoto'], {
  axios: { create: () => ({ get: async () => ({ data: [] }), post: async () => ({ data: {} }) }) },
  API_BASE_URL: 'http://example.test/api',
  MEDIA_BASE_URL: 'http://example.test',
});
const cats = loadEsm('src/categories.js', ['CATEGORY_DEFS', 'categoryMatches', 'canonicalCategory']);

assert.strictEqual(api.listingId({ id: 7 }), 7);
assert.strictEqual(api.listingId({ _id: 9 }), 9);
assert.strictEqual(api.listingId({ id: 3, _id: 3 }), 3);
assert.strictEqual(api.listingId(null), null);
assert.deepStrictEqual(
  JSON.parse(JSON.stringify(api.normalizeListing({ id: 4, title: 'A' }))),
  { id: 4, title: 'A', _id: 4 }
);
assert.strictEqual(api.normalizeListings([{ id: 1 }, { title: 'no-id' }]).length, 1);
assert.strictEqual(api.mediaUrl('/uploads/a.jpg'), 'http://example.test/uploads/a.jpg');
assert.strictEqual(api.firstPhoto({ photos: [{ url: 'https://cdn.example/x.jpg' }] }), 'https://cdn.example/x.jpg');

assert.strictEqual(cats.categoryMatches('Designer Saree', 'Designer Sarees'), true);
assert.strictEqual(cats.categoryMatches('Designer Sarees', 'Designer Saree'), true);
assert.strictEqual(cats.categoryMatches('Western Wear', 'Bridal Lehenga'), false);
assert.strictEqual(cats.canonicalCategory('Accessories'), 'Luxury Accessory');

console.log('helper tests passed');
