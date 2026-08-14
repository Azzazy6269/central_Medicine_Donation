import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { HeartHandshake } from 'lucide-react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import DonationForm from '../components/donation/DonationForm';
import DonationsTable from '../components/donation/DonationsTable';
import { donationApi } from '../api/donation.api';
import { useAuth } from '../context/AuthContext';

export default function DonorPage() {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchDonations = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await donationApi.getMyDonations();
      setDonations(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonations();
    console.log(user);
  }, [fetchDonations]);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      const res = await donationApi.createDonation(payload);
      if (res.data.status === 'ACCEPTED') {
        toast.success('Donation accepted and added to stock');
      } else {
        toast.error('Donation was rejected — see the reason in your list below');
      }
      await fetchDonations();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="My donations" subtitle={`Welcome back, ${user?.name}`}>
      <div className="space-y-6">
        <div className="app-card p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <HeartHandshake size={18} className="text-primary" />
            <h2 className="font-display font-semibold text-ink">Donate medicine</h2>
          </div>
          <DonationForm onSubmit={handleCreate} submitting={submitting} />
        </div>

        <div className="app-card overflow-hidden">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-display font-semibold text-ink text-sm">Donation history</h2>
          </div>
          {loading && <Loader label="Loading your donations..." />}
          {!loading && error && <ErrorState message={error} onRetry={fetchDonations} />}
          {!loading && !error && <DonationsTable donations={donations} />}
        </div>
      </div>
    </Layout>
  );
}
