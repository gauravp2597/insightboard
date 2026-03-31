'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import Topbar from '@/components/Topbar';
import { Toaster } from 'sonner';
import UsersFilters from './UsersFilters';
import UsersTableClient from './UsersTableClient';
import InviteUserModal from './InviteUserModal';
import UsersSummaryBar from './UsersSummaryBar';

export default function UsersPage() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  return (
    <AppLayout>
      <Toaster richColors position="bottom-right" />
      <Topbar title="Users" subtitle="Manage team members, roles, and access levels" />
      <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-5">
        <UsersSummaryBar />
        <UsersFilters
          onSearch={setSearchQuery}
          onRoleFilter={setRoleFilter}
          onStatusFilter={setStatusFilter}
          onInvite={() => setInviteOpen(true)}
        />
        <UsersTableClient
          searchQuery={searchQuery}
          roleFilter={roleFilter}
          statusFilter={statusFilter}
        />
        <InviteUserModal
          isOpen={inviteOpen}
          onClose={() => setInviteOpen(false)}
        />
      </div>
    </AppLayout>
  );
}