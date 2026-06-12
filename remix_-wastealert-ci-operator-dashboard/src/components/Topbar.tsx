/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Plus, 
  MapPin, 
  ChevronRight, 
  Check, 
  Activity,
  AlertTriangle
} from 'lucide-react';
import { NotificationLog } from '../types';
import { UserOnboardingData } from '../lib/storage';
import UserAvatar from './dashboard/UserAvatar';
import UserDropdown from './dashboard/UserDropdown';

interface TopbarProps {
  currentTab: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNewTicketModal: () => void;
  notifications: NotificationLog[];
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  user: UserOnboardingData;
  initials: string;
  onLogout: () => void;
  onNavigate: (tab: string) => void;
}

export default function Topbar({
  currentTab,
  searchQuery,
  onSearchChange,
  onOpenNewTicketModal,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  user,
  initials,
  onLogout,
  onNavigate
}: TopbarProps) {
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState<boolean>(false);
  const [showUserDropdown, setShowUserDropdown] = useState<boolean>(false);

  const getBreadcrumb = () => {
    const base = "Accueil";
    let sub = "Vue d'ensemble";
    if (currentTab === 'flotte') sub = "Gestion de la flotte";
    if (currentTab === 'planning') sub = "Planification";
    if (currentTab === 'alerts') sub = "Signalements de Déchets";
    if (currentTab === 'rapports') sub = "Statistiques & Rapports";
    if (currentTab === 'equipes') sub = "Équipes & Chauffeurs";
    if (currentTab === 'settings') sub = "Paramètres système";
    return (
      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium select-none">
        <span>{base}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-350 shrink-0" />
        <span className="text-emerald-800 font-semibold">{sub}</span>
      </div>
    );
  };

  const unreadCount = notifications.filter(n => !n.lu).length;

  return (
    <header 
      id="top-bar" 
      className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 z-30 sticky top-0 shrink-0"
    >
      {/* Breadcrumb Left */}
      <div className="flex items-center gap-4">
        {getBreadcrumb()}
      </div>

      {/* Global Lookup Right/Center */}
      <div className="hidden md:flex items-center relative w-80">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          id="global-lookup"
          type="search"
          placeholder="Rechercher chauffeur, matricule, commune..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-slate-50 border border-slate-100 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-700 placeholder-slate-400 font-medium focus:outline-none focus:ring-1 focus:ring-brand-green/50 hover:bg-slate-100/50 transition-colors"
        />
      </div>

      {/* Action Suite Right */}
      <div className="flex items-center gap-3">
        {/* Quick Trigger Button */}
        <button
          onClick={onOpenNewTicketModal}
          className="bg-brand-green hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs hover:shadow-md transition active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau Signalement</span>
        </button>

        {/* Notifications Icon with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
            className={`p-2 rounded-lg relative hover:bg-slate-100 transition active:scale-95 ${
              showNotificationsDropdown ? 'bg-slate-100' : ''
            }`}
          >
            <Bell className="w-4.5 h-4.5 text-slate-600" />
            
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-600 outline-2 outline-white text-[9px] font-black w-4.5 h-4.5 text-white flex items-center justify-center rounded-full animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Card */}
          {showNotificationsDropdown && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 animate-fadeIn z-50">
              <div className="p-3.5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-800 text-xs">Notifications d'activité</h4>
                  <p className="text-[10px] text-brand-muted font-medium">{unreadCount} non lues</p>
                </div>
                {unreadCount > 0 && (
                  <button 
                    onClick={() => {
                      onMarkAllNotificationsRead();
                      setShowNotificationsDropdown(false);
                    }}
                    className="text-[10px] font-bold text-brand-green hover:text-emerald-800 flex items-center gap-0.5"
                  >
                    <Check className="w-3 h-3" /> Tout marquer lu
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-400">
                    <Activity className="w-8 h-8 mx-auto stroke-1 mb-2 text-slate-305" />
                    <span className="text-xs">Aucune activité récente</span>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      onClick={() => onMarkNotificationRead(notif.id)}
                      className={`p-3 transition-colors cursor-pointer hover:bg-slate-50 flex gap-2.5 ${
                        !notif.lu ? 'bg-emerald-50/20' : ''
                      }`}
                    >
                      <div className="shrink-0 mt-0.5">
                        {notif.type === 'alert' ? (
                          <span className="p-1.5 bg-rose-50 text-rose-650 rounded-md block">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="p-1.5 bg-emerald-50 text-emerald-650 rounded-md block">
                            <Activity className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <p className={`text-[11px] leading-snug text-slate-700 ${!notif.lu ? 'font-medium' : ''}`}>
                          {notif.message}
                        </p>
                        <span className="text-[9px] text-brand-muted font-mono block mt-1">{notif.temps}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-2 border-t border-slate-100 bg-slate-50/50 rounded-b-xl text-center">
                <p className="text-[10px] font-semibold text-slate-500">Flux d'alerte dispatch ECO Eburnie</p>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-6 w-[1px] bg-slate-200 hidden sm:block" />

        {/* User Identity Avatar right-side */}
        <div className="relative">
          <div 
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2.5 select-none hover:opacity-85 transition cursor-pointer"
          >
            <div className="hidden xl:block text-right">
              <span className="block text-xs font-bold text-slate-800 leading-tight">
                {user.firstName} {user.lastName.charAt(0)}.
              </span>
              <span className="block text-[10px] text-brand-muted font-semibold truncate max-w-[130px]">
                {user.position}
              </span>
            </div>
            <UserAvatar photoUrl={user.photoUrl} initials={initials} size="md" />
          </div>

          {showUserDropdown && (
            <UserDropdown 
              user={user} 
              initials={initials} 
              onLogout={onLogout} 
              onClose={() => setShowUserDropdown(false)}
              onNavigate={onNavigate}
            />
          )}
        </div>
      </div>
    </header>
  );
}
