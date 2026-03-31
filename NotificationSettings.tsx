'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import Toggle from '@/components/ui/Toggle';
import { Loader2 } from 'lucide-react';

interface NotifPrefs {
  emailChurnAlert: boolean;
  emailWeeklyReport: boolean;
  emailNewUser: boolean;
  emailOrderMilestone: boolean;
  emailSystemUpdates: boolean;
  inAppChurnAlert: boolean;
  inAppNewOrder: boolean;
  inAppUserActivity: boolean;
  slackChurnAlert: boolean;
  slackDailyDigest: boolean;
}

export default function NotificationSettings() {
  const [saving, setSaving] = useState(false);
  const [prefs, setPrefs] = useState<NotifPrefs>({
    emailChurnAlert: true,
    emailWeeklyReport: true,
    emailNewUser: false,
    emailOrderMilestone: true,
    emailSystemUpdates: false,
    inAppChurnAlert: true,
    inAppNewOrder: true,
    inAppUserActivity: false,
    slackChurnAlert: true,
    slackDailyDigest: false,
  });

  const set = (key: keyof NotifPrefs) => (val: boolean) =>
    setPrefs((p) => ({ ...p, [key]: val }));

  const handleSave = () => {
    setSaving(true);
    // Backend: PUT /api/users/me/notification-preferences
    setTimeout(() => {
      setSaving(false);
      toast.success('Notification preferences saved');
    }, 900);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-slate-900">Notifications</h2>
        <p className="text-sm text-slate-500 mt-0.5">Control when and how InsightBoard alerts you</p>
      </div>

      {/* Email */}
      <div className="card-section p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-1">Email Notifications</h3>
        <Toggle
          checked={prefs.emailChurnAlert}
          onChange={set('emailChurnAlert')}
          label="Churn threshold alert"
          description="Email me when 7-day churn exceeds my configured threshold"
        />
        <Toggle
          checked={prefs.emailWeeklyReport}
          onChange={set('emailWeeklyReport')}
          label="Weekly performance digest"
          description="Summary of revenue, orders, and user growth every Monday at 8 AM"
        />
        <Toggle
          checked={prefs.emailNewUser}
          onChange={set('emailNewUser')}
          label="New user sign-ups"
          description="Email me each time a new user registers on any plan"
        />
        <Toggle
          checked={prefs.emailOrderMilestone}
          onChange={set('emailOrderMilestone')}
          label="Order milestones"
          description="Alert when daily orders cross 100, 500, or 1,000"
        />
        <Toggle
          checked={prefs.emailSystemUpdates}
          onChange={set('emailSystemUpdates')}
          label="System & product updates"
          description="InsightBoard feature announcements and maintenance notices"
        />
      </div>

      {/* In-app */}
      <div className="card-section p-5 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-1">In-App Notifications</h3>
        <Toggle
          checked={prefs.inAppChurnAlert}
          onChange={set('inAppChurnAlert')}
          label="Churn alert banner"
          description="Show a banner in the dashboard when churn exceeds threshold"
        />
        <Toggle
          checked={prefs.inAppNewOrder}
          onChange={set('inAppNewOrder')}
          label="New high-value order"
          description="In-app toast when a single order exceeds $10,000"
        />
        <Toggle
          checked={prefs.inAppUserActivity}
          onChange={set('inAppUserActivity')}
          label="User activity feed"
          description="Show real-time activity events in the dashboard feed"
        />
      </div>

      {/* Slack */}
      <div className="card-section p-5 space-y-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-semibold text-slate-900">Slack Notifications</h3>
          <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">Connected</span>
        </div>
        <Toggle
          checked={prefs.slackChurnAlert}
          onChange={set('slackChurnAlert')}
          label="Churn alert to #ops-alerts"
          description="Post to Slack when churn threshold is exceeded"
        />
        <Toggle
          checked={prefs.slackDailyDigest}
          onChange={set('slackDailyDigest')}
          label="Daily digest to #analytics"
          description="Post a daily revenue + orders summary every morning at 9 AM"
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary min-w-[140px] justify-center"
        >
          {saving ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Saving...
            </>
          ) : (
            'Save Preferences'
          )}
        </button>
      </div>
    </div>
  );
}