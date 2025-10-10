
import React, { useRef, useState, useEffect, useContext, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeContext } from '../App';
import {
  
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Text,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
  Image,
  RefreshControl,
} from 'react-native';
import ProductCard from './ProductCard';
import { useCart } from './CartContext';
import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const TOP_BANNERS = [
  { id: 'b1', uri: 'https://source.unsplash.com/400x300/?running%20shoes' },
  { id: 'b2', uri: 'https://source.unsplash.com/400x300/?wireless%20headphones' },
  { id: 'b3', uri: 'https://source.unsplash.com/400x300/?smart%20watch' },
];

const initialProducts = [
  { productName: 'Wireless Headphones', price: 19.99, imageUrl: 'https://source.unsplash.com/400x300/?wireless%20headphones', isOnSale: true },
  { productName: 'Smart Watch', price: 99.99, imageUrl: 'https://source.unsplash.com/400x300/?smart%20watch', isOnSale: false },
  { productName: 'Blue T-Shirt', price: 24.99, imageUrl: 'https://source.unsplash.com/400x300/?blue%20t-shirt', isOnSale: true },
  { productName: 'Running Shoes', price: 79.99, imageUrl: 'https://source.unsplash.com/400x300/?running%20shoes', isOnSale: false },
  { productName: 'Sunglasses', price: 12.99, imageUrl: 'https://source.unsplash.com/400x300/?sunglasses', isOnSale: false },
  { productName: 'Backpack', price: 45.99, imageUrl: 'https://source.unsplash.com/400x300/?backpack', isOnSale: true },
  { productName: 'Bluetooth Speaker', price: 29.99, imageUrl: 'https://source.unsplash.com/400x300/?bluetooth%20speaker', isOnSale: true },
  { productName: 'Fitness Band', price: 39.99, imageUrl: 'https://source.unsplash.com/400x300/?fitness%20band', isOnSale: false },
  { productName: 'Leather Wallet', price: 14.99, imageUrl: 'https://source.unsplash.com/400x300/?leather%20wallet', isOnSale: false },
  { productName: 'Water Bottle', price: 9.99, imageUrl: 'https://source.unsplash.com/400x300/?water%20bottle', isOnSale: true },
  { productName: 'Cap', price: 8.99, imageUrl: 'https://source.unsplash.com/400x300/?cap%20hat', isOnSale: false },
  { productName: 'Wireless Mouse', price: 18.99, imageUrl: 'https://source.unsplash.com/400x300/?wireless%20mouse', isOnSale: false },
];

export default function HomeScreen() {
  const theme = useContext(ThemeContext);
  const { addToCart, totalItems } = useCart();
  const [products, setProducts] = useState(initialProducts.map(p => ({ ...p, isFav: false })));
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const flatListRef = useRef(null);
  const bannerRef = useRef(null);
const navigation = useNavigation();
  // Auto-advance banner every 3s
  useEffect(() => {
    const id = setInterval(() => {
      setBannerIndex(i => {
        const next = (i + 1) % TOP_BANNERS.length;
        // scroll FlatList
        if (bannerRef.current) {
          bannerRef.current.scrollToOffset({ offset: next * SCREEN_WIDTH, animated: true });
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const onAdd = (product) => {
    addToCart({ productName: product.productName, price: product.price, imageUrl: product.imageUrl, quantity: 1 });
    // small visual feedback via alert is avoided; we could animate cart icon but kept simple
  };

  const onToggleFav = (name) => {
    setProducts(prev => prev.map(p => p.productName === name ? { ...p, isFav: !p.isFav } : p));
  };

  const onRefresh = () => {
    setRefreshing(true);
    // fake refresh: shuffle
    setTimeout(() => {
      setProducts(prev => [...prev].sort(() => Math.random() - 0.5));
      setRefreshing(false);
    }, 700);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p => p.productName.toLowerCase().includes(q));
  }, [products, query]);

  const renderProduct = ({ item, index }) => (
   <ProductCard
    productName={item.productName}
    price={item.price}
    imageUrl={item.imageUrl}
    isOnSale={item.isOnSale}
    index={index}
    onAddToCart={(name) => {
      console.log(`Added ${name} to cart`);
      addToCart({ productName: item.productName, price: item.price, imageUrl: item.imageUrl, quantity: 1 });
    }}
    onToggleFav={onToggleFav}
    theme={theme}
  />

  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.dark ? '#07102a' : '#F5F5F5' }]}>
      {/* Top auto-moving banner */}
    

      {/* Search */}
      {/* <View style={[styles.searchWrap, { backgroundColor: theme.dark ? '#0b1220' : '#fff' }]}>
        <Ionicons name="search" size={18} color="#6B7280" style={{ marginHorizontal: 8 }} />
        <TextInput
          placeholder="Search products..."
          placeholderTextColor={theme.dark ? '#9CA3AF' : '#6B7280'}
          value={query}
          onChangeText={setQuery}
          style={[styles.searchInput, { color: theme.dark ? '#E5E7EB' : '#111' }]}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={{ padding: 8 }}>
            <Ionicons name="close-circle" size={18} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View> */}

      {/* Product Grid */}
    <FlatList
  ref={flatListRef}
  data={filtered}
  renderItem={renderProduct}
  keyExtractor={(item) => item.productName}
  numColumns={2}
  ListHeaderComponent={
    <View style={styles.bannerWrap}>
      <FlatList
        ref={bannerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={TOP_BANNERS}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.uri }} style={styles.bannerImage} />
        )}
      />
      <View style={styles.dots}>
        {TOP_BANNERS.map((_, i) => (
          <View key={i} style={[styles.dot, bannerIndex === i && styles.dotActive]} />
        ))}
      </View>
    </View>
  }
  contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 4, paddingTop: 8 }}
  refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
/>

    

    
   
  

  {/* Floating Cart Button */}
    <TouchableOpacity
  style={[styles.floatingCart, { backgroundColor: theme.dark ? '#0ea5a4' : '#111827' }]}
  onPress={() => navigation.navigate('Cart')}
>
  <Ionicons name="cart" size={20} color="#fff" />
  <View style={styles.cartCount}>
    <Text style={styles.cartCountText}>{totalItems}</Text>
  </View>
</TouchableOpacity>




        {/* Absolute footer nav */}
      <View style={[styles.footer, { backgroundColor: theme.dark ? '#020617' : '#fff', borderTopColor: theme.dark ? '#0f172a' : '#eee' }]}>
        <TouchableOpacity style={styles.fItem}>
          <Ionicons name="home" size={22} color={theme.dark ? '#fff' : '#111'} />
          <Text style={[styles.fLabel, { color: theme.dark ? '#fff' : '#111' }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.fItem}>
          <Ionicons name="grid" size={22} color={theme.dark ? '#9CA3AF' : '#6B7280'} />
          <Text style={[styles.fLabel, { color: theme.dark ? '#9CA3AF' : '#6B7280' }]}>Categories</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.fItem}>
          <Ionicons name="receipt" size={22} color={theme.dark ? '#9CA3AF' : '#6B7280'} />
          <Text style={[styles.fLabel, { color: theme.dark ? '#9CA3AF' : '#6B7280' }]}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.fItem}>
          <Ionicons name="person" size={22} color={theme.dark ? '#9CA3AF' : '#6B7280'} />
          <Text style={[styles.fLabel, { color: theme.dark ? '#9CA3AF' : '#6B7280' }]}>Profile</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
 bannerWrap: {
   
    flexDirection: 'column',
    alignItems: 'center',
  },
  bannerImage: {
    width: SCREEN_WIDTH,
    height: 200,
    resizeMode: 'cover',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10, 
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#000',
  },
  searchInput: { flex: 1, height: '100%', fontSize: 14 },
  floatingCart: {
    position: 'absolute',
    right: 20,
    bottom: 72,
    height: 56,
    width: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
  },
  cartCount: {
    position: 'absolute',
    right: -8,
    top: -8,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 20,
    minHeight: 20,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartCountText: { color: '#fff', fontWeight: '700' },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 6,
  },
  fItem: { alignItems: 'center', justifyContent: 'center' },
  fLabel: { fontSize: 11, marginTop: 4 },
});
