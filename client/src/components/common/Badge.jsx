import clsx from 'clsx';

const STYLES = {
  // Donation statuses
  ACCEPTED: 'bg-primary-50 text-primary',
  REJECTED: 'bg-danger-light text-danger',

  // Request statuses
  PENDING: 'bg-accent/10 text-accent',
  FULFILLED: 'bg-primary-50 text-primary',
  PARTIALLY_FULFILLED: 'bg-accent/10 text-accent',

  // Patient status
  EMERGENCY: 'bg-danger-light text-danger',
  ROUTINE: 'bg-black/5 text-muted',

  // Active / inactive
  ACTIVE: 'bg-primary-50 text-primary',
  INACTIVE: 'bg-black/5 text-muted',

  // Roles
  ADMIN: 'bg-ink/5 text-ink',
  HOSPITAL: 'bg-primary-50 text-primary',
  DONOR: 'bg-accent/10 text-accent',

  // Storage
  ROOM_TEMP: 'bg-black/5 text-muted',
  REFRIGERATED: 'bg-primary-50 text-primary',
};

export default function Badge({ children, tone }) {
  const key = tone || String(children).toUpperCase().replace(/\s+/g, '_');
  const className = STYLES[key] || 'bg-black/5 text-muted';

  return (
    <span className={clsx('badge', className)}>
      {String(children).replaceAll('_', ' ')}
    </span>
  );
}
