import axiosClient from './axiosClient';

export const requestApi = {
  createRequest: (payload) => axiosClient.post('/requests', payload).then((res) => res.data),

  getMyRequests: () => axiosClient.get('/requests/my-requests').then((res) => res.data),

  runMatching: () => axiosClient.post('/requests/run-matching').then((res) => res.data),
};
