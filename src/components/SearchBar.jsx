import { Filter, Search, X } from 'lucide-react';
import { FILTER_OPTIONS } from '../data/kits';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
}) {
  return (
    <div className="mb-8 flex flex-col gap-3 rounded-[28px] border border-[#101828]/10 bg-white p-2.5 shadow-[0_6px_24px_-8px_rgba(16,24,40,0.08)] sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-4 sm:py-2">
      <div className="relative flex flex-1 items-center">
        <Search
          className="pointer-events-none ml-2 h-4 w-4 shrink-0 text-[#FF5A0A]"
          aria-hidden="true"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search a kit..."
          aria-label="Search a kit"
          className="w-full bg-transparent px-3 py-2 text-sm text-[#101828] placeholder:text-[#667085] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="mr-1 rounded-full p-1 text-[#667085] transition-colors hover:bg-[#101828]/5 hover:text-[#101828] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5 border-t border-[#101828]/8 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3"
        role="group"
        aria-label="Filter kits by category"
      >
        <Filter
          className="mr-1 ml-1 h-4 w-4 shrink-0 text-[#667085]"
          aria-hidden="true"
        />
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeFilter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onFilterChange(option.id)}
              aria-pressed={isActive}
              className={`rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] sm:text-sm ${
                isActive
                  ? 'bg-[#101828] text-white shadow-xs'
                  : 'text-[#475467] hover:bg-[#101828]/5 hover:text-[#101828]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
