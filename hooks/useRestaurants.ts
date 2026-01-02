import { useQuery } from '@tanstack/react-query';
import { fetchRestaurantDetails, fetchRestaurants } from '../api/restaurants.api';

export const useGetRestaurants = () => {
    return useQuery({
        queryKey: ['restaurants'],
        queryFn: fetchRestaurants,
    });
};

export const useGetRestaurantDetails = (id: string) => {
    return useQuery({
        queryKey: ['restaurant', id],
        queryFn: () => fetchRestaurantDetails(id),
        enabled: !!id,
    });
};
