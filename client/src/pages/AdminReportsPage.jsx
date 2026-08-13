import { useCallback, useEffect, useState } from 'react';
import { ClipboardCheck, Package, Gauge, ListChecks } from 'lucide-react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import StatCard from '../components/common/StatCard';
import AllocationLogsTable from '../components/report/AllocationLogsTable';
import { reportApi } from '../api/report.api';

export default function AdminReportsPage() {
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState('');

  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [logsLoading, setLogsLoading] = useState(true);
  const [logsError, setLogsError] = useState('');

  const fetchSummary = useCallback(async () => {
    setSummaryLoading(true);
    setSummaryError('');
    try {
      const res = await reportApi.getRequestsSummary();
      setSummary(res.data);
    } catch (err) {
      setSummaryError(err.message);
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    setLogsLoading(true);
    setLogsError('');
    try {
      const res = await reportApi.getAllocationLogs({ page, limit: 10 });
      setLogs(res.data.logs);
      setPagination(res.data.pagination);
    } catch (err) {
      setLogsError(err.message);
    } finally {
      setLogsLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return (
    <Layout title="Reports" subtitle="Request fulfillment and allocation history">
      <div className="space-y-6">
        {summaryLoading && <Loader label="Loading summary..." />}
        {!summaryLoading && summaryError && (
          <ErrorState message={summaryError} onRetry={fetchSummary} compact />
        )}
        {!summaryLoading && !summaryError && summary && (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              icon={ClipboardCheck}
              label="Total requests"
              value={summary.summary.totalRequestsCount}
            />
            <StatCard
              icon={Package}
              label="Requested vs allocated"
              value={`${summary.summary.totalAllocatedQuantity}/${summary.summary.totalRequestedQuantity}`}
              tone="accent"
            />
            <StatCard icon={Gauge} label="Fulfillment rate" value={summary.summary.fulfillmentRate} />
            <StatCard
              icon={ListChecks}
              label="Avg. distance"
              value={`${summary.summary.averageDistanceKm} km`}
            />
          </div>
        )}

        <div className="app-card overflow-hidden">
          <div className="px-5 py-4 border-b border-line">
            <h2 className="font-display font-semibold text-ink text-sm">Allocation logs</h2>
          </div>
          {logsLoading && <Loader label="Loading allocation logs..." />}
          {!logsLoading && logsError && <ErrorState message={logsError} onRetry={fetchLogs} />}
          {!logsLoading && !logsError && (
            <AllocationLogsTable logs={logs} pagination={pagination} onPageChange={setPage} />
          )}
        </div>
      </div>
    </Layout>
  );
}
