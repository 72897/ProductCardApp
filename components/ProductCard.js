
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({
  // assignment-required props
  productName,
  price,
  imageUrl,
  isOnSale = false,
  isFav = false,
  // callback (assignment asks for onAddToCart)
  onAddToCart = (name) => console.log(`Added ${name} to cart`),
  // optional props used by your app (keeps compatibility)
  index = 0,
  onToggleFav = () => {},
  onPress = () => {},
  theme = { dark: false },
}) {
  const scale = useRef(new Animated.Value(0.96)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 300, delay: index * 60, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 8, useNativeDriver: true }),
    ]).start();
  }, [index]);

  const handlePressIn = () => {
    Animated.spring(pressScale, { toValue: 0.97, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(pressScale, { toValue: 1, useNativeDriver: true }).start();
  };

  const handleAdd = () => {
    // call the prop callback with product name (assignment expects logging)
    onAddToCart(productName);
  };

  return (
    <Animated.View style={[styles.cardWrap, { opacity, transform: [{ scale }] }]}>
      <Animated.View style={[styles.card, { transform: [{ scale: pressScale }], backgroundColor: theme.dark ? '#0b1220' : '#fff' }]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onPress({ productName, price, imageUrl, isOnSale })}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
            {isOnSale && (
              <View style={styles.saleBadge}>
                <Text style={styles.saleText}>SALE</Text>
              </View>
            )}
            <TouchableOpacity accessibilityLabel={`${isFav ? 'Remove' : 'Add'} ${productName} ${isFav ? 'from' : 'to'} favourites`} style={styles.favBtn} onPress={() => onToggleFav(productName)}>
              <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={18} color={isFav ? '#FF3B30' : '#fff'} />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text numberOfLines={2} style={[styles.title, { color: theme.dark ? '#E5E7EB' : '#111' }]}>{productName}</Text>
            <Text style={[styles.price, { color: '#1A73E8' }]}>₹{price.toFixed(2)}</Text>
            <View style={styles.row}>
              <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text style={styles.addButtonText}>Add to cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: {
    flex: 1,
    margin: 8,
    minWidth: 160,
    maxWidth: '48%',
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  imageContainer: {
    height: 140,
    backgroundColor: '#eee',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  saleBadge: {
    position: 'absolute',
    left: 10,
    top: 10,
    backgroundColor: '#FF3B30',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  saleText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  favBtn: {
    position: 'absolute',
    right: 8,
    top: 8,
    backgroundColor: '#00000066',
    padding: 6,
    borderRadius: 16,
  },
  content: { padding: 10 },
  title: { fontSize: 14, fontWeight: '700', marginBottom: 6 },
  price: { fontSize: 14, fontWeight: '800' },
  row: { flexDirection: 'row', marginTop: 8, alignItems: 'center', justifyContent: 'space-between' },
  addButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontWeight: '700' },
});
