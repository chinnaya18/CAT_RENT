import api from './api';

export const qrService = {
  generateQR: async (equipmentId: number, rentalId?: number) => {
    const response = await api.post('/qr/generate', { equipmentId, rentalId });
    return response.data;
  },

  verifyQR: async (code: string, userId: number) => {
    const response = await api.post(`/qr/verify?code=${code}&userId=${userId}`);
    return response.data;
  },
};
