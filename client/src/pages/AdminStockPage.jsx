import { useCallback, useEffect, useState } from 'react';
import { Boxes } from 'lucide-react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import StockSummaryCards from '../components/stock/StockSummaryCards';
import StockFilters from '../components/stock/StockFilters';
import StockTable from '../components/stock/StockTable';
import Pagination from '../components/common/Pagination';
import { stockApi } from '../api/stock.api';

const initialFilters = { medicineName: '', city: '', storageRequirement: '' };

export default function AdminStockPage() {
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState('');

  const [stocks, setStocks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSummary = useCallback(async () => {
    setSummaryError('');
    try {
      const res = await stockApi.getSummary();
      setSummary(res.data);
    } catch (err) {
      setSummaryError(err.message);
    }
  }, []);

  const fetchStock = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (filters.medicineName) params.medicineName = filters.medicineName;
      if (filters.city) params.city = filters.city;
      if (filters.storageRequirement) params.storageRequirement = filters.storageRequirement;

      const res = await stockApi.getAllStock(params);
      setStocks(res.data.stocks);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    fetchStock();
  }, [fetchStock]);

  const handleFiltersChange = (next) => {
    setFilters(next);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  return (
    <Layout title="Stock" subtitle="Medicine currently available across all cities">
      <div className="space-y-6">
        {summaryError ? (
          <ErrorState message={summaryError} onRetry={fetchSummary} compact />
        ) : (
          <StockSummaryCards summary={summary} />
        )}

        <div className="app-card overflow-hidden">
          <div className="px-5 py-4 border-b border-line flex items-center gap-2">
            <Boxes size={17} className="text-primary" />
            <h2 className="font-display font-semibold text-ink text-sm">Available batches</h2>
          </div>

          <StockFilters filters={filters} onChange={handleFiltersChange} onClear={handleClearFilters} />

          {loading && <Loader label="Loading stock..." />}
          {!loading && error && <ErrorState message={error} onRetry={fetchStock} />}
          {!loading && !error && (
            <>
              <StockTable stocks={stocks} />
              <Pagination
                currentPage={pagination?.currentPage}
                totalPages={pagination?.totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
