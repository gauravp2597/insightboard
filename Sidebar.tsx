'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  TrendingUp,
  LogOut,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'nav-reports', label: 'Reports', href: '/reports', icon: BarChart3, badge: 3 },
  { id: 'nav-users', label: 'Users', href: '/users', icon: Users, badge: 12 },
  { id: 'nav-settings', label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={`relative flex flex-col h-full bg-white border-r border-slate-200 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 border-b border-slate-200 ${collapsed ? 'justify-center' : 'gap-2'}`}>
        <AppLogo size={32} />
        {!collapsed && (
          <span className="font-bold text-lg text-slate-900 tracking-tight">InsightBoard</span>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[4.5rem] z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white border border-slate-200 shadow-sm text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-all duration-150"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Nav section */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
        {!collapsed && (
          <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Main Menu
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`sidebar-nav-item ${
                    isActive ? 'sidebar-nav-item-active' : 'sidebar-nav-item-inactive'
                  } ${collapsed ? 'justify-center px-2' : ''}`}
                >
                  <Icon
                    size={18}
                    className={isActive ? 'text-blue-600' : 'text-slate-500'}
                  />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge !== undefined && (
                        <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {!collapsed && (
          <>
            <div className="my-3 border-t border-slate-100" />
            <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Analytics
            </p>
            <ul className="space-y-0.5">
              <li>
                <Link
                  href="/dashboard"
                  className="sidebar-nav-item sidebar-nav-item-inactive"
                >
                  <TrendingUp size={18} className="text-slate-500" />
                  <span className="flex-1">Performance</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="sidebar-nav-item sidebar-nav-item-inactive"
                >
                  <Bell size={18} className="text-slate-500" />
                  <span className="flex-1">Alerts</span>
                  <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-red-100 text-red-600">
                    2
                  </span>
                </Link>
              </li>
            </ul>
          </>
        )}
      </nav>

      {/* User profile at bottom */}
      <div className={`px-3 py-4 border-t border-slate-200 ${collapsed ? 'flex justify-center' : ''}`}>
        {collapsed ? (
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
            MR
          </div>
        ) : (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              MR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">Marcus Reid</p>
              <p className="text-xs text-slate-500 truncate">marcus@insightboard.io</p>
            </div>
            <LogOut size={15} className="text-slate-400 flex-shrink-0" />
          </div>
        )}
      </div>
    </aside>
  );
}