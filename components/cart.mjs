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
