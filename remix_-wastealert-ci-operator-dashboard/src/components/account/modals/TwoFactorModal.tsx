import React, { useState } from 'react';
import { Smartphone, KeyRound, ShieldAlert, Check, Copy, RefreshCw, X } from 'lucide-react';
import Modal from '../../ui/Modal';
import Toggle from '../../ui/Toggle';
import InputField from '../../ui/InputField';
import { toast } from '../../../hooks/useToast';

interface TwoFactorModalProps {
  isOpen: boolean;
  onClose: () => void;
  is2faEnabled: boolean;
  onToggle2fa: (enabled: boolean) => void;
}

export default function TwoFactorModal({
  isOpen,
  onClose,
  is2faEnabled,
  onToggle2fa
}: TwoFactorModalProps) {
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [smsPhone, setSmsPhone] = useState('+225 07 12 34 56 78');

  const [codes, setCodes] = useState<string[]>([
    '9812-4029', '1092-3482', '5120-7798', '3341-9012',
    '7740-1092', '4410-6623', '2891-4475', '8012-3294',
    '6091-1120', '0921-5044'
  ]);

  const handleGenerateNewCodes = () => {
    const newCodes = Array.from({ length: 10 }, () => {
      const p1 = Math.floor(1000 + Math.random() * 9000);
      const p2 = Math.floor(1000 + Math.random() * 9000);
      return `${p1}-${p2}`;
    });
    setCodes(newCodes);
    toast.success("Nouveaux codes de récupération générés !");
  };

  const handleCopyCodes = () => {
    navigator.clipboard.writeText(codes.join('\n'));
    toast.success("Codes de récupération copiés dans le presse-papiers.");
  };

  const handleDisable2fa = () => {
    onToggle2fa(false);
    toast.warning("L'authentification 2FA a été désactivée.");
  };

  const handleEnable2fa = () => {
    onToggle2fa(true);
    toast.success("L'authentification 2FA a été activée.");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Gestion de la double authentification" maxWidthClassName="max-w-lg">
      <div className="space-y-6 text-xs text-slate-800" id="two-factor-modal-content">
        
        {/* Status card banner */}
        <div className={`p-4 rounded-xl border flex items-center justify-between ${
          is2faEnabled 
            ? 'border-emerald-100 bg-emerald-50/50 text-emerald-900' 
            : 'border-amber-100 bg-amber-50/50 text-amber-900'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              is2faEnabled ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>
              <ShieldAlert className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="font-bold text-xs">Authentification 2FA</p>
              <p className="text-[10px] text-slate-500">
                {is2faEnabled ? 'Sécurisé de manière optimale' : 'Votre compte est plus vulnérable sans 2FA'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
              is2faEnabled ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-250 text-amber-900'
            }`}>
              {is2faEnabled ? '🟢 Activée' : '⚠️ Désactivée'}
            </span>
            {!is2faEnabled && (
              <button
                onClick={handleEnable2fa}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg transition"
              >
                Activer
              </button>
            )}
          </div>
        </div>

        {/* Section 1: Smartphone application config */}
        <div className="p-4 border border-slate-100 rounded-xl space-y-3.5 bg-slate-50 select-none">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-105 text-blue-700 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-[13px]">Application d'authentification</h4>
              <p className="text-slate-500 font-medium leading-relaxed">
                Utilisez votre application mobile authentificatrice (ex : Google Authenticator, Microsoft Authenticator) pour générer des mots de passe à usage unique (TOTP).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              onClick={() => toast.info("Génération du QR code de configuration...")}
              disabled={!is2faEnabled}
              className={`font-semibold px-3 py-1.5 rounded-lg border transition ${
                is2faEnabled 
                  ? 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100/50' 
                  : 'bg-slate-100 text-slate-400 border-slate-100 cursor-not-allowed'
              }`}
            >
              Reconfigurer
            </button>
            {is2faEnabled && (
              <button
                onClick={handleDisable2fa}
                className="font-semibold px-3 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition"
              >
                Désactiver
              </button>
            )}
          </div>
        </div>

        {/* Section 2: Backup codes config dropdown style */}
        <div className="p-4 border border-slate-100 rounded-xl space-y-3 bg-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-105 text-purple-700 flex items-center justify-center shrink-0">
                <KeyRound className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-slate-800 text-xs">Codes de récupération de secours</h4>
                <p className="text-slate-500">10 codes de secours à un seul usage.</p>
              </div>
            </div>
            <button
              onClick={() => setShowBackupCodes(!showBackupCodes)}
              disabled={!is2faEnabled}
              className={`font-bold h-7 px-3 text-[10px] rounded-lg border transition ${
                is2faEnabled 
                  ? 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100' 
                  : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed'
              }`}
            >
              {showBackupCodes ? 'Masquer' : 'Voir mes codes'}
            </button>
          </div>

          {showBackupCodes && is2faEnabled && (
            <div className="pt-3 border-t border-slate-100 space-y-4 animate-fadeIn">
              <p className="text-amber-800 font-medium">
                ⚠️ Conservez ces codes dans un endroit totalement sécurisé. Ils permettent d'accéder à votre console en cas de perte de votre outil mobile d'authentification.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono bg-slate-900 text-teal-300 py-3 px-4 rounded-xl tracking-wider text-center font-bold">
                {codes.map((code, index) => (
                  <div key={index} className="text-[11px] select-all">{code}</div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyCodes}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 font-bold flex items-center gap-1.5 text-slate-705 transition"
                >
                  <Copy className="w-3.5 h-3.5" /> Copier les codes
                </button>
                <button
                  type="button"
                  onClick={handleGenerateNewCodes}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 font-bold flex items-center gap-1.5 text-slate-705 transition"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" /> Regénérer
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: SMS Switch authentication backup */}
        <div className="p-4 border border-slate-100 rounded-xl space-y-3.5 bg-slate-50">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-800 text-xs">Authentification par SMS</h4>
              <p className="text-slate-500">Recevoir des codes OTP directs de secours par message SMS.</p>
            </div>
            <Toggle
              checked={smsEnabled}
              onChange={(checked) => {
                setSmsEnabled(checked);
                if (checked) {
                  toast.success("Authentification par SMS configurée par défaut !");
                }
              }}
              ariaLabel="Authentification par SMS"
            />
          </div>

          {smsEnabled && (
            <div className="pt-2.5 border-t border-slate-100 animate-fadeIn">
              <InputField
                label="Numéro de mobile SMS *"
                type="text"
                value={smsPhone}
                onChange={(e) => setSmsPhone(e.target.value)}
                placeholder="+225 XX XX XX XX XX"
                required
              />
              <p className="text-[10px] text-slate-400 mt-1">
                Un code d'activation sera d'abord envoyé pour valider ce numéro de mobile.
              </p>
            </div>
          )}
        </div>

        {/* Close Modal row */}
        <div className="flex justify-end pt-3 border-t border-slate-100 select-all">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition"
          >
            Terminer
          </button>
        </div>

      </div>
    </Modal>
  );
}
