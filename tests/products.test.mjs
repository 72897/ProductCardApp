import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATEGORIES, PRODUCTS, visibleProducts } from '../components/products.mjs';

const names = (options) => visibleProducts(PRODUCTS, options).map((product) => product.productName);

test('search ignores case and spaces around the text', () => {
  assert.deepEqual(names({ query: ' WIRELESS ' }), ['Wireless Headphones', 'Wireless Mouse']);
});

test('every category has products', () => {
  for (const category of CATEGORIES) assert.ok(names({ category }).length, category);
});

test('sorting does not change the original list', () => {
  const first = PRODUCTS[0];
  assert.equal(names({ sort: 'low' })[0], 'Cap');
  assert.equal(names({ sort: 'high' })[0], 'Smart Watch');
  assert.equal(PRODUCTS[0], first);
});

test('favourites work together with the search', () => {
  assert.deepEqual(names({ onlyFavourites: true, favourites: ['Cap', 'Backpack'], query: 'cap' }), ['Cap']);
  assert.deepEqual(names({ onlyFavourites: true }), []);
});
