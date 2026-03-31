'use client';

import React from 'react';
import { User, Bell, Plug, CreditCard, Shield } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const categories = [
  { id: 'cat-profile', label: 'Profile', icon: User },
  { id: 'cat-notifications', label: 'Notifications', icon: Bell },
  { id: 'cat-integrations', label: 'Integrations', icon: Plug },
  { id: 'cat-billing', label: 'Billing', icon: CreditCard },
  { id: 'cat-security', label: 'Security', icon: Shield },
];

interface SettingsNavProps {
  active: string;
  onChange: (id: string) => void;
}

export default function SettingsNav({ active, onChange }: SettingsNavProps) {
  return (
    <nav className="w-full lg:w-52 flex-shrink-0">
      <ul className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-thin pb-1 lg:pb-0">
        {categories.map((c) => {
          const Icon = c.icon;
          const isActive = active === c.id;
          return (
            <li key={c.id}>
              <button
                onClick={() => onChange(c.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-left transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-50 text-blue-700' :'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-blue-600' : 'text-slate-400'} />
                {c.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}