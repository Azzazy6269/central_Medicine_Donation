import { ClipboardX, Truck } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RequestsList({ requests }) {
  if (!requests || requests.length === 0) {
    return (
      <EmptyState
        icon={ClipboardX}
        title="No requests yet"
        description="Medicine requests you submit will show up here, along with how much has been allocated."
      />
    );
  }

  return (
    <div className="divide-y divide-line">
      {requests.map((r) => {
        const allocated = (r.allocationLogs || []).reduce((sum, l) => sum + l.allocatedQuantity, 0);

        return (
          <div key={r.id} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-ink">{r.medicineName}</p>
                  <Badge tone={r.patientStatus}>{r.patientStatus}</Badge>
                </div>
                <p className="text-xs text-muted mt-1">
                  Requested <span className="data-mono text-ink">{r.requestedQuantity}</span> units
                  {r.hospitalCity ? ` · ${r.hospitalCity}` : ''} · {formatDate(r.createdAt)}
                </p>
              </div>
              <Badge tone={r.status}>{r.status}</Badge>
            </div>

            {r.allocationLogs && r.allocationLogs.length > 0 ? (
              <div className="mt-3 rounded-lg bg-primary-50/50 border border-primary/10 px-3.5 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2">
                  <Truck size={13} />
                  {allocated} / {r.requestedQuantity} units allocated
                </div>
                <ul className="space-y-1.5">
                  {r.allocationLogs.map((log) => (
                    <li key={log.id} className="flex items-center justify-between text-xs text-muted">
                      <span className="font-mono">
                        +{log.allocatedQuantity} units{' '}
                        {log.distanceKm === 0 ? '· local stock' : `· ${log.distanceKm} km away`}
                      </span>
                      <span className="font-mono">{formatDate(log.allocatedAt)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-xs text-muted mt-3">Waiting for the matching engine to allocate stock.</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
