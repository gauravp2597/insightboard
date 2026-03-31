'use client';

import React, { useState } from 'react';
import { Calendar, RefreshCw, Download, Plus } from 'lucide-react';

const ranges = [
  { id: 'range-today', label: 'Today' },
  { id: 'range-7d', label: '7 Days' },
  { id: 'range-30d', label: '30 Days' },
  { id: 'range-q1', label: 'Q1 2026' },
  { id: 'range-custom', label: 'Custom' },
];

export default function DashboardFilters() {
  const [activeRange, setActiveRange] = useState('range-30d');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div>
        <h1 className="text-[22px] font-extrabold text-[rgba(183,203,241,1)] italic underline m-[3px] p-[3px]">Your Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Last updated: Mar 27, 2026 at 7:23 AM
        </p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
          {ranges?.map((r) => (
            <button
              key={r?.id}
              onClick={() => setActiveRange(r?.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 ${
                activeRange === r?.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {r?.label}
            </button>
          ))}
        </div>
        {activeRange === 'range-custom' && (
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-3 py-1.5">
            <Calendar size={14} className="text-slate-400" />
            <input type="date" className="text-xs text-slate-700 focus:outline-none" />
            <span className="text-slate-400 text-xs">–</span>
            <input type="date" className="text-xs text-slate-700 focus:outline-none" />
          </div>
        )}
        <button
          onClick={handleRefresh}
          className="btn-secondary"
          aria-label="Refresh data"
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
        <button className="btn-secondary">
          <Download size={14} />
          <span className="hidden sm:inline">Export</span>
        </button>
        <button className="btn-primary">
          <Plus size={14} />
          New Order
        </button>
      </div>
    </div>
  );
}
