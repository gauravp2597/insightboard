'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Topbar from '@/components/Topbar';
import { Toaster } from 'sonner';
import SettingsNav from '@/components/SettingsNav';
import ProfileSettings from '@/components/ProfileSettings';
import NotificationSettings from '@/components/NotificationSettings';
import IntegrationsSettings from '@/components/IntegrationsSettings';
import BillingSettings from '@/components/BillingSettings';
import SecuritySettings from '@/components/SecuritySettings';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('cat-profile');

  const renderSection = () => {
    switch (activeSection) {
      case 'cat-profile': return <ProfileSettings />;
      case 'cat-notifications': return <NotificationSettings />;
      case 'cat-integrations': return <IntegrationsSettings />;
      case 'cat-billing': return <BillingSettings />;
      case 'cat-security': return <SecuritySettings />;
      default: return <ProfileSettings />;
    }
  };

  return (
    <AppLayout>
      <Toaster richColors position="bottom-right" />
      <Topbar title="Settings" subtitle="Manage your account, notifications, and integrations" />
      <div className="px-6 py-6 max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          <SettingsNav active={activeSection} onChange={setActiveSection} />
          <div className="flex-1 min-w-0">
            {renderSection()}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
