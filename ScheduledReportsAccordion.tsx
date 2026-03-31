'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Edit, Trash2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const scheduled = [
  { id: 'sched-001', name: 'SMB Cohort Retention Analysis', frequency: 'Monthly', nextRun: 'Mar 31, 2026', format: 'PDF', recipients: 2 },
  { id: 'sched-002', name: 'Weekly Churn Report', frequency: 'Weekly (Mon)', nextRun: 'Mar 31, 2026', format: 'CSV', recipients: 4 },
  { id: 'sched-003', name: 'Daily Revenue Snapshot', frequency: 'Daily', nextRun: 'Mar 28, 2026', format: 'PDF', recipients: 1 },
];

export default function ScheduledReportsAccordion() {
  const [open, setOpen] = useState(true);

  return (
    <div className="card-section overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-amber-500" />
          <span className="text-sm font-semibold text-slate-900">Scheduled Reports</span>
          <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-amber-100 text-amber-700">
            {scheduled?.length}
          </span>
        </div>
        {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
      </button>
      {open && (
        <div className="border-t border-slate-100 divide-y divide-slate-100 animate-slide-up">
          {scheduled?.map((s) => (
            <div key={s?.id} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{s?.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {s?.frequency} · Next: {s?.nextRun} · {s?.recipients} recipient{s?.recipients > 1 ? 's' : ''}
                </p>
              </div>
              <Badge variant="warning">{s?.format}</Badge>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Edit schedule">
                  <Edit size={13} />
                </button>
                <button className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Delete schedule — this cannot be undone">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}