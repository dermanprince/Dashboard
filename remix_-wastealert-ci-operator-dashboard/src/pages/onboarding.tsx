import React from 'react';
import OnboardingWizard from '../components/onboarding/OnboardingWizard';
import { Leaf, Info, ShieldCheck } from 'lucide-react';

interface OnboardingPageProps {
  onComplete: () => void;
  onCancel: () => void;
}

export default function OnboardingPage({ onComplete, onCancel }: OnboardingPageProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col font-sans text-slate-800" id="onboarding-page-root">
      
      {/* 1. COMPACT TOP UTILITY HEADER */}
      <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 md:px-12 shrink-0 select-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2E7D32] flex items-center justify-center text-white">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-slate-800 text-sm tracking-tight leading-none">WasteAlert CI</h1>
            <p className="text-[10px] font-bold text-[#81C784] tracking-widest uppercase mt-0.5">District d'Abidjan</p>
          </div>
        </div>

        {/* Status verification marker */}
        <div className="hidden sm:flex items-center gap-2 px-3  py-1 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold rounded-full border border-[#81C784]/30">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Informations chiffrées B2B</span>
        </div>
      </header>

      {/* 2. DUAL LAYOUT BODY */}
      <main className="flex-1 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 py-8 px-4 items-start select-none">
        
        {/* Left Side: Mount Wizard and forms */}
        <div className="space-y-6">
          <OnboardingWizard onComplete={onComplete} onCancel={onCancel} />
        </div>

        {/* Right Side: Floating Info Box and Tips */}
        <aside className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm hidden lg:block text-xs leading-relaxed">
          <div className="flex items-center gap-2 text-[#2E7D32] font-extrabold uppercase tracking-wide border-b border-slate-105 pb-2">
            <Info className="w-4.5 h-4.5" />
            <span>Aide au remplissage</span>
          </div>

          <div className="space-y-3.5 text-slate-500 font-semibold">
            <p>
              <strong>Qu'est-ce que l'onboarding ?</strong>
              <span className="block mt-1 font-medium">Pour des raisons de traçabilité, la direction régionale réclame l'enregistrement complet de vos communes d'affectation pour synchroniser votre flotte.</span>
            </p>

            <p>
              <strong>Téléphone Côte d'Ivoire</strong>
              <span className="block mt-1 font-medium">Saisissez de préférence un numéro de téléphone local commençant par 01, 05 ou 07 pour activer la liaison téléphonique SMS de dispatch en temps réel.</span>
            </p>

            <p>
              <strong>Changement d'entreprise</strong>
              <span className="block mt-1 font-medium">Si vous appartenez à un prestataire non listé, sélectionnez le type "Autre structure" et complétez manuellement son libellé officiel.</span>
            </p>

            <div className="bg-[#E8F5E9]/40 border border-[#81C784]/20 p-3 rounded-xl text-[11px] text-[#1B5E20]">
              💡 <strong>Sauvegarde automatique :</strong> Toutes vos saisies sont enregistrées en cache local au fil de votre progression pour vous prémunir des coupures.
            </div>
          </div>
        </aside>
      </main>

    </div>
  );
}
