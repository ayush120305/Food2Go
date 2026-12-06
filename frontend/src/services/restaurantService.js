import { apiClient } from './api';
import { RESTAURANTS } from '../utils/constants';

export const restaurantService = {
  getAll: async (filter = {}) => {
    try {
      return await apiClient('/restaurants');
    } catch {
      let list = [...RESTAURANTS];
      if (filter.cuisine) {
        list = list.filter(r => r.cuisine.includes(filter.cuisine));
      }
      if (filter.pureVeg) {
        list = list.filter(r => r.isPureVeg);
      }
      if (filter.minRating) {
        list = list.filter(r => r.rating >= filter.minRating);
      }
      return list;
    }
  },

  getById: async (id) => {
    try {
      return await apiClient(`/restaurants/${id}`);
    } catch {
      const rest = RESTAURANTS.find(r => r.id === Number(id));
      if (!rest) throw new Error('Restaurant not found');
      return rest;
    }
  }
};