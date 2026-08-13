import { Boxes } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function StockTable({ stocks }) {
  if (!stocks || stocks.length === 0) {
    return (
      <EmptyState
        icon={Boxes}
        title="No stock matches these filters"
        description="Try clearing the filters, or check back after more donations are accepted."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-muted uppercase tracking-wide border-b border-line">
            <th className="py-3 px-5 font-medium">Medicine</th>
            <th className="py-3 px-5 font-medium">Available</th>
            <th className="py-3 px-5 font-medium">Storage</th>
            <th className="py-3 px-5 font-medium">City</th>
            <th className="py-3 px-5 font-medium">Expires</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {stocks.map((s) => (
            <tr key={s.id} className="hover:bg-black/[0.02]">
              <td className="py-3 px-5">
                <p className="font-medium text-ink">{s.medicineName}</p>
                <p className="text-xs text-muted">{s.dosage}</p>
              </td>
              <td className="py-3 px-5 data-mono font-medium text-ink">{s.availableQuantity}</td>
              <td className="py-3 px-5">
                <Badge tone={s.storageRequirements}>{s.storageRequirements}</Badge>
              </td>
              <td className="py-3 px-5 text-muted">{s.city}</td>
              <td className="py-3 px-5 data-mono text-muted">{formatDate(s.expirationDate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
