import { Search, X } from 'lucide-react';

export default function StockFilters({ filters, onChange, onClear }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  const hasActiveFilters = filters.medicineName || filters.city || filters.storageRequirement;

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 border-b border-line bg-black/[0.015]">
      <div className="relative flex-1 min-w-[180px]">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          name="medicineName"
          value={filters.medicineName}
          onChange={handleChange}
          placeholder="Search medicine name..."
          className="field-input !pl-9"
        />
      </div>

      <input
        name="city"
        value={filters.city}
        onChange={handleChange}
        placeholder="City"
        className="field-input max-w-[160px]"
      />

      <select
        name="storageRequirement"
        value={filters.storageRequirement}
        onChange={handleChange}
        className="field-input max-w-[180px]"
      >
        <option value="">Any storage</option>
        <option value="ROOM_TEMP">Room temperature</option>
        <option value="REFRIGERATED">Refrigerated</option>
      </select>

      {hasActiveFilters && (
        <button onClick={onClear} className="btn-ghost !px-2.5">
          <X size={15} />
          Clear
        </button>
      )}
    </div>
  );
}
