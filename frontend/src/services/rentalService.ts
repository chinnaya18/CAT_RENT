import api from './api';

export const rentalService = {
  getAll: async () => {
    const response = await api.get('/rentals');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/rentals/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/rentals', data);
    return response.data;
  },
};
