import React from 'react';
import Badge from '@/components/ui/Badge';

interface Order {
  id: string;
  company: string;
  plan: string;
  status: 'Completed' | 'Processing' | 'Pending' | 'Refunded';
  value: string;
  date: string;
}

// Backend: replace with GET /api/orders/top?limit=6
const orders: Order[] = [
  { id: 'ORD-9104', company: 'Axiom Systems', plan: 'Enterprise', status: 'Completed', value: '$14,200', date: 'Mar 27' },
  { id: 'ORD-9103', company: 'BlueSky Analytics', plan: 'SMB', status: 'Processing', value: '$3,800', date: 'Mar 27' },
  { id: 'ORD-9101', company: 'TechSpark Inc.', plan: 'Startup', status: 'Completed', value: '$3,750', date: 'Mar 27' },
  { id: 'ORD-9098', company: 'NovaBridge Agency', plan: 'Agency', status: 'Pending', value: '$6,400', date: 'Mar 26' },
  { id: 'ORD-9094', company: 'Meridian Health', plan: 'Enterprise', status: 'Completed', value: '$22,000', date: 'Mar 26' },
  { id: 'ORD-9088', company: 'Pixel & Co.', plan: 'Agency', status: 'Refunded', value: '$2,400', date: 'Mar 25' },
];

const statusVariant = (s: Order['status']) => {
  if (s === 'Completed') return 'success' as const;
  if (s === 'Processing') return 'info' as const;
  if (s === 'Pending') return 'warning' as const;
  return 'danger' as const;
};

export default function TopOrdersTable() {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="table-th">Order ID</th>
            <th className="table-th">Company</th>
            <th className="table-th">Plan</th>
            <th className="table-th">Status</th>
            <th className="table-th text-right">Value</th>
            <th className="table-th">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
              <td className="table-td font-mono text-xs text-slate-500">{o.id}</td>
              <td className="table-td font-medium text-slate-900">{o.company}</td>
              <td className="table-td">
                <span className="text-xs text-slate-600">{o.plan}</span>
              </td>
              <td className="table-td">
                <Badge variant={statusVariant(o.status)}>{o.status}</Badge>
              </td>
              <td className="table-td text-right font-tabular font-semibold text-slate-900">{o.value}</td>
              <td className="table-td text-slate-500">{o.date}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-50">
            <td colSpan={4} className="table-td text-xs text-slate-500 font-medium">
              6 of 247 orders today
            </td>
            <td className="table-td text-right font-tabular font-semibold text-slate-900 text-xs">
              $52,550
            </td>
            <td className="table-td" />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}