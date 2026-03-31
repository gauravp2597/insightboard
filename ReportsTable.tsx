'use client';

import React, { useState } from 'react';
import Badge from '@/components/ui/Badge';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Download,
  Trash2,
  MoreHorizontal,
  CheckSquare,
} from 'lucide-react';

interface Report {
  id: string;
  name: string;
  type: 'Revenue' | 'Conversion' | 'Retention' | 'User Growth' | 'Operations';
  status: 'Generated' | 'Scheduled' | 'Draft' | 'Archived';
  owner: string;
  dateRange: string;
  generated: string;
  size: string;
  pages: number;
  downloads: number;
}

// Backend: replace with GET /api/reports?page=1&limit=10
const allReports: Report[] = [
  { id: 'rpt-0041', name: 'Q1 2026 Executive Summary', type: 'Revenue', status: 'Generated', owner: 'Marcus Reid', dateRange: 'Jan–Mar 2026', generated: 'Mar 27, 2026', size: '4.2 MB', pages: 92, downloads: 14 },
  { id: 'rpt-0040', name: 'March Conversion Funnel Analysis', type: 'Conversion', status: 'Generated', owner: 'Priya Sharma', dateRange: 'Mar 1–27, 2026', generated: 'Mar 27, 2026', size: '1.8 MB', pages: 38, downloads: 7 },
  { id: 'rpt-0039', name: 'Weekly Churn Report — W12', type: 'Retention', status: 'Generated', owner: 'System', dateRange: 'Mar 18–24, 2026', generated: 'Mar 24, 2026', size: '0.9 MB', pages: 18, downloads: 22 },
  { id: 'rpt-0038', name: 'Enterprise Segment Deep Dive', type: 'User Growth', status: 'Draft', owner: 'Daniel Osei', dateRange: 'Feb–Mar 2026', generated: '—', size: '—', pages: 0, downloads: 0 },
  { id: 'rpt-0037', name: 'February Revenue Summary', type: 'Revenue', status: 'Archived', owner: 'Marcus Reid', dateRange: 'Feb 1–28, 2026', generated: 'Mar 1, 2026', size: '3.7 MB', pages: 84, downloads: 31 },
  { id: 'rpt-0036', name: 'SMB Cohort Retention Analysis', type: 'Retention', status: 'Scheduled', owner: 'Priya Sharma', dateRange: 'Mar 2026', generated: 'Mar 31, 2026', size: '—', pages: 0, downloads: 0 },
  { id: 'rpt-0035', name: 'Ops Pipeline — March', type: 'Operations', status: 'Generated', owner: 'System', dateRange: 'Mar 1–27, 2026', generated: 'Mar 27, 2026', size: '2.1 MB', pages: 46, downloads: 9 },
  { id: 'rpt-0034', name: 'User Growth — Q4 2025', type: 'User Growth', status: 'Archived', owner: 'Daniel Osei', dateRange: 'Oct–Dec 2025', generated: 'Jan 3, 2026', size: '5.1 MB', pages: 108, downloads: 54 },
  { id: 'rpt-0033', name: 'Agency Conversion Breakdown', type: 'Conversion', status: 'Generated', owner: 'Priya Sharma', dateRange: 'Mar 2026', generated: 'Mar 25, 2026', size: '1.2 MB', pages: 24, downloads: 3 },
  { id: 'rpt-0032', name: 'Weekly Churn Report — W11', type: 'Retention', status: 'Archived', owner: 'System', dateRange: 'Mar 11–17, 2026', generated: 'Mar 17, 2026', size: '0.8 MB', pages: 16, downloads: 18 },
];

const typeVariant = (t: Report['type']) => {
  const map: Record<Report['type'], 'info' | 'success' | 'warning' | 'purple' | 'neutral'> = {
    Revenue: 'info',
    Conversion: 'success',
    Retention: 'warning',
    'User Growth': 'purple',
    Operations: 'neutral',
  };
  return map[t];
};

const statusVariant = (s: Report['status']) => {
  const map: Record<Report['status'], 'success' | 'info' | 'neutral' | 'danger'> = {
    Generated: 'success',
    Scheduled: 'info',
    Draft: 'neutral',
    Archived: 'danger',
  };
  return map[s];
};

type SortKey = keyof Report;

interface ReportsTableProps {
  searchQuery: string;
  statusFilter: string;
  typeFilter: string;
}

export default function ReportsTable({ searchQuery, statusFilter, typeFilter }: ReportsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = allReports.filter((r) => {
    const q = searchQuery.toLowerCase();
    const matchQ = !q || r.name.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q) || r.id.includes(q);
    const matchS = !statusFilter || r.status === statusFilter;
    const matchT = !typeFilter || r.type === typeFilter;
    return matchQ && matchS && matchT;
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageData = sorted.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === pageData.length) setSelected(new Set());
    else setSelected(new Set(pageData.map((r) => r.id)));
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={12} className="text-slate-400 ml-1" />;
    return sortDir === 'asc'
      ? <ArrowUp size={12} className="text-blue-600 ml-1" />
      : <ArrowDown size={12} className="text-blue-600 ml-1" />;
  };

  return (
    <div className="card-section overflow-hidden">
      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-5 py-3 bg-blue-50 border-b border-blue-200 animate-slide-up">
          <CheckSquare size={16} className="text-blue-600" />
          <span className="text-sm font-medium text-blue-800">{selected.size} report{selected.size > 1 ? 's' : ''} selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <button className="btn-secondary text-xs py-1.5">
              <Download size={13} />
              Download Selected
            </button>
            <button className="btn-danger text-xs py-1.5">
              <Trash2 size={13} />
              Delete Selected
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="table-th w-10">
                <input
                  type="checkbox"
                  checked={selected.size === pageData.length && pageData.length > 0}
                  onChange={toggleAll}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('id')}>
                  ID <SortIcon col="id" />
                </button>
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('name')}>
                  Report Name <SortIcon col="name" />
                </button>
              </th>
              <th className="table-th">Type</th>
              <th className="table-th">Status</th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('owner')}>
                  Owner <SortIcon col="owner" />
                </button>
              </th>
              <th className="table-th">Date Range</th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('generated')}>
                  Generated <SortIcon col="generated" />
                </button>
              </th>
              <th className="table-th text-right">Size</th>
              <th className="table-th text-right">Downloads</th>
              <th className="table-th">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((r) => (
              <tr
                key={r.id}
                className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${
                  selected.has(r.id) ? 'bg-blue-50/40' : ''
                }`}
              >
                <td className="table-td">
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() => toggleSelect(r.id)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="table-td font-mono text-xs text-slate-500">{r.id}</td>
                <td className="table-td max-w-[220px]">
                  <p className="font-medium text-slate-900 truncate">{r.name}</p>
                </td>
                <td className="table-td">
                  <Badge variant={typeVariant(r.type)}>{r.type}</Badge>
                </td>
                <td className="table-td">
                  <Badge variant={statusVariant(r.status)}>{r.status}</Badge>
                </td>
                <td className="table-td text-slate-600">{r.owner}</td>
                <td className="table-td text-slate-500 text-xs">{r.dateRange}</td>
                <td className="table-td text-slate-500 text-xs">{r.generated}</td>
                <td className="table-td text-right font-tabular text-xs text-slate-600">{r.size}</td>
                <td className="table-td text-right font-tabular text-slate-600">{r.downloads || '—'}</td>
                <td className="table-td">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="View report"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                      title="Download report"
                    >
                      <Download size={14} />
                    </button>
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                      title="More options"
                    >
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-50 border-t border-slate-200">
              <td colSpan={11} className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length} reports
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={`page-${i + 1}`}
                        onClick={() => setPage(i + 1)}
                        className={`w-8 h-8 text-xs font-medium rounded-md transition-colors ${
                          page === i + 1
                            ? 'bg-blue-600 text-white' :'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}