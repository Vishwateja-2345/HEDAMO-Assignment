import { Filter, ArrowUpDown } from 'lucide-react';

interface FilterControlsProps {
  categoryFilter: string;
  statusFilter: string;
  sortBy: string;
  onCategoryChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSortChange: (value: string) => void;
  categories: string[];
  statuses?: string[];
}

export function FilterControls({
  categoryFilter,
  statusFilter,
  sortBy,
  onCategoryChange,
  onStatusChange,
  onSortChange,
  categories,
  statuses = [],
}: FilterControlsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-slate-500" />
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-transparent cursor-pointer transition-all"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-transparent cursor-pointer transition-all"
      >
        <option value="">All Statuses</option>
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2 ml-auto">
        <ArrowUpDown className="w-4 h-4 text-slate-500" />
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:border-transparent cursor-pointer transition-all"
        >
          <option value="name">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
          <option value="updated">Recently Updated</option>
          <option value="updated-asc">Oldest Updated</option>
        </select>
      </div>
    </div>
  );
}
