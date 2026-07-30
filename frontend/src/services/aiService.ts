import api from './api';

export const aiService = {
  getInsight: async (prompt: string, equipmentId?: number) => {
    const response = await api.post('/ai/insight', { prompt, equipmentId });
    return response.data;
  },

  getPredictiveMaintenance: async (equipmentId: number) => {
    const response = await api.get(`/ai/predictive-maintenance/${equipmentId}`);
    return response.data;
  },
};
