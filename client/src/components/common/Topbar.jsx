import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Badge from './Badge';

export default function Topbar({ title, subtitle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="h-16 shrink-0 border-b border-line bg-card flex items-center justify-between px-5 md:px-8">
      <div className="min-w-0">
        <h1 className="font-display text-lg font-semibold text-ink truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted mt-0.5 truncate">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-sm font-medium text-ink leading-tight">{user?.name}</span>
          <div className="mt-0.5">
            <Badge tone={user?.role}>{user?.role}</Badge>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="btn-ghost !px-2.5"
          title="Log out"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}
