import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import {
  LayoutDashboard,
  HeartHandshake,
  ClipboardList,
  Users,
  Boxes,
  BarChart3,
  Cross,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_BY_ROLE = {
  DONOR: [{ to: '/donor', label: 'My donations', icon: HeartHandshake }],
  HOSPITAL: [{ to: '/hospital', label: 'My requests', icon: ClipboardList }],
  ADMIN: [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/stock', label: 'Stock', icon: Boxes },
    { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const items = NAV_BY_ROLE[user?.role] || [];

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col md:shrink-0 border-r border-line bg-card">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-line">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Cross size={16} className="text-white" />
        </div>
        <span className="font-display font-semibold text-ink tracking-tight">MedShare</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary'
                  : 'text-muted hover:bg-black/5 hover:text-ink'
              )
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-line">
        <p className="text-[11px] text-muted leading-snug">
          Redistributing surplus medicine to the hospitals that need it, before it expires.
        </p>
      </div>
    </aside>
  );
}
