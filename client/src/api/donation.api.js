import axiosClient from './axiosClient';

export const donationApi = {
  createDonation: (payload) => axiosClient.post('/donation', payload).then((res) => res.data),

  getMyDonations: () => axiosClient.get('/donation/my-donations').then((res) => res.data),
};
