import { ListTree } from 'lucide-react';
import RouteChip from '../common/RouteChip';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import Pagination from '../common/Pagination';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function AllocationLogsTable({ logs, pagination, onPageChange }) {
  if (!logs || logs.length === 0) {
    return (
      <EmptyState
        icon={ListTree}
        title="No allocations yet"
        description="Once the matching engine runs, every stock-to-request allocation will be logged here."
      />
    );
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted uppercase tracking-wide border-b border-line">
              <th className="py-3 px-5 font-medium">Medicine</th>
              <th className="py-3 px-5 font-medium">Hospital</th>
              <th className="py-3 px-5 font-medium">Route</th>
              <th className="py-3 px-5 font-medium">Qty</th>
              <th className="py-3 px-5 font-medium">Allocated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-black/[0.02]">
                <td className="py-3 px-5">
                  <p className="font-medium text-ink">{log.request?.medicineName}</p>
                  <Badge tone={log.request?.patientStatus}>{log.request?.patientStatus}</Badge>
                </td>
                <td className="py-3 px-5">
                  <p className="text-ink">{log.request?.hospital?.name}</p>
                  <p className="text-xs text-muted">{log.request?.hospital?.email}</p>
                </td>
                <td className="py-3 px-5">
                  <RouteChip from={log.stock?.city} to={log.request?.hospitalCity} distanceKm={log.distanceKm} />
                </td>
                <td className="py-3 px-5 data-mono font-medium text-ink">{log.allocatedQuantity}</td>
                <td className="py-3 px-5 data-mono text-muted">{formatDate(log.allocatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}
