import { Users, CheckCircle2, Loader2 } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function UsersTable({ users, onApprove, approvingId }) {
  if (!users || users.length === 0) {
    return <EmptyState icon={Users} title="No users found" description="Registered donors and hospitals will show up here." />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-muted uppercase tracking-wide border-b border-line">
            <th className="py-3 px-5 font-medium">Name</th>
            <th className="py-3 px-5 font-medium">Email</th>
            <th className="py-3 px-5 font-medium">City</th>
            <th className="py-3 px-5 font-medium">Role</th>
            <th className="py-3 px-5 font-medium">Status</th>
            <th className="py-3 px-5 font-medium">Joined</th>
            <th className="py-3 px-5 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-black/[0.02]">
              <td className="py-3 px-5 font-medium text-ink">{u.name}</td>
              <td className="py-3 px-5 text-muted">{u.email}</td>
              <td className="py-3 px-5 text-muted">{u.city}</td>
              <td className="py-3 px-5">
                <Badge tone={u.role}>{u.role}</Badge>
              </td>
              <td className="py-3 px-5">
                <Badge tone={u.isActive ? 'ACTIVE' : 'INACTIVE'}>
                  {u.isActive ? 'Active' : 'Pending'}
                </Badge>
              </td>
              <td className="py-3 px-5 data-mono text-muted">{formatDate(u.createdAt)}</td>
              <td className="py-3 px-5 text-right">
                {!u.isActive ? (
                  <button
                    onClick={() => onApprove(u.id)}
                    disabled={approvingId === u.id}
                    className="btn-secondary !py-1.5 !px-3"
                  >
                    {approvingId === u.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={14} />
                    )}
                    Approve
                  </button>
                ) : (
                  <span className="text-xs text-muted">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
