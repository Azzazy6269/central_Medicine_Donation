import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { UserPlus, Users as UsersIcon } from 'lucide-react';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import UsersTable from '../components/admin/UsersTable';
import CreateAdminModal from '../components/admin/CreateAdminModal';
import { adminApi } from '../api/admin.api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [approvingId, setApprovingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await adminApi.getAllUsers();
      setUsers(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleApprove = async (userId) => {
    setApprovingId(userId);
    try {
      await adminApi.approveUser(userId);
      toast.success('User approved');
      await fetchUsers();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setApprovingId(null);
    }
  };

  const handleCreateAdmin = async (payload) => {
    setCreating(true);
    try {
      await adminApi.createAdmin(payload);
      toast.success('Admin created successfully');
      setModalOpen(false);
      await fetchUsers();
    } finally {
      setCreating(false);
    }
  };

  return (
    <Layout title="Users" subtitle="Everyone registered on the platform">
      <div className="app-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <UsersIcon size={17} className="text-primary" />
            <h2 className="font-display font-semibold text-ink text-sm">All users</h2>
          </div>
          <button onClick={() => setModalOpen(true)} className="btn-secondary">
            <UserPlus size={15} />
            New admin
          </button>
        </div>

        {loading && <Loader label="Loading users..." />}
        {!loading && error && <ErrorState message={error} onRetry={fetchUsers} />}
        {!loading && !error && (
          <UsersTable users={users} onApprove={handleApprove} approvingId={approvingId} />
        )}
      </div>

      <CreateAdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateAdmin}
        submitting={creating}
      />
    </Layout>
  );
}
