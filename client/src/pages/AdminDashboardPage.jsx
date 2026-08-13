import { useCallback, useEffect, useState } from 'react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import DashboardOverview from '../components/report/DashboardOverview';
import RunMatchingPanel from '../components/report/RunMatchingPanel';
import { reportApi } from '../api/report.api';
import { requestApi } from '../api/request.api';

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await reportApi.getDashboard();
      setDashboard(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleRunMatching = async () => {
    const res = await requestApi.runMatching();
    fetchDashboard(); // refresh KPIs in the background
    return res.data;
  };

  return (
    <Layout title="Overview" subtitle="System-wide donation, stock and fulfillment activity">
      <div className="space-y-6">
        {loading && <Loader label="Loading dashboard..." />}
        {!loading && error && <ErrorState message={error} onRetry={fetchDashboard} />}
        {!loading && !error && <DashboardOverview dashboard={dashboard} />}

        <RunMatchingPanel onRun={handleRunMatching} />
      </div>
    </Layout>
  );
}
