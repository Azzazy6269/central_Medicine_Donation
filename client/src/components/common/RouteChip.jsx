import { MapPin } from 'lucide-react';

/**
 * Signature UI element of the app: a small "route" indicator used anywhere
 * medicine travels from one city to another (allocation logs, matching results).
 */
export default function RouteChip({ from, to, distanceKm }) {
  const sameCity = from && to && from.toLowerCase() === to.toLowerCase();

  return (
    <div className="route-chip">
      <MapPin size={12} className="text-primary shrink-0" />
      <span className="text-ink font-medium">{from || '—'}</span>
      <span className="inline-block w-4 border-t border-dashed border-muted/50" />
      <span className="text-ink font-medium">{to || '—'}</span>
      {typeof distanceKm === 'number' && (
        <span className="text-muted">
          · {sameCity ? 'local' : `${distanceKm} km`}
        </span>
      )}
    </div>
  );
}
