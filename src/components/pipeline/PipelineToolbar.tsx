
import { useState } from 'react';

import {
  LayoutGrid,
  List,
  Filter,
  ChevronDown,
  Check,
} from 'lucide-react';

import type { DealHealth } from '../../types/deal';

interface PipelineToolbarProps {
  activeFilter: DealHealth | 'All';
  onFilterChange: (filter: DealHealth | 'All') => void;
}

const PipelineToolbar = ({
  activeFilter,
  onFilterChange,
}: PipelineToolbarProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPipeline, setSelectedPipeline] = useState('All Pipelines');

  const filters: (DealHealth | 'All')[] = [
    'All',
    'On Track',
    'Need Attention',
    'At Risk',
  ];

  return (
    <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-3">

      {/* Left Controls */}
      <div className="flex flex-wrap items-center gap-2">

        <button
          type="button"
          aria-label="Board view"
          className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-blue-700"
        >
          <LayoutGrid size={17} />
        </button>

        <button
          type="button"
          aria-label="List view"
          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
        >
          <List size={17} />
        </button>

        <div className="relative">
          <select
            value={selectedPipeline}
            onChange={(e) => setSelectedPipeline(e.target.value)}
            className="cursor-pointer appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-slate-700 outline-none hover:bg-slate-50 focus:border-blue-400"
          >
            <option>All Pipelines</option>
            <option>Enterprise Sales</option>
            <option>Inbound Sales</option>
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>

        {/* Filter Button */}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
            activeFilter !== 'All'
              ? 'border-blue-200 bg-blue-50 text-blue-700'
              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Filter size={15} />
          Filter
          <ChevronDown size={14} />
        </button>

        {showFilters && (
          <div className="absolute left-6 top-full z-30 mt-1 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">

            <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Deal Health
            </p>

            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  onFilterChange(filter);
                  setShowFilters(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                {filter}

                {activeFilter === filter && (
                  <Check size={15} className="text-blue-600" />
                )}
              </button>
            ))}

          </div>
        )}

      </div>

      {/* Right Information */}
      <p className="text-xs text-slate-500">
        Updated just now
      </p>

    </div>
  );
};

export default PipelineToolbar;
