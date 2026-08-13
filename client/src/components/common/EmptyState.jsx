export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 py-14 px-6">
      {Icon && (
        <div className="w-11 h-11 rounded-full bg-primary-50 flex items-center justify-center">
          <Icon size={20} className="text-primary" />
        </div>
      )}
      <div>
        <p className="font-semibold text-ink">{title}</p>
        {description && <p className="text-sm text-muted mt-1 max-w-sm">{description}</p>}
      </div>
      {action}
    </div>
  );
}
