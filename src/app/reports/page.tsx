'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Topbar from '@/components/Topbar';
import { Toaster } from 'sonner';
import ReportsFilters from '@/components/ReportsFilters';
import ReportsSummaryMetrics from '@/components/ReportsSummaryMetrics';
import ReportsTable from '@/components/ReportsTable';
import ScheduledReportsAccordion from '@/components/ScheduledReportsAccordion';
import GenerateReportModal from '@/components/GenerateReportModal';

export default function ReportsPage() {
  const [generateOpen, setGenerateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  return (
    <AppLayout>
      <Toaster richColors position="bottom-right" />
      <Topbar title="Reports" subtitle="Generate, schedule, and manage your analytics reports" />
      <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-5">
        <ReportsSummaryMetrics />
        <ReportsFilters
          onSearch={setSearchQuery}
          onStatusFilter={setStatusFilter}
          onTypeFilter={setTypeFilter}
          onGenerate={() => setGenerateOpen(true)}
        />
        <ScheduledReportsAccordion />
        <ReportsTable
          searchQuery={searchQuery}
          statusFilter={statusFilter}
          typeFilter={typeFilter}
        />
        <GenerateReportModal
          isOpen={generateOpen}
          onClose={() => setGenerateOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
