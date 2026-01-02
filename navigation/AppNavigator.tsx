import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HomeScreen } from '../screens/HomeScreen';
import { RestaurantScreen } from '../screens/RestaurantScreen';
import { CartScreen } from '../screens/CartScreen';
import { useCartStore } from '../store/cart.store';

const Stack = createNativeStackNavigator();

const CartIcon = () => {
    const navigation = useNavigation<any>();
    const count = useCartStore((state) => state.getItemCount());

    return (
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.cartBtn}>
            <Text style={styles.cartText}>🛒</Text>
            {count > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{count}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

export const AppNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerRight: () => <CartIcon />,
                headerTintColor: '#007AFF',
            }}
        >
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'FoodieGo' }} />
            <Stack.Screen name="Restaurant" component={RestaurantScreen} options={{ title: 'Restaurant' }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Your Cart' }} />
        </Stack.Navigator>
    );
};

const styles = StyleSheet.create({
    cartBtn: {
        marginRight: 8,
        padding: 4,
    },
    cartText: {
        fontSize: 24,
    },
    badge: {
        position: 'absolute',
        right: -6,
        top: -4,
        backgroundColor: 'red',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    }
});
