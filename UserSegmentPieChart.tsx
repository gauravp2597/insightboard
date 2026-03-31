'use client';

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Backend: replace with GET /api/users/segments
const data = [
  { name: 'Enterprise', value: 1842, color: '#2563EB' },
  { name: 'SMB', value: 3291, color: '#7c3aed' },
  { name: 'Startup', value: 2187, color: '#0891b2' },
  { name: 'Agency', value: 934, color: '#059669' },
  { name: 'Freelance', value: 1456, color: '#d97706' },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { color: string } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const total = data.reduce((s, d) => s + d.value, 0);
  const pct = ((payload[0].value / total) * 100).toFixed(1);
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2.5 text-xs">
      <p className="font-semibold text-slate-700 mb-1">{payload[0].name}</p>
      <p className="text-slate-600">
        Users: <span className="font-semibold text-slate-800 font-tabular">{payload[0].value.toLocaleString()}</span>
      </p>
      <p className="text-slate-500">{pct}% of total</p>
    </div>
  );
}

export default function UserSegmentPieChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="45%"
          cy="50%"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`pie-seg-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          layout="vertical"
          align="right"
          verticalAlign="middle"
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span className="text-xs text-slate-600">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}