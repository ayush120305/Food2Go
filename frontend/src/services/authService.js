import { apiClient } from './api';

export const authService = {
  login: async (credentials) => {
    try {
      return await apiClient('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
      });
    } catch {
      // Mock Fallback
      return {
        user: { id: 1, name: 'Demo Customer', email: credentials.email, role: 'customer' },
        token: 'mock_jwt_token_food2go_12345'
      };
    }
  },

  register: async (userData) => {
    try {
      return await apiClient('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
    } catch {
      // Mock Fallback
      return {
        user: { id: Date.now(), name: userData.name, email: userData.email, role: 'customer' },
        token: 'mock_jwt_token_food2go_newuser'
      };
    }
  }
};