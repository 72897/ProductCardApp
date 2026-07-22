import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as rules from '../components/cart.mjs';

const item = (productName, price, quantity = 1) => ({ productName, price, quantity });

test('delivery is free from a fixed amount', () => {
  assert.deepEqual(rules.cartTotals([item('Cap', 0.1, 3)]), { items: 3, goods: 0.3, delivery: 49, missing: 199.7, total: 49.3 });
  assert.deepEqual(rules.cartTotals([item('Watch', 100, 2)]), { items: 2, goods: 200, delivery: 0, missing: 0, total: 200 });
  assert.equal(rules.cartTotals([]).total, 0);
});

test('a product stops at ten pieces and leaves the cart at zero', () => {
  let cart = rules.addItem([], item('Cap', 9, 8));
  cart = rules.addItem(cart, item('Cap', 9, 8));
  assert.deepEqual(cart, [item('Cap', 9, 10)]);
  assert.deepEqual(rules.changeQuantity(cart, 'Cap', -10), []);
  assert.deepEqual(rules.changeQuantity(cart, 'Hat', 1), cart);
});

test('delivery takes two days and skips Sundays', () => {
  const day = (date) => rules.deliveryDay(new Date(2026, 0, date)).getDate();
  assert.equal(day(5), 7); // Monday to Wednesday
  assert.equal(day(9), 12); // Friday to Monday
  assert.equal(day(10), 13); // Saturday to Tuesday
});

test('orders are kept with the newest first, and an empty cart is no order', () => {
  const now = new Date('2026-01-05T10:00:00Z');
  const orders = rules.addOrder([{ id: 'old' }], [item('Cap', 100, 2)], now);
  assert.equal(orders.length, 2);
  assert.deepEqual(orders[0].names, ['2 x Cap']);
  assert.equal(orders[0].total, 200);
  assert.equal(rules.addOrder(orders, [], now), orders);
});

test('an order can be repeated with the prices of today', () => {
  const [order] = rules.addOrder([], [item('Cap', 5, 2), item('Gone', 1)]);
  assert.deepEqual(rules.orderAgain([item('Cap', 9, 1)], order, [item('Cap', 9)]), [item('Cap', 9, 3)]);
  assert.deepEqual(rules.orderAgain([], { id: 'saved by an old version' }, []), []);
});

test('one order can be deleted', () => {
  assert.deepEqual(rules.removeOrder([{ id: 'a' }, { id: 'b' }], 'a'), [{ id: 'b' }]);
});

test('orders are added up in cents', () => {
  assert.deepEqual(rules.orderStats([{ total: 0.1 }, { total: 0.2 }, { total: 1 }]), { count: 3, total: 1.3, average: 0.43 });
  assert.deepEqual(rules.orderStats([]), { count: 0, total: 0, average: 0 });
});

test('the cheapest product that reaches free delivery is suggested', () => {
  const products = [item('Watch', 99), item('Bag', 45), item('Cap', 9)];
  assert.equal(rules.fillUp([item('Shoes', 160)], products).productName, 'Bag');
  assert.equal(rules.fillUp([item('Bag', 45, 4)], products).productName, 'Watch');
  assert.equal(rules.fillUp([item('Shoes', 50)], products), null);
  assert.equal(rules.fillUp([item('Shoes', 200)], products), null);
  assert.equal(rules.fillUp([], products), null);
});
