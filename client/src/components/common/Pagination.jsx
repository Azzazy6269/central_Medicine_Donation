import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between border-t border-line px-5 py-3.5">
      <p className="text-xs text-muted">
        Page <span className="data-mono font-medium text-ink">{currentPage}</span> of{' '}
        <span className="data-mono font-medium text-ink">{totalPages}</span>
      </p>
      <div className="flex items-center gap-2">
        <button
          className="btn-secondary !px-3 !py-1.5"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={15} />
          Prev
        </button>
        <button
          className="btn-secondary !px-3 !py-1.5"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
