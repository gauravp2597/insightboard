'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Loader2, Camera } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  department: string;
  timezone: string;
  bio: string;
}

export default function ProfileSettings() {
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    defaultValues: {
      firstName: 'Marcus',
      lastName: 'Reid',
      email: 'marcus@insightboard.io',
      title: 'Head of Operations',
      department: 'Operations',
      timezone: 'America/New_York',
      bio: 'Operations lead at InsightBoard. Focused on revenue growth and team performance.',
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    setSaving(true);
    // Backend: PUT /api/users/me/profile
    setTimeout(() => {
      setSaving(false);
      setIsDirty(false);
      toast.success('Profile updated successfully');
      void data;
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Profile</h2>
        <p className="text-sm text-slate-500 mt-0.5">Update your personal information and preferences</p>
      </div>

      {isDirty && (
        <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg">
          <span className="text-xs font-medium text-amber-800">You have unsaved changes</span>
        </div>
      )}

      {/* Avatar */}
      <div className="card-section p-5">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Profile Photo</h3>
        <div className="flex items-center gap-4">
          <div className="relative">
            <AppImage
              src="https://i.pravatar.cc/80?img=11"
              alt="Marcus Reid profile photo, professional headshot"
              width={72}
              height={72}
              className="rounded-full"
            />
            <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors shadow-sm">
              <Camera size={12} />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">Marcus Reid</p>
            <p className="text-xs text-slate-500 mt-0.5">JPG, PNG or GIF — max 2MB</p>
            <div className="flex items-center gap-2 mt-2">
              <button className="btn-secondary text-xs py-1.5">Upload Photo</button>
              <button className="text-xs text-red-500 hover:text-red-600 font-medium">Remove</button>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setIsDirty(true)}
        className="card-section p-5 space-y-5"
      >
        <h3 className="text-sm font-semibold text-slate-900">Personal Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">First Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              className="input-field"
              {...register('firstName', { required: 'First name is required' })}
            />
            {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="label-text">Last Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              className="input-field"
              {...register('lastName', { required: 'Last name is required' })}
            />
            {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label className="label-text">Work Email <span className="text-red-500">*</span></label>
          <p className="text-xs text-slate-500 mb-1">Used for login and notifications</p>
          <input
            type="email"
            className="input-field"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Job Title</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Head of Operations"
              {...register('title')}
            />
          </div>
          <div>
            <label className="label-text">Department</label>
            <select className="input-field" {...register('department')}>
              <option value="Operations">Operations</option>
              <option value="Finance">Finance</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Customer Success">Customer Success</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label-text">Timezone</label>
          <p className="text-xs text-slate-500 mb-1">Used for scheduling reports and alerts</p>
          <select className="input-field" {...register('timezone')}>
            <option value="America/New_York">Eastern Time (ET) — UTC-5</option>
            <option value="America/Chicago">Central Time (CT) — UTC-6</option>
            <option value="America/Los_Angeles">Pacific Time (PT) — UTC-8</option>
            <option value="Europe/London">London (GMT) — UTC+0</option>
            <option value="Europe/Berlin">Berlin (CET) — UTC+1</option>
            <option value="Asia/Kolkata">India Standard Time — UTC+5:30</option>
            <option value="Asia/Tokyo">Japan Standard Time — UTC+9</option>
          </select>
        </div>

        <div>
          <label className="label-text">Bio</label>
          <p className="text-xs text-slate-500 mb-1">Brief description visible to your team</p>
          <textarea
            rows={3}
            className="input-field resize-none"
            {...register('bio')}
          />
        </div>

        {/* Sticky save bar */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <p className="text-xs text-slate-500">
            <span className="text-red-500">*</span> Required fields
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDirty(false)}
              className="btn-secondary"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary min-w-[120px] justify-center"
            >
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}