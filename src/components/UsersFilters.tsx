'use client';

import React from 'react';
import { Search, UserPlus } from 'lucide-react';

interface UsersFiltersProps {
  onSearch: (q: string) => void;
  onRoleFilter: (r: string) => void;
  onStatusFilter: (s: string) => void;
  onInvite: () => void;
}

export default function UsersFilters({ onSearch, onRoleFilter, onStatusFilter, onInvite }: UsersFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      <div className="relative flex-1 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-slate-400"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2 ml-auto flex-wrap">
        <select
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
          onChange={(e) => onRoleFilter(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="Analyst">Analyst</option>
          <option value="Viewer">Viewer</option>
        </select>
        <select
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
          onChange={(e) => onStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Invited">Invited</option>
          <option value="Suspended">Suspended</option>
          <option value="Deactivated">Deactivated</option>
        </select>
        <button onClick={onInvite} className="btn-primary">
          <UserPlus size={14} />
          Invite User
        </button>
      </div>
    </div>
  );
}
