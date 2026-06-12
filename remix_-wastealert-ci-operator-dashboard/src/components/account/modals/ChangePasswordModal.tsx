import React, { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, Check, AlertCircle } from 'lucide-react';
import Modal from '../../ui/Modal';
import InputField from '../../ui/InputField';
import { toast } from '../../../hooks/useToast';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChangePasswordModal({ isOpen, onClose }: ChangePasswordModalProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic strength constraints
  const requirements = [
    { id: 'length', text: 'Au moins 8 caractères', met: newPassword.length >= 8 },
    { id: 'upper', text: 'Une majuscule', met: /[A-Z]/.test(newPassword) },
    { id: 'lower', text: 'Une minuscule', met: /[a-z]/.test(newPassword) },
    { id: 'number', text: 'Un chiffre', met: /[0-9]/.test(newPassword) },
    { id: 'special', text: 'Un caractère spécial', met: /[^A-Za-z0-9]/.test(newPassword) }
  ];

  const allMet = requirements.every(req => req.met);
  const matchMet = newPassword.length > 0 && newPassword === confirmPassword;
  const isFormValid = allMet && matchMet && currentPassword.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulating api write
    setIsSubmitting(false);

    toast.success("Votre mot de passe a été réinitialisé avec succès !");
    
    // Clear state
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Changer le mot de passe" maxWidthClassName="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs" id="change-pwd-form">
        
        {/* Field 1: Current password */}
        <div className="relative">
          <InputField
            label="Mot de passe actuel *"
            type={showCurrent ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            placeholder="Saisissez votre mot de passe actuel"
          />
          <button
            type="button"
            onClick={() => setShowCurrent(!showCurrent)}
            className="absolute right-3.5 top-8 text-slate-400 hover:text-slate-600 p-1"
            aria-label="Afficher/Masquer le mot de passe"
          >
            {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Field 2: New password */}
        <div className="relative">
          <InputField
            label="Nouveau mot de passe *"
            type={showNew ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            placeholder="Entrez votre nouveau mot de passe"
          />
          <button
            type="button"
            onClick={() => setShowNew(!showNew)}
            className="absolute right-3.5 top-8 text-slate-400 hover:text-slate-600 p-1"
            aria-label="Afficher/Masquer le mot de passe"
          >
            {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Requirements Grid Box */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 select-none" id="pwd-strength-met">
          <p className="font-bold text-[11px] text-slate-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Constraintes de sécurité du mot de passe :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            {requirements.map((req) => (
              <div key={req.id} className="flex items-center gap-1.5 font-medium">
                <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                  req.met ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-205 text-slate-400'
                }`}>
                  <Check className="w-2.5 h-2.5 stroke-[3px]" />
                </span>
                <span className={req.met ? 'text-emerald-950 font-semibold' : 'text-slate-500'}>
                  {req.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Field 3: Confirm password */}
        <div className="relative">
          <InputField
            label="Confirmer le nouveau mot de passe *"
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Confirmez votre nouveau mot de passe"
            error={confirmPassword.length > 0 && !matchMet ? "Les mots de passe ne correspondent pas" : undefined}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3.5 top-8 text-slate-400 hover:text-slate-600 p-1"
            aria-label="Afficher/Masquer le mot de passe"
          >
            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Buttons Action bar */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg font-bold shadow-xs transition"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className={`px-4 py-2 rounded-lg font-bold text-white shadow-md flex items-center gap-2 transition ${
              isFormValid && !isSubmitting
                ? 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer'
                : 'bg-slate-300 text-slate-100 cursor-not-allowed shadow-none'
            }`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Traitement...</span>
              </>
            ) : (
              <span>Changer le mot de passe</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
