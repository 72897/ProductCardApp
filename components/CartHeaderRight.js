
import React, { useContext } from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from './ThemeContext';

const CartHeaderRight = () => {
  const theme = useContext(ThemeContext);

  return (
    <View style={styles.row}>
      <TouchableOpacity accessibilityLabel="Switch theme" onPress={theme.toggle} style={styles.iconButton}>
        <Ionicons name={theme.dark ? 'sunny' : 'moon'} size={20} color={theme.dark ? '#FFD166' : '#374151'} />
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  iconButton: {
    padding: 6,
  },
});

export default CartHeaderRight;
