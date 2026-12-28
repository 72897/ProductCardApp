import React, { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useCart } from './CartContext';
import { ThemeContext } from './ThemeContext';

export default function OrdersScreen() {
  const { orders } = useCart();
  const { dark } = useContext(ThemeContext);
  const color = dark ? '#E5E7EB' : '#111';

  return (
    <FlatList
      style={{ backgroundColor: dark ? '#020617' : '#F5F5F5' }}
      contentContainerStyle={styles.list}
      data={orders}
      keyExtractor={(order) => order.id}
      ListEmptyComponent={<Text style={[styles.empty, { color }]}>No orders yet</Text>}
      renderItem={({ item: order }) => (
        <View style={[styles.order, { backgroundColor: dark ? '#071126' : '#fff' }]}>
          <Text style={[styles.title, { color }]}>{new Date(order.date).toLocaleString()}</Text>
          <Text style={{ color }}>{order.names.join(', ')}</Text>
          <Text style={[styles.title, { color }]}>₹{order.total.toFixed(2)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16 },
  order: { padding: 14, borderRadius: 10, marginBottom: 10, gap: 6 },
  title: { fontWeight: '700' },
});
