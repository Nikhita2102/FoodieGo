import { create } from 'zustand';
import { CartItem, MenuItem } from '../types';

interface CartState {
    items: CartItem[];
    addItem: (restaurantId: string, menuItem: MenuItem) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalPrice: () => number;
    getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    addItem: (restaurantId, menuItem) => {
        set((state) => {
            const existingItem = state.items.find(
                (item) => item.menuItem.id === menuItem.id && item.restaurantId === restaurantId
            );

            if (existingItem) {
                return {
                    items: state.items.map((item) =>
                        item.id === existingItem.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            const newItem: CartItem = {
                id: menuItem.id, // Simple ID for now, assuming unique menu IDs across restaurants or handling conflicts otherwise
                menuItem,
                restaurantId,
                quantity: 1,
            };

            return { items: [...state.items, newItem] };
        });
    },
    removeItem: (itemId) => {
        set((state) => ({
            items: state.items.filter((item) => item.id !== itemId),
        }));
    },
    updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
            get().removeItem(itemId);
            return;
        }
        set((state) => ({
            items: state.items.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
            ),
        }));
    },
    clearCart: () => set({ items: [] }),
    getTotalPrice: () => {
        return get().items.reduce(
            (total, item) => total + item.menuItem.price * item.quantity,
            0
        );
    },
    getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
    },
}));
