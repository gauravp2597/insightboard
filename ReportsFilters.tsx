'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, Plus, Download } from 'lucide-react';

interface ReportsFiltersProps {
  onSearch: (q: string) => void;
  onStatusFilter: (s: string) => void;
  onTypeFilter: (t: string) => void;
  onGenerate: () => void;
}

export default function ReportsFilters({
  onSearch,
  onStatusFilter,
  onTypeFilter,
  onGenerate,
}: ReportsFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search reports by name or owner..."
            className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : ''}`}
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
          <button className="btn-secondary">
            <Download size={14} />
            Export All
          </button>
          <button onClick={onGenerate} className="btn-primary">
            <Plus size={14} />
            Generate Report
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 animate-slide-up">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-slate-600">Status</label>
            <select
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Generated">Generated</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-slate-600">Type</label>
            <select
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onTypeFilter(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Revenue">Revenue</option>
              <option value="Conversion">Conversion</option>
              <option value="Retention">Retention</option>
              <option value="User Growth">User Growth</option>
              <option value="Operations">Operations</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-slate-600">Date Range</label>
            <input
              type="date"
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-slate-400 text-sm">–</span>
            <input
              type="date"
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}