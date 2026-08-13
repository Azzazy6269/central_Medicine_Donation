import { Loader2 } from 'lucide-react';

export default function Loader({ label = 'Loading...', size = 20 }) {
  return (
    <div className="flex items-center gap-2 text-muted text-sm py-6 justify-center">
      <Loader2 size={size} className="animate-spin text-primary" />
      <span>{label}</span>
    </div>
  );
}
