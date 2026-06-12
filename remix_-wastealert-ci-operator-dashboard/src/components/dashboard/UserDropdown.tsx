import React from 'react';
import { User, Settings, Bell, BarChart3, HelpCircle, LogOut } from 'lucide-react';
import UserAvatar from './UserAvatar';
import { UserOnboardingData } from '../../lib/storage';

interface UserDropdownProps {
  user: UserOnboardingData;
  initials: string;
  onLogout: () => void;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

export default function UserDropdown({ user, initials, onLogout, onClose, onNavigate }: UserDropdownProps) {
  const handleItemClick = (tab: string) => {
    onNavigate(tab);
    onClose();
  };

  return (
    <div 
      className="absolute right-0 mt-3.5 w-64 bg-white rounded-xl shadow-2xl border border-slate-100 divide-y divide-slate-100 z-50 animate-fadeIn select-none"
      id="user-profile-dropdown"
    >
      {/* 1. BRANDED HEADER INFO */}
      <div className="p-4 flex items-center gap-3">
        <UserAvatar photoUrl={user.photoUrl} initials={initials} size="lg" />
        <div className="overflow-hidden">
          <h4 className="font-bold text-slate-800 text-xs truncate leading-tight select-all">
            {user.firstName} {user.lastName}
          </h4>
          <p className="text-[10px] font-semibold text-[#2E7D32] truncate leading-normal">
            {user.position}
          </p>
          <p className="text-[9px] text-slate-400 font-medium truncate select-all leading-normal">
            {user.email}
          </p>
        </div>
      </div>

      {/* 2. NAVIGATION LINKS */}
      <div className="p-1.5 space-y-0.5">
        <button
          onClick={() => handleItemClick('settings')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-[#2E7D32] rounded-lg transition-colors text-left"
        >
          <User className="w-4 h-4 text-slate-450" />
          <span>👤 Mon profil</span>
        </button>

        <button
          onClick={() => handleItemClick('settings')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-[#2E7D32] rounded-lg transition-colors text-left"
        >
          <Settings className="w-4 h-4 text-slate-450" />
          <span>⚙️ Paramètres</span>
        </button>

        <button
          onClick={() => handleItemClick('active_notifs')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-[#2E7D32] rounded-lg transition-colors text-left"
        >
          <Bell className="w-4 h-4 text-slate-450" />
          <span>🔔 Notifications</span>
        </button>

        <button
          onClick={() => handleItemClick('rapports')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-[#2E7D32] rounded-lg transition-colors text-left"
        >
          <BarChart3 className="w-4 h-4 text-slate-450" />
          <span>📊 Mes statistiques</span>
        </button>

        <button
          onClick={() => handleItemClick('help')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-50 hover:text-[#2E7D32] rounded-lg transition-colors text-left"
        >
          <HelpCircle className="w-4 h-4 text-slate-450" />
          <span>❓ Aide & Support</span>
        </button>
      </div>

      {/* 3. LOGOUT CONFIRM ACTION */}
      <div className="p-1 px-1.5">
        <button
          onClick={() => {
            onClose();
            onLogout();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[11px] font-bold text-rose-600 hover:bg-rose-50/50 rounded-lg transition-colors text-left"
        >
          <LogOut className="w-4 h-4 text-rose-500" />
          <span>🚪 Déconnexion</span>
        </button>
      </div>
    </div>
  );
}
