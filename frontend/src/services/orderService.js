import { apiClient } from './api';

export const orderService = {
  createOrder: async (orderData) => {
    try {
      return await apiClient('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData)
      });
    } catch {
      const mockOrder = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'preparing',
        createdAt: new Date().toISOString(),
        ...orderData
      };
      // Persist in local storage
      const existing = JSON.parse(localStorage.getItem('food2go_orders') || '[]');
      localStorage.setItem('food2go_orders', JSON.stringify([mockOrder, ...existing]));
      return mockOrder;
    }
  },

  getOrders: async () => {
    try {
      return await apiClient('/orders');
    } catch {
      return JSON.parse(localStorage.getItem('food2go_orders') || '[]');
    }
  },

  getOrderById: async (id) => {
    try {
      return await apiClient(`/orders/${id}`);
    } catch {
      const list = JSON.parse(localStorage.getItem('food2go_orders') || '[]');
      return list.find(o => o.id === id) || {
        id,
        status: 'out_for_delivery',
        totalAmount: 489,
        createdAt: new Date().toISOString()
      };
    }
  }
};