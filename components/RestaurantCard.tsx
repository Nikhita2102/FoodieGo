import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Restaurant } from '../types';

interface RestaurantCardProps {
    restaurant: Restaurant;
    onPress: () => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
            <Image source={{ uri: restaurant.image }} style={styles.image} />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.name}>{restaurant.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Text style={styles.ratingText}>★ {restaurant.rating}</Text>
                    </View>
                </View>
                <Text style={styles.details}>
                    {restaurant.deliveryTime} • ₹{restaurant.deliveryFee.toFixed(0)} delivery
                </Text>
                <View style={styles.categories}>
                    {restaurant.categories.map((cat, index) => (
                        <Text key={index} style={styles.category}>
                            {cat}
                            {index < restaurant.categories.length - 1 ? ' • ' : ''}
                        </Text>
                    ))}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 180,
        resizeMode: 'cover',
    },
    content: {
        padding: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    ratingContainer: {
        backgroundColor: '#eee',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
    },
    details: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    categories: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    category: {
        fontSize: 14,
        color: '#888',
    },
});
