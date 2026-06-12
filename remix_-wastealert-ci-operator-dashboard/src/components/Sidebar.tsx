/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart3, 
  Truck, 
  Calendar, 
  AlertTriangle, 
  TrendingUp, 
  Users2, 
  Settings, 
  LogOut,
  Leaf
} from 'lucide-react';
import { UserOnboardingData } from '../lib/storage';
import ProfileCard from './dashboard/ProfileCard';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  urgentCount: number;
  onLogout: () => void;
  user: UserOnboardingData;
  initials: string;
}

export default function Sidebar({
  currentTab,
  onTabChange,
  urgentCount,
  onLogout,
  user,
  initials
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: "Vue d'ensemble", icon: BarChart3, badge: null },
    { id: 'flotte', label: "Gestion de la flotte", icon: Truck, badge: null },
    { id: 'planning', label: "Planification", icon: Calendar, badge: null },
    { 
      id: 'alerts', 
      label: "Signalements", 
      icon: AlertTriangle, 
      badge: urgentCount > 0 ? urgentCount : null,
      badgeColor: 'bg-rose-600 text-white' 
    },
    { id: 'rapports', label: "Rapports", icon: TrendingUp, badge: null },
    { id: 'equipes', label: "Équipes", icon: Users2, badge: null },
    { id: 'settings', label: "Paramètres", icon: Settings, badge: null },
  ];

  return (
    <aside 
      id="left-sidebar" 
      className="w-64 bg-white border-r border-slate-100 h-screen flex flex-col justify-between shrink-0 sticky top-0"
    >
      <div>
        {/* Logo Container */}
        <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-50">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black shadow-xs shrink-0">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-sm tracking-tight leading-tight">WasteAlert CI</h1>
            <p className="text-[10px] font-medium text-emerald-600 tracking-widest uppercase">Espace Opérateur</p>
          </div>
        </div>

        {/* Operator Profile Badge */}
        <ProfileCard 
          user={user} 
          initials={initials} 
          onClick={() => onTabChange('settings')} 
        />

        {/* Navigation Menu */}
        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group text-left ${
                  isActive 
                    ? 'bg-emerald-50 text-emerald-800 font-medium' 
                    : 'text-slate-650 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={`w-4.5 h-4.5 transition-colors ${
                    isActive ? 'text-emerald-700' : 'text-slate-400 group-hover:text-slate-600'
                  }`} />
                  <span className="text-xs font-semibold">{item.label}</span>
                </div>

                {item.badge !== null && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    item.badgeColor || 'bg-slate-100 text-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Disconnect Action bottom of sidebar */}
      <div className="p-4 border-t border-slate-50">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50/50 rounded-lg transition-all duration-150 text-left font-semibold text-xs"
        >
          <LogOut className="w-4.5 h-4.5 text-slate-450" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
