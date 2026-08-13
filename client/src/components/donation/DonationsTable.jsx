import { PackageX } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function DonationsTable({ donations }) {
  if (!donations || donations.length === 0) {
    return (
      <EmptyState
        icon={PackageX}
        title="No donations yet"
        description="Medicine you donate will show up here, along with whether it was accepted into stock."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-muted uppercase tracking-wide border-b border-line">
            <th className="py-3 px-5 font-medium">Medicine</th>
            <th className="py-3 px-5 font-medium">Qty</th>
            <th className="py-3 px-5 font-medium">Expires</th>
            <th className="py-3 px-5 font-medium">Center</th>
            <th className="py-3 px-5 font-medium">Status</th>
            <th className="py-3 px-5 font-medium">Submitted</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {donations.map((d) => (
            <tr key={d.id} className="hover:bg-black/[0.02]">
              <td className="py-3 px-5">
                <p className="font-medium text-ink">{d.medicineName}</p>
                <p className="text-xs text-muted">{d.dosage}</p>
              </td>
              <td className="py-3 px-5 data-mono">{d.quantity}</td>
              <td className="py-3 px-5 data-mono text-muted">{formatDate(d.expirationDate)}</td>
              <td className="py-3 px-5 text-muted">{d.centerCity}</td>
              <td className="py-3 px-5">
                <Badge tone={d.status}>{d.status}</Badge>
                {d.status === 'REJECTED' && d.rejectionReason && (
                  <p className="text-xs text-danger mt-1 max-w-xs">{d.rejectionReason}</p>
                )}
              </td>
              <td className="py-3 px-5 data-mono text-muted">{formatDate(d.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
