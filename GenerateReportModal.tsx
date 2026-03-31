'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Modal from '@/components/ui/Modal';
import { Loader2 } from 'lucide-react';

interface ReportFormData {
  name: string;
  type: string;
  dateStart: string;
  dateEnd: string;
  segments: string[];
  metrics: string[];
  format: string;
  schedule: string;
  notes: string;
  recipients: string;
}

interface GenerateReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const METRICS = ['Revenue', 'DAU', 'Orders', 'Conversion Rate', 'AOV', 'Churn Rate', 'Sessions', 'Retention'];
const SEGMENTS = ['Enterprise', 'SMB', 'Startup', 'Agency', 'Freelance', 'Non-profit'];

export default function GenerateReportModal({ isOpen, onClose }: GenerateReportModalProps) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ReportFormData>({
    defaultValues: {
      format: 'pdf',
      schedule: 'once',
      segments: [],
      metrics: [],
    },
  });

  const selectedMetrics = watch('metrics') || [];
  const selectedSegments = watch('segments') || [];

  const toggleArray = (field: 'metrics' | 'segments', value: string) => {
    const current = field === 'metrics' ? selectedMetrics : selectedSegments;
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, updated);
  };

  const onSubmit = (data: ReportFormData) => {
    setLoading(true);
    // Backend: POST /api/reports/generate
    setTimeout(() => {
      setLoading(false);
      toast.success(`Report "${data.name}" queued for generation`);
      reset();
      setStep(1);
      onClose();
    }, 1600);
  };

  const handleClose = () => {
    reset();
    setStep(1);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Generate New Report" size="lg">
      {/* Step progress */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={`step-frag-${s}`}>
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                  step >= s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}
              >
                {s}
              </div>
              <span className={`text-xs font-medium ${step >= s ? 'text-slate-900' : 'text-slate-400'}`}>
                {s === 1 ? 'Report Details' : s === 2 ? 'Metrics & Segments' : 'Delivery'}
              </span>
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 rounded-full ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="label-text">Report Name <span className="text-red-500">*</span></label>
              <p className="text-xs text-slate-500 mb-1">Give this report a clear, descriptive name</p>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Q2 2026 Revenue Summary"
                {...register('name', { required: 'Report name is required', minLength: { value: 5, message: 'Name must be at least 5 characters' } })}
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="label-text">Report Type <span className="text-red-500">*</span></label>
              <select
                className="input-field"
                {...register('type', { required: 'Select a report type' })}
              >
                <option value="">Select type...</option>
                <option value="Revenue">Revenue</option>
                <option value="Conversion">Conversion</option>
                <option value="Retention">Retention</option>
                <option value="User Growth">User Growth</option>
                <option value="Operations">Operations</option>
              </select>
              {errors.type && <p className="text-xs text-red-500 mt-1">{errors.type.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-text">Start Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  className="input-field"
                  {...register('dateStart', { required: 'Start date is required' })}
                />
                {errors.dateStart && <p className="text-xs text-red-500 mt-1">{errors.dateStart.message}</p>}
              </div>
              <div>
                <label className="label-text">End Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  className="input-field"
                  {...register('dateEnd', { required: 'End date is required' })}
                />
                {errors.dateEnd && <p className="text-xs text-red-500 mt-1">{errors.dateEnd.message}</p>}
              </div>
            </div>
            <div>
              <label className="label-text">Notes</label>
              <textarea
                rows={3}
                className="input-field resize-none"
                placeholder="Additional context or instructions for this report..."
                {...register('notes')}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <label className="label-text">Metrics to Include</label>
              <p className="text-xs text-slate-500 mb-2">Select all metrics this report should cover</p>
              <div className="flex flex-wrap gap-2">
                {METRICS.map((m) => (
                  <button
                    key={`metric-chip-${m}`}
                    type="button"
                    onClick={() => toggleArray('metrics', m)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-150 ${
                      selectedMetrics.includes(m)
                        ? 'bg-blue-600 text-white border-blue-600' :'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label-text">User Segments</label>
              <p className="text-xs text-slate-500 mb-2">Filter report data by user segment</p>
              <div className="flex flex-wrap gap-2">
                {SEGMENTS.map((s) => (
                  <button
                    key={`seg-chip-${s}`}
                    type="button"
                    onClick={() => toggleArray('segments', s)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-150 ${
                      selectedSegments.includes(s)
                        ? 'bg-purple-600 text-white border-purple-600' :'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="label-text">Output Format</label>
              <div className="grid grid-cols-3 gap-3 mt-1">
                {['pdf', 'csv', 'xlsx'].map((fmt) => (
                  <label
                    key={`fmt-${fmt}`}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      watch('format') === fmt
                        ? 'border-blue-600 bg-blue-50' :'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={fmt}
                      className="sr-only"
                      {...register('format')}
                    />
                    <span className="text-sm font-semibold text-slate-800 uppercase">{fmt}</span>
                    <span className="text-xs text-slate-500">
                      {fmt === 'pdf' ? 'Formatted report' : fmt === 'csv' ? 'Raw data export' : 'Spreadsheet'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="label-text">Schedule</label>
              <select className="input-field" {...register('schedule')}>
                <option value="once">Generate once</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly (Monday)</option>
                <option value="monthly">Monthly (1st)</option>
              </select>
            </div>
            <div>
              <label className="label-text">Email Recipients</label>
              <p className="text-xs text-slate-500 mb-1">Comma-separated email addresses</p>
              <input
                type="text"
                className="input-field"
                placeholder="marcus@insightboard.io, priya@insightboard.io"
                {...register('recipients')}
              />
            </div>
          </div>
        )}

        {/* Footer navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={handleClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="btn-secondary"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="btn-primary"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="btn-primary min-w-[140px] justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Report'
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </Modal>
  );
}