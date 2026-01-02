import { Restaurant } from '../types';

const MOCK_RESTAURANTS: Restaurant[] = [
    {
        id: '1',
        name: 'Burger King',
        rating: 4.5,
        deliveryTime: '25-35 min',
        deliveryFee: 49,
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80',
        categories: ['Burgers', 'American'],
        menu: [
            {
                id: 'm1',
                name: 'Whopper Meal',
                description: 'Flame-grilled beef patty, topped with tomatoes, fresh cut lettuce, mayo, pickles, a swirl of ketchup, and white onions on a soft sesame seed bun.',
                price: 349,
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
            },
            {
                id: 'm2',
                name: 'Chicken Royale',
                description: 'Crispy chicken breast with lettuce and mayo on a sesame seed bun.',
                price: 269,
                image: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=500&q=80',
            },
        ],
    },
    {
        id: '2',
        name: 'Pizza Hut',
        rating: 4.2,
        deliveryTime: '30-45 min',
        deliveryFee: 59,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80',
        categories: ['Pizza', 'Italian'],
        menu: [
            {
                id: 'm3',
                name: 'Pepperoni Lover\'s',
                description: 'Double pepperoni and extra cheese.',
                price: 599,
                image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80',
            },
            {
                id: 'm4',
                name: 'Veggie Supreme',
                description: 'Mushrooms, onions, green peppers, tomatoes and black olives.',
                price: 499,
                image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
            },
        ],
    },
    {
        id: '3',
        name: 'Sushi Palace',
        rating: 4.8,
        deliveryTime: '40-55 min',
        deliveryFee: 79,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80',
        categories: ['Sushi', 'Japanese'],
        menu: [
            {
                id: 'm5',
                name: 'California Roll',
                description: 'Crab, avocado, and cucumber.',
                price: 399,
                image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd43ea?w=500&q=80',
            },
            {
                id: 'm6',
                name: 'Salmon Nigiri',
                description: 'Fresh salmon over rice.',
                price: 299,
                image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=500&q=80',
            },
        ],
    },
];

export const fetchRestaurants = async (): Promise<Restaurant[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_RESTAURANTS;
};

export const fetchRestaurantDetails = async (id: string): Promise<Restaurant> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const restaurant = MOCK_RESTAURANTS.find((r) => r.id === id);
    if (!restaurant) {
        throw new Error('Restaurant not found');
    }
    return restaurant;
};
