'use client';

import React from 'react';
import { toast } from 'sonner';
import { CreditCard, Zap, Building2, ArrowUpRight } from 'lucide-react';

const usageMetrics = [
  { id: 'usage-users', label: 'Team Members', used: 12, limit: 20, unit: 'users' },
  { id: 'usage-reports', label: 'Reports Generated', used: 41, limit: 100, unit: 'reports/mo' },
  { id: 'usage-api', label: 'API Calls', used: 8420, limit: 50000, unit: 'calls/mo' },
  { id: 'usage-storage', label: 'Report Storage', used: 2.8, limit: 10, unit: 'GB' },
];

export default function BillingSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Billing & Plan</h2>
        <p className="text-sm text-slate-500 mt-0.5">Manage your subscription, usage, and payment method</p>
      </div>
      {/* Current plan */}
      <div className="card-section p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Building2 size={16} className="text-blue-600" />
              <h3 className="text-sm font-semibold text-slate-900">Business Plan</h3>
              <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">Current</span>
            </div>
            <p className="text-xs text-slate-500">Billed annually — renews Apr 1, 2027</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900 font-tabular">$299</p>
            <p className="text-xs text-slate-500">per month</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="btn-primary"
            onClick={() => toast?.success('Redirecting to plan upgrade...')}
          >
            <Zap size={14} />
            Upgrade to Enterprise
          </button>
          <button className="btn-secondary">
            View Plan Details
          </button>
        </div>
      </div>
      {/* Usage meters */}
      <div className="card-section p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Usage This Month</h3>
        <div className="space-y-4">
          {usageMetrics?.map((m) => {
            const pct = Math.round((m?.used / m?.limit) * 100);
            const isHigh = pct >= 80;
            const isCritical = pct >= 95;
            return (
              <div key={m?.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-slate-700">{m?.label}</span>
                  <span className={`text-xs font-semibold font-tabular ${isCritical ? 'text-red-600' : isHigh ? 'text-amber-600' : 'text-slate-600'}`}>
                    {m?.used?.toLocaleString()} / {m?.limit?.toLocaleString()} {m?.unit}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isCritical ? 'bg-red-500' : isHigh ? 'bg-amber-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-1">{pct}% used</p>
              </div>
            );
          })}
        </div>
      </div>
      {/* Payment method */}
      <div className="card-section p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-900">Payment Method</h3>
          <button
            className="text-xs text-blue-600 font-medium hover:text-blue-700"
            onClick={() => toast?.success('Payment update form opened')}
          >
            Update
          </button>
        </div>
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <CreditCard size={20} className="text-slate-500" />
          <div>
            <p className="text-sm font-medium text-slate-900">Visa ending in 4821</p>
            <p className="text-xs text-slate-500">Expires 09/2028</p>
          </div>
        </div>
      </div>
      {/* Invoice history */}
      <div className="card-section overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Recent Invoices</h3>
          <button className="text-xs text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
            View All <ArrowUpRight size={12} />
          </button>
        </div>
        <ul className="divide-y divide-slate-100">
          {[
            { id: 'inv-mar26', period: 'March 2026', amount: '$299.00', status: 'Paid', date: 'Mar 1, 2026' },
            { id: 'inv-feb26', period: 'February 2026', amount: '$299.00', status: 'Paid', date: 'Feb 1, 2026' },
            { id: 'inv-jan26', period: 'January 2026', amount: '$299.00', status: 'Paid', date: 'Jan 1, 2026' },
          ]?.map((inv) => (
            <li key={inv?.id} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-50 transition-colors">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{inv?.period}</p>
                <p className="text-xs text-slate-500">{inv?.date}</p>
              </div>
              <span className="font-tabular font-semibold text-slate-900 text-sm">{inv?.amount}</span>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {inv?.status}
              </span>
              <button
                className="text-xs text-blue-600 font-medium hover:text-blue-700"
                onClick={() => toast?.success(`Invoice ${inv?.period} downloading...`)}
              >
                PDF
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}