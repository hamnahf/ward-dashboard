import type { Filters, Status } from "../types";
import { ALL_STATUSES } from "../types";

interface Props {
  filters: Filters;
  wards: string[];
  onChange: (filters: Filters) => void;
}

export function SearchBar({ filters, wards, onChange }: Props) {
  return (
    <div className="filters">
      <label>
        Search by name
        <input
          type="search"
          value={filters.search}
          placeholder="e.g. Anna"
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </label>

      <label>
        Ward
        <select value={filters.ward} onChange={(e) => onChange({ ...filters, ward: e.target.value })}>
          <option value="All">All wards</option>
          {wards.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>
      </label>

      <label>
        Status
        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as Status | "All" })}
        >
          <option value="All">All statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
