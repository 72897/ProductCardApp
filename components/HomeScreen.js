import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from './ThemeContext';
import ProductCard from './ProductCard';
import { useCart } from './CartContext';
import { useStoredState } from './useStoredState';
import { BANNERS, CATEGORIES, PRODUCTS, SORTS, visibleProducts } from './products.mjs';

const colors = (dark) =>
  dark
    ? { page: '#07102a', panel: '#0b1220', text: '#E5E7EB', muted: '#9CA3AF', line: '#1e293b' }
    : { page: '#F5F5F5', panel: '#FFFFFF', text: '#111111', muted: '#6B7280', line: '#E5E7EB' };

function Banner({ width }) {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % BANNERS.length), 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    ref.current?.scrollTo({ x: index * width, animated: true });
  }, [index, width]);

  return (
    <View style={styles.banner}>
      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
      >
        {BANNERS.map((banner) => (
          <Image key={banner.id} source={{ uri: banner.uri }} style={{ width, height: 180 }} resizeMode="cover" />
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {BANNERS.map((banner, i) => (
          <View key={banner.id} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

function Chips({ options, value, onChange, c }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      {options.map(({ id, label }) => {
        const active = id === value;
        return (
          <TouchableOpacity
            key={id}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(id)}
            style={[styles.chip, { backgroundColor: active ? '#007AFF' : c.panel, borderColor: active ? '#007AFF' : c.line }]}
          >
            <Text style={{ color: active ? '#fff' : c.text, fontSize: 13, fontWeight: '600' }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export default function HomeScreen() {
  const theme = useContext(ThemeContext);
  const c = colors(theme.dark);
  const { width } = useWindowDimensions();
  const navigation = useNavigation();
  const { addToCart, totalItems } = useCart();
  const [favourites, setFavourites] = useStoredState('favourites', []);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const products = useMemo(
    () => visibleProducts(PRODUCTS, { query, category, sort, favourites, onlyFavourites }),
    [query, category, sort, favourites, onlyFavourites],
  );

  const toggleFavourite = useCallback(
    (name) => setFavourites((list) => (list.includes(name) ? list.filter((item) => item !== name) : [...list, name])),
    [setFavourites],
  );

  // Pulling down clears the search and filters
  const onRefresh = () => {
    setRefreshing(true);
    setQuery('');
    setCategory('All');
    setSort('default');
    setTimeout(() => setRefreshing(false), 400);
  };

  const tabs = [
    { icon: 'home', label: 'Home', active: !onlyFavourites, onPress: () => setOnlyFavourites(false) },
    { icon: 'heart', label: `Favourites (${favourites.length})`, active: onlyFavourites, onPress: () => setOnlyFavourites(true) },
    { icon: 'cart', label: `Cart (${totalItems})`, active: false, onPress: () => navigation.navigate('Cart') },
  ];

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.page, { backgroundColor: c.page }]}>
      <View style={[styles.search, { backgroundColor: c.panel, borderColor: c.line }]}>
        <Ionicons name="search" size={18} color={c.muted} />
        <TextInput
          accessibilityLabel="Search products"
          placeholder="Search products"
          placeholderTextColor={c.muted}
          value={query}
          onChangeText={setQuery}
          style={[styles.searchInput, { color: c.text }]}
        />
        {query !== '' && (
          <TouchableOpacity accessibilityLabel="Clear search" onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={c.muted} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.productName}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListHeaderComponent={
          <View>
            {!onlyFavourites && !query && <Banner width={width} />}
            <Chips options={CATEGORIES.map((id) => ({ id, label: id }))} value={category} onChange={setCategory} c={c} />
            <Chips options={SORTS} value={sort} onChange={setSort} c={c} />
          </View>
        }
        ListEmptyComponent={
          <Text style={[styles.empty, { color: c.muted }]}>
            {onlyFavourites && !favourites.length ? 'Tap the heart on a product to keep it here.' : 'No products match.'}
          </Text>
        }
        renderItem={({ item, index }) => (
          <ProductCard
            {...item}
            index={index}
            theme={theme}
            isFav={favourites.includes(item.productName)}
            onToggleFav={toggleFavourite}
            onAddToCart={() => addToCart({ productName: item.productName, price: item.price, imageUrl: item.imageUrl, quantity: 1 })}
          />
        )}
      />

      <View style={[styles.footer, { backgroundColor: c.panel, borderTopColor: c.line }]}>
        {tabs.map((tab) => (
          <TouchableOpacity key={tab.icon} accessibilityRole="button" style={styles.tab} onPress={tab.onPress}>
            <Ionicons name={tab.icon} size={22} color={tab.active ? '#007AFF' : c.muted} />
            <Text style={[styles.tabLabel, { color: tab.active ? '#007AFF' : c.muted }]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  search: { flexDirection: 'row', alignItems: 'center', margin: 12, paddingHorizontal: 12, height: 44, borderWidth: 1, borderRadius: 10 },
  searchInput: { flex: 1, height: '100%', marginHorizontal: 8, fontSize: 15 },
  banner: { alignItems: 'center', marginBottom: 6 },
  dots: { flexDirection: 'row', marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4, backgroundColor: '#9CA3AF' },
  dotActive: { backgroundColor: '#007AFF' },
  chips: { paddingHorizontal: 8, paddingVertical: 6 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, marginHorizontal: 4, borderRadius: 18, borderWidth: 1 },
  list: { paddingBottom: 24 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
  footer: { flexDirection: 'row', borderTopWidth: 1, paddingVertical: 8 },
  tab: { flex: 1, alignItems: 'center' },
  tabLabel: { fontSize: 11, marginTop: 3 },
});
