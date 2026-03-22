import React, { useContext } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from './CartContext';
import { orderStats } from './cart.mjs';
import { ThemeContext } from './ThemeContext';

export default function OrdersScreen({ navigation }) {
  const { orders, repeatOrder, deleteOrder } = useCart();
  const { dark } = useContext(ThemeContext);
  const color = dark ? '#E5E7EB' : '#111';
  const stats = orderStats(orders);

  return (
    <FlatList
      style={{ backgroundColor: dark ? '#020617' : '#F5F5F5' }}
      contentContainerStyle={styles.list}
      data={orders}
      keyExtractor={(order) => order.id}
      ListHeaderComponent={
        stats.count > 0 && (
          <Text style={[styles.summary, { color }]}>
            {stats.count} {stats.count === 1 ? 'order' : 'orders'}, ₹{stats.total.toFixed(2)} in total, ₹{stats.average.toFixed(2)} on average
          </Text>
        )
      }
      ListEmptyComponent={<Text style={[styles.empty, { color }]}>No orders yet</Text>}
      renderItem={({ item: order }) => (
        <View style={[styles.order, { backgroundColor: dark ? '#071126' : '#fff' }]}>
          <Text style={[styles.title, { color }]}>{new Date(order.date).toLocaleString()}</Text>
          <Text style={{ color }}>{order.names.join(', ')}</Text>
          <Text style={[styles.title, { color }]}>₹{order.total.toFixed(2)}</Text>
          <View style={styles.actions}>
            {order.lines && (
              <TouchableOpacity accessibilityRole="button" onPress={() => { repeatOrder(order); navigation.navigate('Cart'); }}>
                <Text style={styles.link}>Order again</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity accessibilityRole="button" onPress={() => deleteOrder(order.id)}>
              <Text style={styles.link}>Delete</Text>
            </TouchableOpacity>
          </View>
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
  summary: { marginBottom: 12, fontSize: 15 },
  actions: { flexDirection: 'row', gap: 20 },
  link: { color: '#1A73E8', fontWeight: '700', paddingVertical: 6 },
});
