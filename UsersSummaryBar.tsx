import React from 'react';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const stats = [
  { id: 'ustat-total', label: 'Total Users', value: '12', icon: Users, bg: 'bg-blue-50', color: 'text-blue-600' },
  { id: 'ustat-active', label: 'Active', value: '8', icon: UserCheck, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  { id: 'ustat-invited', label: 'Invited', value: '2', icon: Clock, bg: 'bg-amber-50', color: 'text-amber-600' },
  { id: 'ustat-suspended', label: 'Suspended / Deactivated', value: '2', icon: UserX, bg: 'bg-red-50', color: 'text-red-600' },
];

export default function UsersSummaryBar() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats?.map((s) => {
        const Icon = s?.icon;
        return (
          <div key={s?.id} className="metric-card flex items-center gap-3">
            <div className={`p-2 rounded-lg ${s?.bg}`}>
              <Icon size={16} className={s?.color} />
            </div>
            <div>
              <p className="font-tabular font-bold text-xl text-slate-900">{s?.value}</p>
              <p className="text-xs text-slate-500">{s?.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}