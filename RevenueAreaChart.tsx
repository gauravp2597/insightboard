'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  defs,
  linearGradient,
  stop,
} from 'recharts';

// Backend: replace with GET /api/metrics/revenue?range=30d
const data = [
  { date: 'Feb 26', revenue: 7800, target: 8500 },
  { date: 'Feb 27', revenue: 9200, target: 8500 },
  { date: 'Feb 28', revenue: 6100, target: 8500 },
  { date: 'Mar 1', revenue: 8900, target: 9000 },
  { date: 'Mar 2', revenue: 10200, target: 9000 },
  { date: 'Mar 3', revenue: 7600, target: 9000 },
  { date: 'Mar 4', revenue: 5400, target: 9000 },
  { date: 'Mar 5', revenue: 9800, target: 9200 },
  { date: 'Mar 6', revenue: 11200, target: 9200 },
  { date: 'Mar 7', revenue: 10800, target: 9200 },
  { date: 'Mar 8', revenue: 8300, target: 9200 },
  { date: 'Mar 9', revenue: 9100, target: 9200 },
  { date: 'Mar 10', revenue: 12400, target: 9500 },
  { date: 'Mar 11', revenue: 6200, target: 9500 },
  { date: 'Mar 12', revenue: 8700, target: 9500 },
  { date: 'Mar 13', revenue: 11500, target: 9500 },
  { date: 'Mar 14', revenue: 10300, target: 9500 },
  { date: 'Mar 15', revenue: 9600, target: 9500 },
  { date: 'Mar 16', revenue: 7900, target: 9500 },
  { date: 'Mar 17', revenue: 13100, target: 9800 },
  { date: 'Mar 18', revenue: 11800, target: 9800 },
  { date: 'Mar 19', revenue: 10100, target: 9800 },
  { date: 'Mar 20', revenue: 8400, target: 9800 },
  { date: 'Mar 21', revenue: 12700, target: 9800 },
  { date: 'Mar 22', revenue: 9500, target: 9800 },
  { date: 'Mar 23', revenue: 7200, target: 9800 },
  { date: 'Mar 24', revenue: 14200, target: 10000 },
  { date: 'Mar 25', revenue: 11600, target: 10000 },
  { date: 'Mar 26', revenue: 9300, target: 10000 },
  { date: 'Mar 27', revenue: 8900, target: 10000 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2.5 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={`tip-${p.name}`} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-slate-500 capitalize">{p.name}:</span>
          <span className="font-semibold text-slate-800 font-tabular">
            ${p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function RevenueAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
            <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: '#94a3b8' }}
          tickLine={false}
          axisLine={false}
          interval={4}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#94a3b8' }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="target"
          name="target"
          stroke="#94a3b8"
          strokeWidth={1.5}
          strokeDasharray="4 3"
          fill="url(#targetGradient)"
          dot={false}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          name="revenue"
          stroke="#2563EB"
          strokeWidth={2}
          fill="url(#revenueGradient)"
          dot={false}
          activeDot={{ r: 4, fill: '#2563EB' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}