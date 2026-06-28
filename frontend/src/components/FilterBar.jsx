import { useState } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS, SORT_OPTIONS } from '../utils/constants';

const FilterBar = ({ filters, onFilterChange, onReset }) => {
  const [searchInput, setSearchInput] = useState(filters.search);

  // Debounce search: apply only when user presses Enter or blurs
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') onFilterChange('search', searchInput.trim());
  };

  const hasActiveFilters = filters.search || filters.status || filters.priority || filters.sort !== 'newest';

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3">
      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search tasks…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          onBlur={() => onFilterChange('search', searchInput.trim())}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Row: Status / Priority / Sort / Reset */}
      <div className="flex flex-wrap gap-2">
        <Select
          value={filters.status}
          onChange={(v) => onFilterChange('status', v)}
          options={[{ value: '', label: 'All Statuses' }, ...STATUS_OPTIONS.map((s) => ({ value: s, label: s }))]}
        />
        <Select
          value={filters.priority}
          onChange={(v) => onFilterChange('priority', v)}
          options={[{ value: '', label: 'All Priorities' }, ...PRIORITY_OPTIONS.map((p) => ({ value: p, label: p }))]}
        />
        <Select
          value={filters.sort}
          onChange={(v) => onFilterChange('sort', v)}
          options={SORT_OPTIONS.map((s) => ({ value: s.value, label: s.label }))}
        />
        {hasActiveFilters && (
          <button
            onClick={() => { setSearchInput(''); onReset(); }}
            className="px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 border border-slate-200 dark:border-slate-600 rounded-lg hover:border-red-300 transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

const Select = ({ value, onChange, options }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="flex-1 min-w-[130px] px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

export default FilterBar;
