
import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useCart } from './CartContext';
import { deliveryDay, fillUp } from './cart.mjs';
import { PRODUCTS } from './products.mjs';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from './ThemeContext';

export default function CartScreen({ navigation }) {
  const { cart, addToCart, removeFromCart, updateQuantity, totals, placeOrder } = useCart();
  const theme = useContext(ThemeContext);
  const suggestion = fillUp(cart, PRODUCTS);

  const renderCartItem = ({ item }) => (
    <View style={[styles.cartItem, { backgroundColor: theme.dark ? '#071126' : '#fff' }]}>
      <Image source={{ uri: item.imageUrl }} style={styles.cartItemImage} />
      <View style={styles.cartItemDetails}>
        <Text style={[styles.cartItemName, { color: theme.dark ? '#E5E7EB' : '#111' }]}>{item.productName}</Text>
        <Text style={styles.cartItemPrice}>₹{(item.price * item.quantity).toFixed(2)}</Text>
        <View style={styles.quantityControls}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel={`One ${item.productName} less`} onPress={() => updateQuantity(item.productName, -1)}>
            <Text style={[styles.qtyButton, { color: theme.dark ? '#7DD3FC' : '#007AFF' }]}>-</Text>
          </TouchableOpacity>
          <Text style={[styles.qtyText, { color: theme.dark ? '#E5E7EB' : '#111' }]}>{item.quantity}</Text>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel={`One ${item.productName} more`} onPress={() => updateQuantity(item.productName, 1)}>
            <Text style={[styles.qtyButton, { color: theme.dark ? '#7DD3FC' : '#007AFF' }]}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Remove ${item.productName}`} onPress={() => removeFromCart(item.productName)} style={styles.deleteButton}>
        <Ionicons name="trash" size={20} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.dark ? '#020617' : '#F5F5F5' }]}>
      <FlatList
        data={cart}
        keyExtractor={(item, i) => item.productName + i}
        renderItem={renderCartItem}
        ListEmptyComponent={<Text style={[styles.emptyCart, { color: theme.dark ? '#9CA3AF' : '#666' }]}>Your cart is empty</Text>}
        ListFooterComponent={
          <View>
          {suggestion && (
            <TouchableOpacity accessibilityRole="button" onPress={() => addToCart({ ...suggestion, quantity: 1 })}>
              <Text style={{ textAlign: 'center', color: theme.dark ? '#7DD3FC' : '#007AFF' }}>
                Add {suggestion.productName} for ₹{suggestion.price.toFixed(2)} and delivery is free
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity accessibilityRole="button" onPress={() => navigation.navigate('Orders')}>
            <Text style={[styles.emptyCart, { color: theme.dark ? '#7DD3FC' : '#007AFF' }]}>My orders</Text>
          </TouchableOpacity>
          </View>
        }
        contentContainerStyle={styles.list}
      />
      {cart.length > 0 && (
        <View style={[styles.totalRow, { backgroundColor: theme.dark ? '#07102a' : '#fff' }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.totalText, { color: theme.dark ? '#fff' : '#333' }]}>Total: ₹{totals.total.toFixed(2)}</Text>
            <Text style={{ color: theme.dark ? '#9CA3AF' : '#666' }}>
              {totals.missing > 0
                ? `With ₹${totals.delivery} delivery. ₹${totals.missing.toFixed(2)} more and it is free.`
                : 'Free delivery'}
            </Text>
            <Text style={{ color: theme.dark ? '#9CA3AF' : '#666' }}>Arrives {deliveryDay().toDateString()}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutButton} onPress={() => { placeOrder(); navigation.navigate('Orders'); }}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 120 },
  emptyCart: { textAlign: 'center', fontSize: 16, marginTop: 50 },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  cartItemImage: { width: 64, height: 64, borderRadius: 8, marginRight: 12 },
  cartItemDetails: { flex: 1 },
  cartItemName: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  cartItemPrice: { fontSize: 14, fontWeight: '700', color: '#1A73E8' },
  quantityControls: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  qtyButton: { fontSize: 18, paddingHorizontal: 12 },
  qtyText: { fontSize: 14, marginHorizontal: 12, fontWeight: '700' },
  deleteButton: { padding: 8 },
  totalRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 14,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: { fontSize: 18, fontWeight: '800' },
  checkoutButton: { backgroundColor: '#007AFF', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  checkoutText: { color: '#fff', fontWeight: '700' },
});
