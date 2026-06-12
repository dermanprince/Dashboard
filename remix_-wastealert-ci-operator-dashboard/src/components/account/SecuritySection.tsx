import React, { useState } from 'react';
import { Shield, KeyRound, Key, RefreshCw, Eye, Smartphone, LogIn, MailWarning, ShieldAlert } from 'lucide-react';
import ChangePasswordModal from './modals/ChangePasswordModal';
import TwoFactorModal from './modals/TwoFactorModal';
import SessionsModal from './modals/SessionsModal';
import LoginHistoryModal from './modals/LoginHistoryModal';
import { toast } from '../../hooks/useToast';

interface SecuritySectionProps {
  is2faEnabled: boolean;
  onToggle2fa: (enabled: boolean) => void;
}

export default function SecuritySection({ is2faEnabled, onToggle2fa }: SecuritySectionProps) {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [is2faModalOpen, setIs2faModalOpen] = useState(false);
  const [isSessionsModalOpen, setIsSessionsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  // Recovery email state simulation
  const [recoveryEmail, setRecoveryEmail] = useState<string | null>(null);
  const [isConfiguringEmail, setIsConfiguringEmail] = useState(false);
  const [tempEmail, setTempEmail] = useState('');

  const handleSaveRecoveryEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempEmail.includes('@')) {
      toast.error("Vezillez saisir un email de récupération valide.");
      return;
    }
    setRecoveryEmail(tempEmail);
    setIsConfiguringEmail(false);
    toast.success("Email de récupération sauvegardé avec succès !");
  };

  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 space-y-6 text-xs text-slate-800"
      id="security-info-card"
    >
      {/* Block Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-full bg-rose-100 text-[#D32F2F] flex items-center justify-center shrink-0">
          <Shield className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Sécurité du compte
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Gérez vos informations de chiffrement, vos terminaux actifs et l'authentification forte
          </p>
        </div>
      </div>

      {/* Rows Container */}
      <div className="divide-y divide-slate-100">
        
        {/* ROW 1: Mot de passe */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 text-sm">Mot de passe professionnel</span>
              {/* Optional age demonstration badge: e.g. if > 90 days, warn */}
              <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                ✓ Sécurisé
              </span>
            </div>
            <p className="text-slate-500 font-medium">Dernière modification il y a 45 jours</p>
          </div>
          <button
            type="button"
            onClick={() => setIsPasswordModalOpen(true)}
            className="px-4 py-2 border border-slate-205 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition shrink-0 cursor-pointer"
          >
            Changer le mot de passe
          </button>
        </div>

        {/* ROW 2: Authentification 2FA */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-slate-800 text-sm">Authentification à deux facteurs (2FA)</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                is2faEnabled ? 'bg-emerald-100 text-[#2E7D32]' : 'bg-amber-100 text-[#F57C00]'
              }`}>
                {is2faEnabled ? '🟢 Activée' : '⚠️ Recommandée'}
              </span>
            </div>
            <p className="text-slate-500 font-medium">Sécurité renforcée sur l'application avec un code à 6 chiffres</p>
          </div>
          <button
            type="button"
            onClick={() => setIs2faModalOpen(true)}
            className="px-4 py-2 border border-[#2E7D32] text-[#2E7D32] hover:bg-emerald-50/50 font-bold rounded-lg transition shrink-0 cursor-pointer"
          >
            Gérer
          </button>
        </div>

        {/* ROW 3: Sessions actives */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <span className="font-bold text-slate-800 text-sm">Sessions actives</span>
            <p className="text-slate-500 font-medium">3 appareils connectés actuellement sur la plateforme</p>
          </div>
          <button
            type="button"
            onClick={() => setIsSessionsModalOpen(true)}
            className="px-4 py-2 border border-slate-205 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition shrink-0 cursor-pointer"
          >
            Voir les sessions
          </button>
        </div>

        {/* ROW 4: Historique de connexion */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <span className="font-bold text-slate-800 text-sm">Historique de connexion</span>
            <p className="text-slate-500 font-medium">Dernière connexion : Aujourd'hui à 14:32 (Abidjan, Côte d'Ivoire)</p>
          </div>
          <button
            type="button"
            onClick={() => setIsHistoryModalOpen(true)}
            className="px-4 py-2 border border-slate-205 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition shrink-0 cursor-pointer"
          >
            Voir l'historique
          </button>
        </div>

        {/* ROW 5: Email de récupération */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 text-sm">Email de récupération</span>
              {!recoveryEmail && (
                <span className="bg-amber-100 text-[#F57C00] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  ⚠️ Recommandé
                </span>
              )}
            </div>

            {isConfiguringEmail ? (
              <form onSubmit={handleSaveRecoveryEmail} className="flex flex-wrap items-center gap-2 pt-2 max-w-md">
                <input
                  type="email"
                  value={tempEmail}
                  onChange={(e) => setTempEmail(e.target.value)}
                  placeholder="email.recuperation@gmail.com"
                  className="h-9 min-w-44 bg-white border border-slate-200 rounded-lg text-xs p-2 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500/10"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#2E7D32] hover:bg-emerald-700 text-white font-bold h-9 px-3.5 rounded-lg transition"
                >
                  Valider
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfiguringEmail(false)}
                  className="text-slate-400 hover:text-slate-600 bg-slate-100 h-9 px-3 rounded-lg font-bold"
                >
                  Annuler
                </button>
              </form>
            ) : (
              <p className="text-slate-500 font-medium truncate select-all">
                {recoveryEmail || "Aucun email de récupération configuré pour restaurer votre mot de passe"}
              </p>
            )}
          </div>

          {!isConfiguringEmail && (
            <button
              type="button"
              onClick={() => {
                setTempEmail(recoveryEmail || '');
                setIsConfiguringEmail(true);
              }}
              className="px-4 py-2 border border-slate-205 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition shrink-0 cursor-pointer"
            >
              {recoveryEmail ? 'Modifier' : 'Configurer'}
            </button>
          )}
        </div>

      </div>

      {/* Sub-modals declaration hooks triggered */}
      <ChangePasswordModal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} />
      <TwoFactorModal 
        isOpen={is2faModalOpen} 
        onClose={() => setIs2faModalOpen(false)} 
        is2faEnabled={is2faEnabled}
        onToggle2fa={onToggle2fa}
      />
      <SessionsModal isOpen={isSessionsModalOpen} onClose={() => setIsSessionsModalOpen(false)} />
      <LoginHistoryModal isOpen={isHistoryModalOpen} onClose={() => setIsHistoryModalOpen(false)} />

    </div>
  );
}
