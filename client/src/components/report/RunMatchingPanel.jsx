import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import RouteChip from '../common/RouteChip';
import ErrorState from '../common/ErrorState';
import EmptyState from '../common/EmptyState';

export default function RunMatchingPanel({ onRun }) {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleRun = async () => {
    setRunning(true);
    setError('');
    try {
      const data = await onRun();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="app-card">
      <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-ink text-sm">Matching engine</h3>
          <p className="text-xs text-muted mt-0.5">
            Runs the allocation algorithm against every pending request.
          </p>
        </div>
        <button onClick={handleRun} disabled={running} className="btn-primary shrink-0">
          {running ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {running ? 'Running...' : 'Run matching'}
        </button>
      </div>

      <div className="p-5">
        {error && <ErrorState message={error} compact />}

        {!error && !result && (
          <EmptyState
            icon={Sparkles}
            title="Nothing run yet"
            description="Trigger the matching engine to allocate available stock to pending hospital requests."
          />
        )}

        {result && (
          <div>
            <div className="flex flex-wrap gap-4 text-xs text-muted mb-4">
              <span>
                Requests handled:{' '}
                <span className="data-mono font-medium text-ink">{result.handledRequestsCount}</span>
              </span>
              <span>
                Total allocations:{' '}
                <span className="data-mono font-medium text-ink">{result.totalAllocations}</span>
              </span>
            </div>

            {result.allocations?.length > 0 ? (
              <ul className="divide-y divide-line">
                {result.allocations.map((a) => (
                  <li key={a.logId} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                    <div>
                      <p className="font-medium text-ink">{a.medicineName}</p>
                      <RouteChip from={a.fromCity} to={a.toCity} distanceKm={a.distanceKm} />
                    </div>
                    <span className="data-mono text-primary font-semibold">+{a.allocatedQuantity}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted">No allocations were made this run.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
