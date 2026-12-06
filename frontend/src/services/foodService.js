import { apiClient } from './api';
import { RESTAURANTS } from '../utils/constants';

export const foodService = {
  getAll: async () => {
    try {
      return await apiClient('/foods');
    } catch {
      return RESTAURANTS.flatMap(r => r.menu || []);
    }
  },

  getById: async (id) => {
    try {
      return await apiClient(`/foods/${id}`);
    } catch {
      const allFoods = RESTAURANTS.flatMap(r => r.menu || []);
      const food = allFoods.find(f => f.id === Number(id));
      if (!food) throw new Error('Food item not found');
      return food;
    }
  }
};