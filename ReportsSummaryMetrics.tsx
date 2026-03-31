import React from 'react';
import { FileText, Download, Clock, Archive } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const summaryItems = [
  { id: 'sum-total', label: 'Total Reports', value: '41', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'sum-generated', label: 'Generated This Month', value: '7', icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: 'sum-downloads', label: 'Total Downloads', value: '158', icon: Download, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'sum-scheduled', label: 'Scheduled', value: '3', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: 'sum-archived', label: 'Archived', value: '12', icon: Archive, color: 'text-slate-500', bg: 'bg-slate-100' },
];

export default function ReportsSummaryMetrics() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {summaryItems?.map((item) => {
        const Icon = item?.icon;
        return (
          <div key={item?.id} className="metric-card flex items-center gap-3">
            <div className={`p-2 rounded-lg ${item?.bg}`}>
              <Icon size={16} className={item?.color} />
            </div>
            <div>
              <p className="font-tabular font-bold text-xl text-slate-900">{item?.value}</p>
              <p className="text-xs text-slate-500">{item?.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}