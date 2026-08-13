import clsx from 'clsx';

export default function StatCard({ icon: Icon, label, value, sublabel, tone = 'primary' }) {
  const toneClasses = {
    primary: 'bg-primary-50 text-primary',
    accent: 'bg-accent/10 text-accent',
    danger: 'bg-danger-light text-danger',
  };

  return (
    <div className="app-card p-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
        <p className="mt-2 text-2xl font-display font-semibold text-ink data-mono truncate">{value}</p>
        {sublabel && <p className="mt-1 text-xs text-muted">{sublabel}</p>}
      </div>
      {Icon && (
        <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', toneClasses[tone])}>
          <Icon size={18} />
        </div>
      )}
    </div>
  );
}
