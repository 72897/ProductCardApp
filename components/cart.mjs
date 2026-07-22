export const DELIVERY = { cost: 49, freeFrom: 200 };

const cents = (price) => Math.round(price * 100);

// Adds up in cents, because 0.1 + 0.2 is not 0.3 for a computer
export function cartTotals(cart) {
  const items = cart.reduce((sum, item) => sum + item.quantity, 0);
  const goods = cart.reduce((sum, item) => sum + cents(item.price) * item.quantity, 0);
  const free = items === 0 || goods >= cents(DELIVERY.freeFrom);
  const delivery = free ? 0 : cents(DELIVERY.cost);
  return {
    items,
    goods: goods / 100,
    delivery: delivery / 100,
    missing: free ? 0 : (cents(DELIVERY.freeFrom) - goods) / 100,
    total: (goods + delivery) / 100,
  };
}

export const MAX_PIECES = 10;

const limit = (quantity) => Math.min(MAX_PIECES, Math.max(0, quantity));

export function addItem(cart, item) {
  const known = cart.some((other) => other.productName === item.productName);
  if (!known) return [...cart, { ...item, quantity: limit(item.quantity) }];
  return changeQuantity(cart, item.productName, item.quantity);
}

// A product with nothing left leaves the cart
export const changeQuantity = (cart, productName, change) =>
  cart
    .map((item) => (item.productName === productName ? { ...item, quantity: limit(item.quantity + change) } : item))
    .filter((item) => item.quantity > 0);

// Two working days. Nothing is delivered on a Sunday.
export function deliveryDay(from = new Date()) {
  const day = new Date(from);
  for (let left = 2; left > 0; ) {
    day.setDate(day.getDate() + 1);
    if (day.getDay() !== 0) left--;
  }
  return day;
}

export function addOrder(orders, cart, now = new Date()) {
  if (cart.length === 0) return orders;
  const { items, total } = cartTotals(cart);
  const order = { id: `${now.getTime()}`, date: now.toISOString(), items, total, names: cart.map((item) => `${item.quantity} x ${item.productName}`), lines: cart.map(({ productName, quantity }) => ({ productName, quantity })) };
  return [order, ...orders].slice(0, 50);
}

// Uses the prices of today. Products that are not sold any more are left out.
export const orderAgain = (cart, order, products) =>
  (order.lines ?? []).reduce((next, { productName, quantity }) => {
    const product = products.find((item) => item.productName === productName);
    return product ? addItem(next, { ...product, quantity }) : next;
  }, cart);

export const removeOrder = (orders, id) => orders.filter((order) => order.id !== id);

export function orderStats(orders) {
  const total = orders.reduce((sum, order) => sum + cents(order.total), 0);
  return { count: orders.length, total: total / 100, average: orders.length ? Math.round(total / orders.length) / 100 : 0 };
}

export function fillUp(cart, products) {
  const { missing } = cartTotals(cart);
  if (!missing) return null;
  const fitting = products.filter((product) => product.price >= missing && !cart.some((item) => item.productName === product.productName));
  return fitting.sort((a, b) => a.price - b.price)[0] ?? null;
}
