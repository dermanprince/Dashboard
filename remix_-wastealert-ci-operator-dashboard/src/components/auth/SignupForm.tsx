import React, { useState } from 'react';
import { Mail, ShieldAlert, KeyRound, Check, Loader2, ArrowRight } from 'lucide-react';
import { evaluatePasswordStrength, PasswordStrength } from '../../lib/validation';
import { validateEmailFormat } from '../../lib/helpers';
import InputField from './InputField';
import PasswordField from './PasswordField';

interface SignupFormProps {
  onSuccess: (email: string) => void;
  onNavigateToLogin: () => void;
}

export default function SignupForm({ onSuccess, onNavigateToLogin }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailValid, setEmailValid] = useState(false);

  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordValid, setPasswordValid] = useState(false);

  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [confirmValid, setConfirmValid] = useState(false);

  // Strength state
  const [strength, setStrength] = useState<PasswordStrength>({
    score: 0,
    label: "Au moins 8 caractères",
    color: "bg-slate-300"
  });

  // Checkboxes states
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [receiveNews, setReceiveNews] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  // Validations
  const validateEmail = () => {
    if (!email) {
      setEmailError("L'adresse email est requise");
      setEmailValid(false);
    } else if (!validateEmailFormat(email)) {
      setEmailError("Veuillez entrer une adresse email valide");
      setEmailValid(false);
    } else {
      setEmailError('');
      setEmailValid(true);
    }
  };

  const handlePasswordChange = (val: string) => {
    setPassword(val);
    const evalResult = evaluatePasswordStrength(val);
    setStrength(evalResult);
    
    if (val.length < 8) {
      setPasswordError("Le mot de passe doit contenir au moins 8 caractères");
      setPasswordValid(false);
    } else {
      setPasswordError('');
      setPasswordValid(true);
    }

    // validate matching on modification
    if (confirmPassword && val !== confirmPassword) {
      setConfirmError("Les mots de passe ne correspondent pas");
      setConfirmValid(false);
    } else if (confirmPassword) {
      setConfirmError('');
      setConfirmValid(true);
    }
  };

  const handleConfirmChange = (val: string) => {
    setConfirmPassword(val);
    if (!val) {
      setConfirmError("Veuillez confirmer votre mot de passe");
      setConfirmValid(false);
    } else if (val !== password) {
      setConfirmError("Les mots de passe ne correspondent pas");
      setConfirmValid(false);
    } else {
      setConfirmError('');
      setConfirmValid(true);
    }
  };

  const isFormValid = 
    emailValid && !emailError && 
    passwordValid && !passwordError && 
    confirmValid && !confirmError && 
    acceptTerms && acceptPrivacy;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    validateEmail();
    handlePasswordChange(password);
    handleConfirmChange(confirmPassword);

    if (!isFormValid) {
      setFormError("Veuillez remplir correctement tous les champs obligatoires.");
      return;
    }

    setIsLoading(true);
    setFormError('');

    try {
      // simulate server call latency
      await new Promise(resolve => setTimeout(resolve, 2000));
      onSuccess(email);
    } catch (err) {
      setFormError("Une erreur est survenue lors de l'inscription en Côte d'Ivoire. Réessayez.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] select-none text-left">
      {formError && (
        <div className="mb-5 bg-rose-50 border-l-4 border-rose-500 rounded-lg p-3.5 flex items-start gap-2.5 shadow-sm text-xs font-semibold text-rose-800 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Email */}
        <div>
          <InputField
            label="Adresse email professionnelle"
            id="signup-email"
            type="email"
            placeholder="exemple@entreprise.ci"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={validateEmail}
            error={emailError}
            isValid={emailValid && !emailError}
            disabled={isLoading}
            icon="mail"
          />
        </div>

        {/* Password */}
        <div>
          <PasswordField
            label="Mot de passe"
            id="signup-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
            error={passwordError}
            isValid={passwordValid && !passwordError}
            disabled={isLoading}
          />
          
          {/* Dynamic strength indicator */}
          <div className="mt-2" id="password-strength-system">
            <div className="flex gap-1 h-1">
              <div className={`flex-1 rounded-full ${strength.score >= 1 ? strength.color : 'bg-slate-200'}`} />
              <div className={`flex-1 rounded-full ${strength.score >= 2 ? strength.color : 'bg-slate-200'}`} />
              <div className={`flex-1 rounded-full ${strength.score >= 3 ? strength.color : 'bg-slate-200'}`} />
            </div>
            <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-wide">
              Force : {strength.label}
            </p>
          </div>
        </div>

        {/* Confirmation */}
        <div>
          <PasswordField
            label="Confirmer le mot de passe"
            id="signup-confirm"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => handleConfirmChange(e.target.value)}
            error={confirmError}
            isValid={confirmValid && !confirmError}
            disabled={isLoading}
          />
        </div>

        {/* Checkboxes Group */}
        <div className="space-y-2.5 pt-2 text-xs">
          {/* Box 1 */}
          <label className="flex items-start gap-2.5 cursor-pointer group select-none">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              disabled={isLoading}
              className="w-4 h-4 rounded mt-0.5 accent-[#2E7D32] cursor-pointer"
            />
            <span className="font-semibold text-slate-600 group-hover:text-slate-800 leading-tight">
              J'accepte les{' '}
              <a href="#rules" className="text-[#2E7D32] font-bold hover:underline" onClick={(e) => e.preventDefault()}>
                conditions d'utilisation
              </a>
            </span>
          </label>

          {/* Box 2 */}
          <label className="flex items-start gap-2.5 cursor-pointer group select-none">
            <input
              type="checkbox"
              checked={acceptPrivacy}
              onChange={(e) => setAcceptPrivacy(e.target.checked)}
              disabled={isLoading}
              className="w-4 h-4 rounded mt-0.5 accent-[#2E7D32] cursor-pointer"
            />
            <span className="font-semibold text-slate-600 group-hover:text-slate-800 leading-tight">
              J'accepte la{' '}
              <a href="#privacy" className="text-[#2E7D32] font-bold hover:underline" onClick={(e) => e.preventDefault()}>
                politique de confidentialité
              </a>
            </span>
          </label>

          {/* Box 3 */}
          <label className="flex items-start gap-2.5 cursor-pointer group select-none">
            <input
              type="checkbox"
              checked={receiveNews}
              onChange={(e) => setReceiveNews(e.target.checked)}
              disabled={isLoading}
              className="w-4 h-4 rounded mt-0.5 accent-[#2E7D32] cursor-pointer"
            />
            <span className="font-semibold text-slate-500 group-hover:text-slate-800 leading-tight">
              Je souhaite recevoir les actualités produit de WasteAlert CI
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className="
            w-full h-12 bg-[#2E7D32] text-white rounded-lg font-bold text-[15px] mt-4
            hover:bg-[#1B5E20] hover:shadow-md transition-all duration-200 active:scale-[0.98]
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center justify-center gap-2
          "
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Création de votre compte...</span>
            </>
          ) : (
            <>
              <span>Créer mon compte</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </>
          )}
        </button>
      </form>

      {/* Social login divider */}
      <div className="relative my-6 select-none">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-[#E0E0E0]" />
        </div>
        <div className="relative flex justify-center text-[11px] font-bold uppercase tracking-wider">
          <span className="bg-white px-3 text-slate-400">ou inscrivez-vous avec</span>
        </div>
      </div>

      {/* Microsoft and Google logins */}
      <div className="grid grid-cols-2 gap-3.5 select-none font-bold text-xs text-slate-700">
        <button
          type="button"
          onClick={() => onSuccess("google.oauth@entreprise.ci")}
          className="h-11 border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
        >
          <img src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=40&auto=format&fit=crop&q=60" className="w-4 h-4 object-contain rounded-full" alt="" />
          <span>Google</span>
        </button>
        <button
          type="button"
          onClick={() => onSuccess("microsoft.oauth@entreprise.ci")}
          className="h-11 border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition active:scale-95"
        >
          <img src="https://images.unsplash.com/photo-1625014020771-70f5e4155120?w=40&auto=format&fit=crop&q=60" className="w-4 h-4 object-contain rounded-full" alt="" />
          <span>Microsoft</span>
        </button>
      </div>

      {/* Footer Switch */}
      <div className="mt-8 text-center text-xs font-semibold text-slate-500 select-none">
        <span>Vous avez déjà un compte ?</span>{' '}
        <button
          onClick={onNavigateToLogin}
          className="text-[#2E7D32] hover:underline font-black cursor-pointer ml-1"
        >
          Se connecter
        </button>
      </div>
    </div>
  );
}
