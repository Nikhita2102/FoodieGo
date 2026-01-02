import React, { useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useGetRestaurantDetails } from '../hooks/useRestaurants';
import { MenuItemCard } from '../components/MenuItemCard';
import { useCartStore } from '../store/cart.store';

export const RestaurantScreen = () => {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { restaurantId } = route.params;
    const { data: restaurant, isLoading, error } = useGetRestaurantDetails(restaurantId);
    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        if (restaurant) {
            navigation.setOptions({ title: restaurant.name });
        }
    }, [restaurant, navigation]);

    if (isLoading) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;
    }

    if (error || !restaurant) {
        return <View style={styles.center}><Text>Error loading restaurant</Text></View>;
    }

    return (
        <FlatList
            data={restaurant.menu}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={() => (
                <View style={styles.header}>
                    <Image source={{ uri: restaurant.image }} style={styles.banner} />
                    <View style={styles.headerContent}>
                        <Text style={styles.name}>{restaurant.name}</Text>
                        <Text style={styles.meta}>{restaurant.categories.join(', ')} • {restaurant.rating} ★</Text>
                    </View>
                </View>
            )}
            renderItem={({ item }) => (
                <MenuItemCard
                    item={item}
                    onAdd={() => addItem(restaurant.id, item)}
                />
            )}
            contentContainerStyle={styles.list}
        />
    );
};

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        paddingBottom: 40,
    },
    header: {
        marginBottom: 16,
        backgroundColor: 'white',
        paddingBottom: 16,
    },
    banner: {
        width: '100%',
        height: 200,
    },
    headerContent: {
        padding: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    meta: {
        color: '#666',
        fontSize: 16,
    }
});
