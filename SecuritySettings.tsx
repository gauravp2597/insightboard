'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Modal from '@/components/ui/Modal';
import Toggle from '@/components/ui/Toggle';
import { Loader2, Eye, EyeOff, AlertTriangle, Shield } from 'lucide-react';

interface PasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function SecuritySettings() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);
  const [sessionAlerts, setSessionAlerts] = useState(true);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteInput, setDeleteInput] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<PasswordFormData>();

  const onPasswordSubmit = (data: PasswordFormData) => {
    setSavingPwd(true);
    // Backend: PUT /api/users/me/password
    setTimeout(() => {
      setSavingPwd(false);
      toast.success('Password updated successfully');
      reset();
      void data;
    }, 1300);
  };

  const handleDeleteAccount = () => {
    if (deleteInput !== 'DELETE') {
      toast.error('Type DELETE to confirm account deletion');
      return;
    }
    // Backend: DELETE /api/users/me
    toast.error('Account deletion requested — you will receive a confirmation email');
    setDeleteConfirmOpen(false);
    setDeleteInput('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Security</h2>
        <p className="text-sm text-slate-500 mt-0.5">Manage your password, two-factor authentication, and account security</p>
      </div>

      {/* Session info */}
      <div className="card-section p-5">
        <div className="flex items-center gap-2 mb-3">
          <Shield size={15} className="text-emerald-600" />
          <h3 className="text-sm font-semibold text-slate-900">Current Session</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-slate-500 mb-1">Signed in from</p>
            <p className="font-medium text-slate-800">Chrome on macOS</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-slate-500 mb-1">IP Address</p>
            <p className="font-medium text-slate-800 font-mono">203.0.113.42</p>
          </div>
          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-slate-500 mb-1">Session started</p>
            <p className="font-medium text-slate-800">Mar 27, 2026 at 7:00 AM</p>
          </div>
        </div>
      </div>

      {/* Change password */}
      <form onSubmit={handleSubmit(onPasswordSubmit)} className="card-section p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">Change Password</h3>

        <div>
          <label className="label-text">Current Password <span className="text-red-500">*</span></label>
          <div className="relative">
            <input
              type={showCurrent ? 'text' : 'password'}
              className="input-field pr-10"
              placeholder="Enter current password"
              {...register('currentPassword', { required: 'Current password is required' })}
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.currentPassword && <p className="text-xs text-red-500 mt-1">{errors.currentPassword.message}</p>}
        </div>

        <div>
          <label className="label-text">New Password <span className="text-red-500">*</span></label>
          <p className="text-xs text-slate-500 mb-1">Minimum 12 characters with uppercase, number, and symbol</p>
          <div className="relative">
            <input
              type={showNew ? 'text' : 'password'}
              className="input-field pr-10"
              placeholder="Enter new password"
              {...register('newPassword', {
                required: 'New password is required',
                minLength: { value: 12, message: 'Password must be at least 12 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.newPassword && <p className="text-xs text-red-500 mt-1">{errors.newPassword.message}</p>}
        </div>

        <div>
          <label className="label-text">Confirm New Password <span className="text-red-500">*</span></label>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              className="input-field pr-10"
              placeholder="Confirm new password"
              {...register('confirmPassword', {
                required: 'Please confirm your new password',
                validate: (val) => val === watch('newPassword') || 'Passwords do not match',
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-200">
          <button
            type="submit"
            disabled={savingPwd}
            className="btn-primary min-w-[140px] justify-center"
          >
            {savingPwd ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </>
            ) : (
              'Update Password'
            )}
          </button>
        </div>
      </form>

      {/* 2FA & Security toggles */}
      <div className="card-section p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">Security Options</h3>
        <Toggle
          checked={twoFAEnabled}
          onChange={(val) => {
            setTwoFAEnabled(val);
            toast.success(val ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled');
          }}
          label="Two-factor authentication (2FA)"
          description="Require a verification code from your authenticator app on each login"
        />
        <Toggle
          checked={sessionAlerts}
          onChange={(val) => {
            setSessionAlerts(val);
            toast.success(val ? 'New session alerts enabled' : 'New session alerts disabled');
          }}
          label="New session alerts"
          description="Email me when a new device or browser signs into my account"
        />
      </div>

      {/* Danger zone */}
      <div className="card-section p-5 border-red-200">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={15} className="text-red-500" />
          <h3 className="text-sm font-semibold text-red-700">Danger Zone</h3>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          Deleting your account is permanent and cannot be undone. All your reports, settings, and data will be removed.
        </p>
        <button
          onClick={() => setDeleteConfirmOpen(true)}
          className="btn-danger"
        >
          Delete My Account
        </button>
      </div>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => { setDeleteConfirmOpen(false); setDeleteInput(''); }}
        title="Delete Account — This Cannot Be Undone"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
            <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-700">
              This will permanently delete your InsightBoard account, all reports, API keys, and team data. This action is irreversible.
            </p>
          </div>
          <div>
            <label className="label-text">Type DELETE to confirm</label>
            <input
              type="text"
              className="input-field"
              placeholder="DELETE"
              value={deleteInput}
              onChange={(e) => setDeleteInput(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => { setDeleteConfirmOpen(false); setDeleteInput(''); }}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteAccount}
              disabled={deleteInput !== 'DELETE'}
              className="btn-danger flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Delete Account
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}