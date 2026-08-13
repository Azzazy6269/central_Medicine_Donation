import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function ErrorState({ message, onRetry, compact = false }) {
  if (compact) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-danger-light border border-danger/20 px-3.5 py-2.5 text-sm text-danger">
        <AlertTriangle size={16} className="shrink-0" />
        <span className="flex-1">{message}</span>
        {onRetry && (
          <button onClick={onRetry} className="font-semibold underline underline-offset-2 hover:opacity-80">
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 py-12 px-6">
      <div className="w-11 h-11 rounded-full bg-danger-light flex items-center justify-center">
        <AlertTriangle size={20} className="text-danger" />
      </div>
      <div>
        <p className="font-semibold text-ink">Couldn't load this data</p>
        <p className="text-sm text-muted mt-1 max-w-sm">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary mt-1">
          <RotateCcw size={15} />
          Try again
        </button>
      )}
    </div>
  );
}
