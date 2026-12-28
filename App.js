import React, { useMemo } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './components/HomeScreen';
import CartScreen from './components/CartScreen';
import OrdersScreen from './components/OrdersScreen';
import CartHeaderRight from './components/CartHeaderRight';
import { CartProvider } from './components/CartContext';
import { ThemeContext } from './components/ThemeContext';
import { useStoredState } from './components/useStoredState';

const Stack = createNativeStackNavigator();

export default function App() {
    const sysScheme = useColorScheme();

    // Follow the phone until the user picks a theme
    const [choice, setChoice] = useStoredState('theme', null);
    const dark = (choice ?? sysScheme) === 'dark';
    const themeValue = useMemo(() => ({ dark, toggle: () => setChoice(dark ? 'light' : 'dark') }), [dark, setChoice]);

    return (
        
            <SafeAreaProvider>
                <CartProvider>
                    <ThemeContext.Provider value={themeValue}>
                        <NavigationContainer theme={dark ? DarkTheme : DefaultTheme}>
                            <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
                            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerStyle: { backgroundColor: dark ? '#0F172A' : '#FFFFFF', elevation: 2 }, headerTintColor: dark ? '#fff' : '#111', headerTitleStyle: { fontWeight: '700' }, }} >
                                <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'My Store', headerRight: () => <CartHeaderRight />, }} />
                                <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Your Cart' }} />
                                <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'My Orders' }} />
                            </Stack.Navigator>
                        </NavigationContainer>
                    </ThemeContext.Provider>
                </CartProvider>
            </SafeAreaProvider>
       );
}