import React from 'react';

interface UserAvatarProps {
  photoUrl?: string;
  initials: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export default function UserAvatar({ photoUrl, initials, size = 'md', onClick }: UserAvatarProps) {
  const sizeMap = {
    sm: 'w-8 h-8 text-[11px] font-bold rounded-lg',
    md: 'w-10 h-10 text-xs font-bold rounded-xl',
    lg: 'w-12 h-12 text-sm font-extrabold rounded-full border-2 border-[#2E7D32]/50'
  };

  return (
    <div 
      onClick={onClick}
      className={`
        relative select-none shrink-0 cursor-pointer active:scale-95 transition-all
        ${sizeMap[size]}
      `}
      id="user-avatar-trigger"
    >
      {photoUrl ? (
        <img 
          src={photoUrl} 
          alt="User Profile" 
          className="w-full h-full object-cover rounded-inherit border border-slate-100"
          style={{ borderRadius: 'inherit' }}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div 
          className="w-full h-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center rounded-inherit border border-[#81C784]/20"
          style={{ borderRadius: 'inherit' }}
        >
          {initials}
        </div>
      )}
      
      {/* Online indicator */}
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#4CAF50] border-2 border-white rounded-full" />
    </div>
  );
}
