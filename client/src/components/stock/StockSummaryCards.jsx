import { Boxes, PackageCheck, AlertOctagon } from 'lucide-react';
import StatCard from '../common/StatCard';

export default function StockSummaryCards({ summary }) {
  if (!summary) return null;

  const cityBreakdown = (summary.stockByCity || [])
    .map((c) => `${c.city}: ${c._sum?.availableQuantity ?? 0}`)
    .join(' · ');

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <StatCard icon={Boxes} label="Batches in stock" value={summary.totalBatches} tone="primary" />
      <StatCard
        icon={PackageCheck}
        label="Units available"
        value={summary.totalUnitsAvailable}
        sublabel={cityBreakdown || undefined}
        tone="primary"
      />
      <StatCard
        icon={AlertOctagon}
        label="Expiring soon"
        value={summary.expiringSoonBatches}
        sublabel="Batches close to expiry"
        tone={summary.expiringSoonBatches > 0 ? 'accent' : 'primary'}
      />
    </div>
  );
}
