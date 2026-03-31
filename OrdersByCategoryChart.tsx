'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// Backend: replace with GET /api/orders/by-category?range=30d
const data = [
  { category: 'Enterprise', orders: 142, revenue: 89400 },
  { category: 'SMB', orders: 318, revenue: 54200 },
  { category: 'Startup', orders: 256, revenue: 31800 },
  { category: 'Agency', orders: 89, revenue: 42600 },
  { category: 'Freelance', orders: 204, revenue: 18900 },
  { category: 'Non-profit', orders: 47, revenue: 8200 },
];

const COLORS = ['#2563EB', '#7c3aed', '#0891b2', '#059669', '#d97706', '#9333ea'];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2.5 text-xs">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      <p className="text-slate-600">
        Orders: <span className="font-semibold text-slate-800 font-tabular">{payload[0]?.value}</span>
      </p>
    </div>
  );
}

export default function OrdersByCategoryChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis
          dataKey="category"
          tick={{ fontSize: 11, fill: '#94a3b8' }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#94a3b8' }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
          {data.map((_, index) => (
            <Cell key={`cell-cat-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}