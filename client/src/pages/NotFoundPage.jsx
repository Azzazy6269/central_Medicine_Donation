import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-6">
      <div className="text-center max-w-sm">
        <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto">
          <Compass size={22} className="text-primary" />
        </div>
        <p className="font-display text-2xl font-semibold text-ink mt-4">Page not found</p>
        <p className="text-sm text-muted mt-2">
          The page you're looking for doesn't exist or was moved.
        </p>
        <Link to="/" className="btn-primary inline-flex mt-6">
          Back to safety
        </Link>
      </div>
    </div>
  );
}
