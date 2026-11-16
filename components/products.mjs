const picture = (seed) => `https://picsum.photos/seed/${seed}/400/300`;

export const BANNERS = ['running-shoes', 'wireless-headphones', 'smart-watch'].map((id) => ({ id, uri: picture(id) }));

export const PRODUCTS = [
  { productName: 'Wireless Headphones', price: 19.99, seed: 'wireless-headphones', category: 'Electronics', isOnSale: true },
  { productName: 'Smart Watch', price: 99.99, seed: 'smart-watch', category: 'Electronics', isOnSale: false },
  { productName: 'Blue T-Shirt', price: 24.99, seed: 'blue-t-shirt', category: 'Fashion', isOnSale: true },
  { productName: 'Running Shoes', price: 79.99, seed: 'running-shoes', category: 'Fashion', isOnSale: false },
  { productName: 'Sunglasses', price: 12.99, seed: 'sunglasses', category: 'Fashion', isOnSale: false },
  { productName: 'Backpack', price: 45.99, seed: 'backpack', category: 'Accessories', isOnSale: true },
  { productName: 'Bluetooth Speaker', price: 29.99, seed: 'bluetooth-speaker', category: 'Electronics', isOnSale: true },
  { productName: 'Fitness Band', price: 39.99, seed: 'fitness-band', category: 'Electronics', isOnSale: false },
  { productName: 'Leather Wallet', price: 14.99, seed: 'leather-wallet', category: 'Accessories', isOnSale: false },
  { productName: 'Water Bottle', price: 9.99, seed: 'water-bottle', category: 'Accessories', isOnSale: true },
  { productName: 'Cap', price: 8.99, seed: 'cap-hat', category: 'Fashion', isOnSale: false },
  { productName: 'Wireless Mouse', price: 18.99, seed: 'wireless-mouse', category: 'Electronics', isOnSale: false },
].map(({ seed, ...product }) => ({ ...product, imageUrl: picture(seed) }));

export const CATEGORIES = ['All', 'On sale', ...new Set(PRODUCTS.map((product) => product.category))];

export const SORTS = [
  { id: 'default', label: 'Featured' },
  { id: 'low', label: 'Price: low to high' },
  { id: 'high', label: 'Price: high to low' },
  { id: 'name', label: 'Name' },
];

export function visibleProducts(products, { query = '', category = 'All', sort = 'default', favourites = [], onlyFavourites = false }) {
  const text = query.trim().toLowerCase();
  const list = products.filter(
    (product) =>
      (!text || product.productName.toLowerCase().includes(text)) &&
      (category === 'All' || (category === 'On sale' ? product.isOnSale : product.category === category)) &&
      (!onlyFavourites || favourites.includes(product.productName)),
  );
  if (sort === 'low') list.sort((a, b) => a.price - b.price);
  if (sort === 'high') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.productName.localeCompare(b.productName));
  return list;
}
