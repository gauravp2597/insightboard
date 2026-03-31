import React from 'react';
import {
  UserPlus,
  ShoppingCart,
  AlertTriangle,
  FileText,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface Activity {
  id: string;
  type: 'new_user' | 'order' | 'alert' | 'report' | 'metric' | 'refund';
  message: string;
  detail: string;
  time: string;
  iconBg: string;
  iconColor: string;
  icon: React.ElementType;
}

// Backend: replace with GET /api/activity/recent?limit=8
const activities: Activity[] = [
  {
    id: 'act-001',
    type: 'alert',
    message: 'Churn threshold exceeded',
    detail: '7-day churn hit 3.8% — above 3.0% limit',
    time: '2 min ago',
    icon: AlertTriangle,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
  },
  {
    id: 'act-002',
    type: 'order',
    message: 'Enterprise order placed',
    detail: 'Axiom Systems — $14,200 annual contract',
    time: '8 min ago',
    icon: ShoppingCart,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    id: 'act-003',
    type: 'new_user',
    message: 'New user signed up',
    detail: 'priya.sharma@novalabs.in — Enterprise plan',
    time: '22 min ago',
    icon: UserPlus,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'act-004',
    type: 'report',
    message: 'Q1 2026 report generated',
    detail: 'Revenue + Conversion — 90 pages',
    time: '1h ago',
    icon: FileText,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    id: 'act-005',
    type: 'metric',
    message: 'Conversion rate milestone',
    detail: 'DAU crossed 3,800 for the first time this month',
    time: '2h ago',
    icon: TrendingUp,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
  },
  {
    id: 'act-006',
    type: 'refund',
    message: 'Refund processed',
    detail: 'Order #ORD-8821 — $2,400 credited',
    time: '3h ago',
    icon: RefreshCw,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    id: 'act-007',
    type: 'order',
    message: 'Bulk order — Startup tier',
    detail: 'TechSpark Inc. — 25 seats, $3,750',
    time: '4h ago',
    icon: ShoppingCart,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    id: 'act-008',
    type: 'new_user',
    message: '3 users pending approval',
    detail: 'Agency plan — awaiting role assignment',
    time: '5h ago',
    icon: UserPlus,
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-500',
  },
];

export default function ActivityFeed() {
  return (
    <ul className="divide-y divide-slate-100">
      {activities.map((a) => {
        const Icon = a.icon;
        return (
          <li key={a.id} className="flex items-start gap-3 py-3 px-5 hover:bg-slate-50 transition-colors">
            <div className={`mt-0.5 p-1.5 rounded-lg flex-shrink-0 ${a.iconBg}`}>
              <Icon size={14} className={a.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 leading-tight">{a.message}</p>
              <p className="text-xs text-slate-500 truncate mt-0.5">{a.detail}</p>
            </div>
            <span className="text-xs text-slate-400 flex-shrink-0 mt-0.5">{a.time}</span>
          </li>
        );
      })}
    </ul>
  );
}