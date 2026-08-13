import axiosClient from './axiosClient';

export const reportApi = {
  getRequestsSummary: () => axiosClient.get('/reports/requests-summary').then((res) => res.data),

  // params: { page, limit } (backend supports pagination on this list)
  getAllocationLogs: (params = {}) =>
    axiosClient.get('/reports/allocation-logs', { params }).then((res) => res.data),

  getDashboard: () => axiosClient.get('/reports/dashboard').then((res) => res.data),
};
