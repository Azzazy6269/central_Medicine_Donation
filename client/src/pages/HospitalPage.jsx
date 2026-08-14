import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ClipboardList } from 'lucide-react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import RequestForm from '../components/request/RequestForm';
import RequestsList from '../components/request/RequestsList';
import { requestApi } from '../api/request.api';
import { useAuth } from '../context/AuthContext';

export default function HospitalPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await requestApi.getMyRequests();
      setRequests(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
    console.log(user);
  }, [fetchRequests]);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    try {
      await requestApi.createRequest(payload);
      toast.success('Request submitted — it will be matched with available stock');
      await fetchRequests();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout title="My requests" subtitle={`Welcome back, ${user?.name}`}>
      <div className="space-y-6">
        <div className="app-card p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList size={18} className="text-primary" />
            <h2 className="font-display font-semibold text-ink">Request medicine</h2>
          </div>
          <RequestForm onSubmit={handleCreate} submitting={submitting} />
        </div>

        <div className="app-card overflow-hidden">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-display font-semibold text-ink text-sm">Request history</h2>
          </div>
          {loading && <Loader label="Loading your requests..." />}
          {!loading && error && <ErrorState message={error} onRetry={fetchRequests} />}
          {!loading && !error && <RequestsList requests={requests} />}
        </div>
      </div>
    </Layout>
  );
}
