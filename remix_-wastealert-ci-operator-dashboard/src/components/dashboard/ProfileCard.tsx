import React from 'react';
import UserAvatar from './UserAvatar';
import { UserOnboardingData } from '../../lib/storage';

interface ProfileCardProps {
  user: UserOnboardingData;
  initials: string;
  onClick: () => void;
}

export default function ProfileCard({ user, initials, onClick }: ProfileCardProps) {
  return (
    <div 
      onClick={onClick}
      className="mx-3 my-3 p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between gap-2.5 cursor-pointer hover:bg-slate-100/50 hover:shadow-xs transition active:scale-[0.98] select-none text-left"
      id="operator-profile-card"
    >
      <div className="flex items-center gap-2.5 overflow-hidden">
        {/* Adjusted to beautiful fallback size */}
        <div className="w-8 h-8 rounded-lg text-xs font-bold shrink-0 relative">
          <UserAvatar photoUrl={user.photoUrl} initials={initials} size="sm" />
        </div>
        
        <div className="overflow-hidden">
          <h3 className="font-bold text-slate-800 text-[11px] truncate leading-none">
            {user.firstName} {user.lastName}
          </h3>
          <p className="text-[9px] text-[#2E7D32] font-semibold truncate leading-relaxed mt-0.5">
            {user.position}
          </p>
        </div>
      </div>
      
      {/* Subtitle click help */}
      <span className="text-[9px] font-bold text-slate-400 hover:text-[#2E7D32] uppercase shrink-0 transition-colors">
        Profil
      </span>
    </div>
  );
}
