import axiosClient from './axiosClient';

export const stockApi = {
  getSummary: () => axiosClient.get('/stock/summary').then((res) => res.data),

  // params: { medicineName, city, storageRequirement, page, limit }
  getAllStock: (params = {}) =>
    axiosClient.get('/stock', { params }).then((res) => res.data),
};
