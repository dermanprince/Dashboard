import React from 'react';
import { getDynamicGreeting } from '../../lib/helpers';
import { UserOnboardingData } from '../../lib/storage';

interface PersonalizedHeaderProps {
  user: UserOnboardingData;
}

export default function PersonalizedHeader({ user }: PersonalizedHeaderProps) {
  const dynamicGreeting = getDynamicGreeting(user.firstName || "Cher Opérateur");

  return (
    <div className="mb-6 select-none animate-fadeIn">
      {/* Dynamic Greetings Title */}
      <h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
        <span>{dynamicGreeting}</span>
      </h2>
      
      {/* Styled Corporate Subtitle */}
      <p className="text-xs text-slate-500 font-medium mt-1 leading-snug">
        Voici l'activité opérationnelle en direct pour <strong className="text-slate-800">{user.company || "votre régie"}</strong> sur le district autonome d'Abidjan ({user.zones.join(', ') || 'toutes communes'}).
      </p>
    </div>
  );
}
