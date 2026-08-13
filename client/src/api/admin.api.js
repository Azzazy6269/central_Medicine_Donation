import axiosClient from './axiosClient';

export const adminApi = {
  createAdmin: (payload) => axiosClient.post('/admin/create-admin', payload).then((res) => res.data),

  approveUser: (userId) =>
    axiosClient.patch(`/admin/approve-user/${userId}`).then((res) => res.data),

  getAllUsers: () => axiosClient.get('/admin/get-all-users').then((res) => res.data),
};
