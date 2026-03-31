'use client';

import React from 'react';
import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Package,
  AlertTriangle,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface Metric {
  id: string;
  label: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'warning';
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  cardBg: string;
  hero?: boolean;
  subLabel?: string;
}

const metrics: Metric[] = [
  {
    id: 'metric-revenue',
    label: 'Total Revenue',
    value: '$284,719',
    change: '+12.4% vs last month',
    changeType: 'positive',
    icon: DollarSign,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    cardBg: 'bg-white',
    hero: true,
    subLabel: 'Mar 1 – Mar 27, 2026',
  },
  {
    id: 'metric-dau',
    label: 'Active Users (DAU)',
    value: '3,841',
    change: '+5.2% vs yesterday',
    changeType: 'positive',
    icon: Users,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    cardBg: 'bg-white',
  },
  {
    id: 'metric-orders',
    label: 'Orders Today',
    value: '247',
    change: '+18 since 9 AM',
    changeType: 'positive',
    icon: ShoppingCart,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    cardBg: 'bg-white',
  },
  {
    id: 'metric-conversion',
    label: 'Conversion Rate',
    value: '4.37%',
    change: '+0.3pp this week',
    changeType: 'positive',
    icon: TrendingUp,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    cardBg: 'bg-white',
  },
  {
    id: 'metric-aov',
    label: 'Avg. Order Value',
    value: '$1,153',
    change: '-$42 vs last week',
    changeType: 'negative',
    icon: Package,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    cardBg: 'bg-white',
  },
  {
    id: 'metric-churn',
    label: '7-Day Churn Rate',
    value: '3.8%',
    change: '+1.1pp — above threshold',
    changeType: 'warning',
    icon: AlertTriangle,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    cardBg: 'bg-red-50',
  },
];

export default function MetricsBentoGrid() {
  return (
    // Grid plan: 6 cards → grid-cols-3 → row 1: hero spans 2 cols + 1 card, row 2: 3 cards
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.id}
            className={`metric-card ${m.cardBg} ${m.hero ? 'sm:col-span-2 lg:col-span-2' : ''} ${
              m.changeType === 'warning' ? 'border-red-200' : ''
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-0.5">
                  {m.label}
                </p>
                {m.subLabel && (
                  <p className="text-xs text-slate-400">{m.subLabel}</p>
                )}
              </div>
              <div className={`p-2 rounded-lg ${m.iconBg}`}>
                <Icon size={18} className={m.iconColor} />
              </div>
            </div>
            <p className={`font-tabular font-bold text-slate-900 mb-2 ${m.hero ? 'text-4xl' : 'text-2xl'}`}>
              {m.value}
            </p>
            <div className="flex items-center gap-1.5">
              {m.changeType === 'positive' && (
                <TrendingUp size={13} className="text-emerald-500" />
              )}
              {m.changeType === 'negative' && (
                <TrendingDown size={13} className="text-amber-500" />
              )}
              {m.changeType === 'warning' && (
                <AlertTriangle size={13} className="text-red-500" />
              )}
              <span
                className={`text-xs font-medium ${
                  m.changeType === 'positive' ?'text-emerald-600'
                    : m.changeType === 'negative' ?'text-amber-600' :'text-red-600'
                }`}
              >
                {m.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}