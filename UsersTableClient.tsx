'use client';

import React, { useState } from 'react';
import Badge from '@/components/ui/Badge';
import {
  ArrowUpDown, ArrowUp, ArrowDown,
  Eye, Edit, Trash2, MoreHorizontal,
  UserX, UserCheck, Mail, CheckSquare,
} from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Analyst' | 'Viewer' | 'Manager';
  status: 'Active' | 'Invited' | 'Suspended' | 'Deactivated';
  lastActive: string;
  orders: number;
  revenue: string;
  joined: string;
  avatar: string;
  avatarAlt: string;
}

// Backend: replace with GET /api/users?page=1&limit=10
const allUsers: User[] = [
  { id: 'usr-001', name: 'Marcus Reid', email: 'marcus@insightboard.io', role: 'Admin', status: 'Active', lastActive: 'Just now', orders: 0, revenue: '—', joined: 'Jan 12, 2025', avatar: 'https://i.pravatar.cc/40?img=11', avatarAlt: 'Marcus Reid, admin user, professional headshot' },
  { id: 'usr-002', name: 'Priya Sharma', email: 'priya.sharma@insightboard.io', role: 'Analyst', status: 'Active', lastActive: '5 min ago', orders: 142, revenue: '$89,400', joined: 'Mar 3, 2025', avatar: 'https://i.pravatar.cc/40?img=47', avatarAlt: 'Priya Sharma, analyst user, professional headshot' },
  { id: 'usr-003', name: 'Daniel Osei', email: 'daniel.osei@insightboard.io', role: 'Analyst', status: 'Active', lastActive: '1h ago', orders: 89, revenue: '$42,600', joined: 'Apr 18, 2025', avatar: 'https://i.pravatar.cc/40?img=12', avatarAlt: 'Daniel Osei, analyst user, professional headshot' },
  { id: 'usr-004', name: 'Sofia Mendes', email: 'sofia.mendes@insightboard.io', role: 'Manager', status: 'Active', lastActive: '2h ago', orders: 318, revenue: '$54,200', joined: 'Feb 7, 2025', avatar: 'https://i.pravatar.cc/40?img=48', avatarAlt: 'Sofia Mendes, manager user, professional headshot' },
  { id: 'usr-005', name: 'Kwame Asante', email: 'kwame.asante@insightboard.io', role: 'Viewer', status: 'Active', lastActive: 'Yesterday', orders: 0, revenue: '—', joined: 'Jun 22, 2025', avatar: 'https://i.pravatar.cc/40?img=15', avatarAlt: 'Kwame Asante, viewer user, professional headshot' },
  { id: 'usr-006', name: 'Lena Hoffmann', email: 'lena.hoffmann@insightboard.io', role: 'Analyst', status: 'Invited', lastActive: 'Never', orders: 0, revenue: '—', joined: 'Mar 25, 2026', avatar: 'https://i.pravatar.cc/40?img=49', avatarAlt: 'Lena Hoffmann, invited user, professional headshot' },
  { id: 'usr-007', name: 'Ravi Patel', email: 'ravi.patel@insightboard.io', role: 'Viewer', status: 'Suspended', lastActive: 'Mar 14, 2026', orders: 0, revenue: '—', joined: 'Sep 10, 2025', avatar: 'https://i.pravatar.cc/40?img=33', avatarAlt: 'Ravi Patel, suspended user, professional headshot' },
  { id: 'usr-008', name: 'Amara Diallo', email: 'amara.diallo@insightboard.io', role: 'Manager', status: 'Active', lastActive: '3h ago', orders: 204, revenue: '$18,900', joined: 'Nov 1, 2025', avatar: 'https://i.pravatar.cc/40?img=50', avatarAlt: 'Amara Diallo, manager user, professional headshot' },
  { id: 'usr-009', name: 'Tom Bergström', email: 'tom.bergstrom@insightboard.io', role: 'Analyst', status: 'Active', lastActive: '4h ago', orders: 256, revenue: '$31,800', joined: 'May 30, 2025', avatar: 'https://i.pravatar.cc/40?img=60', avatarAlt: 'Tom Bergström, analyst user, professional headshot' },
  { id: 'usr-010', name: 'Chioma Eze', email: 'chioma.eze@insightboard.io', role: 'Viewer', status: 'Deactivated', lastActive: 'Feb 2, 2026', orders: 0, revenue: '—', joined: 'Jul 14, 2025', avatar: 'https://i.pravatar.cc/40?img=51', avatarAlt: 'Chioma Eze, deactivated user, professional headshot' },
  { id: 'usr-011', name: 'James Nakamura', email: 'james.nakamura@insightboard.io', role: 'Manager', status: 'Invited', lastActive: 'Never', orders: 0, revenue: '—', joined: 'Mar 26, 2026', avatar: 'https://i.pravatar.cc/40?img=61', avatarAlt: 'James Nakamura, invited manager user, professional headshot' },
  { id: 'usr-012', name: 'Fatou Balde', email: 'fatou.balde@insightboard.io', role: 'Analyst', status: 'Active', lastActive: '30 min ago', orders: 47, revenue: '$8,200', joined: 'Aug 19, 2025', avatar: 'https://i.pravatar.cc/40?img=52', avatarAlt: 'Fatou Balde, analyst user, professional headshot' },
];

const statusVariant = (s: User['status']) => {
  const map: Record<User['status'], 'success' | 'info' | 'warning' | 'neutral'> = {
    Active: 'success',
    Invited: 'info',
    Suspended: 'warning',
    Deactivated: 'neutral',
  };
  return map[s];
};

const roleVariant = (r: User['role']) => {
  const map: Record<User['role'], 'danger' | 'purple' | 'info' | 'neutral'> = {
    Admin: 'danger',
    Analyst: 'purple',
    Manager: 'info',
    Viewer: 'neutral',
  };
  return map[r];
};

type SortKey = keyof User;

interface UsersTableClientProps {
  searchQuery: string;
  roleFilter: string;
  statusFilter: string;
}

export default function UsersTableClient({ searchQuery, roleFilter, statusFilter }: UsersTableClientProps) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = allUsers.filter((u) => {
    const q = searchQuery.toLowerCase();
    const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.includes(q);
    const matchR = !roleFilter || u.role === roleFilter;
    const matchS = !statusFilter || u.status === statusFilter;
    return matchQ && matchR && matchS;
  });

  const sorted = [...filtered].sort((a, b) => {
    const cmp = String(a[sortKey]).localeCompare(String(b[sortKey]), undefined, { numeric: true });
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageData = sorted.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === pageData.length) setSelected(new Set());
    else setSelected(new Set(pageData.map((u) => u.id)));
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={12} className="text-slate-400 ml-1" />;
    return sortDir === 'asc'
      ? <ArrowUp size={12} className="text-blue-600 ml-1" />
      : <ArrowDown size={12} className="text-blue-600 ml-1" />;
  };

  return (
    <div className="card-section overflow-hidden">
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-5 py-3 bg-blue-50 border-b border-blue-200 animate-slide-up">
          <CheckSquare size={16} className="text-blue-600" />
          <span className="text-sm font-medium text-blue-800">{selected.size} user{selected.size > 1 ? 's' : ''} selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <button className="btn-secondary text-xs py-1.5">
              <Mail size={13} />
              Send Email
            </button>
            <button className="btn-secondary text-xs py-1.5">
              <UserX size={13} />
              Suspend
            </button>
            <button className="btn-danger text-xs py-1.5">
              <Trash2 size={13} />
              Remove
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="table-th w-10">
                <input
                  type="checkbox"
                  checked={selected.size === pageData.length && pageData.length > 0}
                  onChange={toggleAll}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('name')}>
                  User <SortIcon col="name" />
                </button>
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('role')}>
                  Role <SortIcon col="role" />
                </button>
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('status')}>
                  Status <SortIcon col="status" />
                </button>
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('lastActive')}>
                  Last Active <SortIcon col="lastActive" />
                </button>
              </th>
              <th className="table-th text-right">
                <button className="flex items-center justify-end w-full" onClick={() => toggleSort('orders')}>
                  Orders <SortIcon col="orders" />
                </button>
              </th>
              <th className="table-th text-right">
                <button className="flex items-center justify-end w-full" onClick={() => toggleSort('revenue')}>
                  Revenue <SortIcon col="revenue" />
                </button>
              </th>
              <th className="table-th">
                <button className="flex items-center" onClick={() => toggleSort('joined')}>
                  Joined <SortIcon col="joined" />
                </button>
              </th>
              <th className="table-th">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((u) => (
              <tr
                key={u.id}
                className={`group border-b border-slate-50 hover:bg-slate-50 transition-colors ${
                  selected.has(u.id) ? 'bg-blue-50/40' : ''
                }`}
              >
                <td className="table-td">
                  <input
                    type="checkbox"
                    checked={selected.has(u.id)}
                    onChange={() => toggleSelect(u.id)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="table-td">
                  <div className="flex items-center gap-3">
                    <AppImage
                      src={u.avatar}
                      alt={u.avatarAlt}
                      width={32}
                      height={32}
                      className="rounded-full flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="table-td">
                  <Badge variant={roleVariant(u.role)}>{u.role}</Badge>
                </td>
                <td className="table-td">
                  <Badge variant={statusVariant(u.status)}>{u.status}</Badge>
                </td>
                <td className="table-td text-slate-500 text-xs">{u.lastActive}</td>
                <td className="table-td text-right font-tabular text-slate-700">{u.orders || '—'}</td>
                <td className="table-td text-right font-tabular font-medium text-slate-900">{u.revenue}</td>
                <td className="table-td text-slate-500 text-xs">{u.joined}</td>
                <td className="table-td">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="View user profile"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Edit user"
                    >
                      <Edit size={14} />
                    </button>
                    {u.status === 'Active' && (
                      <button
                        className="p-1.5 rounded-md text-slate-400 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                        title="Suspend user"
                      >
                        <UserX size={14} />
                      </button>
                    )}
                    {u.status === 'Suspended' && (
                      <button
                        className="p-1.5 rounded-md text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                        title="Reactivate user"
                      >
                        <UserCheck size={14} />
                      </button>
                    )}
                    <button
                      className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                      title="More options"
                    >
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-50 border-t border-slate-200">
              <td colSpan={9} className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length} users
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={`upage-${i + 1}`}
                        onClick={() => setPage(i + 1)}
                        className={`w-8 h-8 text-xs font-medium rounded-md transition-colors ${
                          page === i + 1
                            ? 'bg-blue-600 text-white' :'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}