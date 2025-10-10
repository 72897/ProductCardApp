
import React, { useContext } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from './CartContext';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from '../App';

const CartHeaderRight = () => {
  const navigation = useNavigation();
  const { totalItems } = useCart();
  const theme = useContext(ThemeContext);

  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={theme.toggle} style={styles.iconButton}>
        <Ionicons name={theme.dark ? 'sunny' : 'moon'} size={20} color={theme.dark ? '#FFD166' : '#374151'} />
      </TouchableOpacity>

      {/* <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.container}>
        <Ionicons name="cart-outline" size={24} color="#007AFF" />
        {totalItems > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{totalItems}</Text>
          </View>
        )}
      </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  container: {
    position: 'relative',
    padding: 6,
    marginLeft: 10,
  },
  iconButton: {
    padding: 6,
  },
  badge: {
    position: 'absolute',
    right: -12,
    top: -2,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});

export default CartHeaderRight;
