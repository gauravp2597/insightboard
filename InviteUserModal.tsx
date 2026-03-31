'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Modal from '@/components/ui/Modal';
import { Loader2 } from 'lucide-react';

interface InviteFormData {
  name: string;
  email: string;
  role: string;
  message: string;
}

interface InviteUserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InviteUserModal({ isOpen, onClose }: InviteUserModalProps) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteFormData>();

  const onSubmit = (data: InviteFormData) => {
    setLoading(true);
    // Backend: POST /api/users/invite
    setTimeout(() => {
      setLoading(false);
      toast.success(`Invitation sent to ${data.email}`);
      reset();
      onClose();
    }, 1400);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Invite New User" size="md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="label-text">Full Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Sofia Mendes"
            {...register('name', { required: 'Full name is required' })}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="label-text">Work Email <span className="text-red-500">*</span></label>
          <p className="text-xs text-slate-500 mb-1">An invite link will be sent to this address</p>
          <input
            type="email"
            className="input-field"
            placeholder="sofia@company.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="label-text">Role <span className="text-red-500">*</span></label>
          <p className="text-xs text-slate-500 mb-1">Determines what this user can view and edit</p>
          <select
            className="input-field"
            {...register('role', { required: 'Select a role' })}
          >
            <option value="">Select role...</option>
            <option value="Admin">Admin — full access</option>
            <option value="Manager">Manager — manage orders and reports</option>
            <option value="Analyst">Analyst — view and generate reports</option>
            <option value="Viewer">Viewer — read-only access</option>
          </select>
          {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role.message}</p>}
        </div>

        <div>
          <label className="label-text">Personal Message</label>
          <p className="text-xs text-slate-500 mb-1">Optional note included in the invitation email</p>
          <textarea
            rows={3}
            className="input-field resize-none"
            placeholder="Hi Sofia, I'm adding you to InsightBoard so you can access our analytics dashboard..."
            {...register('message')}
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-200">
          <button type="button" onClick={handleClose} className="btn-secondary">
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary min-w-[120px] justify-center"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Sending...
              </>
            ) : (
              'Send Invite'
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}