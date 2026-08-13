import { HeartHandshake, Boxes, ClipboardCheck, Gauge } from 'lucide-react';
import StatCard from '../common/StatCard';
import Badge from '../common/Badge';

const STATUS_ORDER = ['PENDING', 'PARTIALLY_FULFILLED', 'FULFILLED', 'REJECTED'];

export default function DashboardOverview({ dashboard }) {
  if (!dashboard) return null;

  const { donations, stockStatus, requestsFulfillment } = dashboard;
  const { summary, statusBreakdown } = requestsFulfillment || {};
  const totalStatuses = Object.values(statusBreakdown || {}).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={HeartHandshake}
          label="Donations"
          value={donations?.totalDonations ?? 0}
          sublabel={`${donations?.accepted ?? 0} accepted · ${donations?.rejected ?? 0} rejected`}
        />
        <StatCard
          icon={Boxes}
          label="Available stock"
          value={stockStatus?.totalAvailableUnits ?? 0}
          sublabel={`${stockStatus?.availableBatches ?? 0} batches`}
        />
        <StatCard
          icon={ClipboardCheck}
          label="Fulfillment rate"
          value={summary?.fulfillmentRate ?? '—'}
          sublabel={`${summary?.totalRequestsCount ?? 0} requests handled`}
          tone="accent"
        />
        <StatCard
          icon={Gauge}
          label="Avg. distance"
          value={summary ? `${summary.averageDistanceKm} km` : '—'}
          sublabel="Per allocation"
        />
      </div>

      <div className="app-card">
        <div className="px-5 py-4 border-b border-line">
          <h3 className="font-display font-semibold text-ink text-sm">Request status breakdown</h3>
        </div>
        <div className="p-5 space-y-3">
          {STATUS_ORDER.map((status) => {
            const count = statusBreakdown?.[status] ?? 0;
            const pct = Math.round((count / totalStatuses) * 100);
            return (
              <div key={status} className="flex items-center gap-3">
                <div className="w-40 shrink-0">
                  <Badge tone={status}>{status}</Badge>
                </div>
                <div className="flex-1 h-2 rounded-full bg-black/5 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-xs data-mono text-muted">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
