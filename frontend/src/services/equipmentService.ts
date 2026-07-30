import api from './api';

export const equipmentService = {
  getAll: async () => {
    const response = await api.get('/equipment');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/equipment/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/equipment', data);
    return response.data;
  },
};
