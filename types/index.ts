export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export interface Restaurant {
    id: string;
    name: string;
    rating: number;
    deliveryTime: string;
    deliveryFee: number;
    image: string;
    categories: string[];
    menu: MenuItem[];
}

export interface CartItem {
    id: string; // Composite key (e.g. restaurantId-menuItemId) or just menuItemId if simpler
    menuItem: MenuItem;
    restaurantId: string;
    quantity: number;
}
