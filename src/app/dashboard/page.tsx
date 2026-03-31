'use client';

import React from 'react';
import AppLayout from '@/components/AppLayout';
import Topbar from '@/components/Topbar';
import DashboardFilters from '@/components/DashboardFilters';
import MetricsBentoGrid from '@/components/MetricsBentoGrid';
import AlertBanner from '@/components/AlertBanner';
import RevenueAreaChart from '@/components/RevenueAreaChart';
import OrdersByCategoryChart from '@/components/OrdersByCategoryChart';
import UserSegmentPieChart from '@/components/UserSegmentPieChart';
import TopOrdersTable from '@/components/TopOrdersTable';
import ActivityFeed from '@/components/ActivityFeed';
import { Toaster } from 'sonner';

export default function DashboardPage() {
  return (
    <AppLayout>
      <Toaster richColors position="bottom-right" />
      <Topbar title="Dashboard" subtitle="Real-time overview of your business metrics" />
      <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-5">
        <DashboardFilters />
        <AlertBanner />
        <MetricsBentoGrid />

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 card-section p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Revenue vs Target</h2>
                <p className="text-xs text-slate-500 mt-0.5">Daily revenue compared to monthly target</p>
              </div>
            </div>
            <RevenueAreaChart />
          </div>
          <div className="card-section p-5">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-slate-900">User Segments</h2>
              <p className="text-xs text-slate-500 mt-0.5">Distribution by plan type</p>
            </div>
            <UserSegmentPieChart />
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 card-section p-5">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Orders by Category</h2>
              <p className="text-xs text-slate-500 mt-0.5">Order volume breakdown by customer segment</p>
            </div>
            <OrdersByCategoryChart />
          </div>
          <div className="card-section overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900">Recent Activity</h2>
            </div>
            <ActivityFeed />
          </div>
        </div>

        {/* Top orders */}
        <div className="card-section overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900">Top Orders Today</h2>
          </div>
          <TopOrdersTable />
        </div>
      </div>
    </AppLayout>
  );
}
