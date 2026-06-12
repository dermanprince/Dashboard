import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLogin } from '../../hooks/useLogin';
import InputField from './InputField';
import PasswordField from './PasswordField';
import SocialLoginButton from './SocialLoginButton';
import SecurityInfo from './SecurityInfo';
import { ArrowRight, AlertTriangle, Loader2, UserCheck, ShieldCheck, ArrowLeft, Send } from 'lucide-react';

interface LoginFormProps {
  onSuccess: () => void;
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const {
    email,
    setEmail,
    emailError,
    emailValid,
    password,
    setPassword,
    passwordError,
    passwordValid,
    
    firstName,
    setFirstName,
    firstNameError,
    firstNameValid,
    lastName,
    setLastName,
    lastNameError,
    lastNameValid,
    phone,
    setPhone,
    phoneError,
    phoneValid,
    company,
    setCompany,
    companyError,
    companyValid,
    role,
    setRole,
    roleError,
    roleValid,
    
    rememberMe,
    setRememberMe,
    isLoading,
    errorMessage,
    isLocked,
    lockTimeRemaining,
    isRequestSuccess,
    setIsRequestSuccess,
    
    handleSubmit,
    handleRegisterSubmit,
    handleGoogleLogin,
    validateEmailOnBlur,
    validatePasswordOnBlur,
    validateFirstNameOnBlur,
    validateLastNameOnBlur,
    validatePhoneOnBlur,
    validateCompanyOnBlur,
    validateRoleOnBlur,
    setErrorMessage
  } = useLogin();

  // Validations checklist
  const isLoginValid = email && password && !emailError && !passwordError && emailValid && passwordValid;
  const isRegisterValid = 
    firstName && lastName && email && phone && company && role && password &&
    !firstNameError && !lastNameError && !emailError && !phoneError && !companyError && !roleError && !passwordError &&
    firstNameValid && lastNameValid && emailValid && phoneValid && companyValid && roleValid && passwordValid;

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Procédure de récupération de mot de passe opérée. Un email de réinitialisation sera envoyé après validation de la régie WasteAlert CI.");
  };

  const shakeAnimation = {
    shake: {
      x: [0, -10, 10, -10, 10, -5, 5, 0],
      transition: { duration: 0.5 }
    }
  };

  // If successfully requested access, show a beautiful localized feedback screen
  if (isRequestSuccess) {
    return (
      <div className="w-full max-w-[420px] mx-auto text-center py-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="w-20 h-20 bg-[#E8F5E9] border-2 border-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md"
        >
          <UserCheck className="w-10 h-10 text-[#2E7D32]" />
        </motion.div>

        <h1 className="text-2xl font-bold text-[#212121] leading-tight mb-3">
          Demande reçue !
        </h1>
        <p className="text-sm font-normal text-[#757575] leading-relaxed mb-6">
          Merci, <strong>{firstName} {lastName}</strong>. Votre demande d'inscription en tant que <strong>{role}</strong> chez <strong>{company}</strong> a été enregistrée avec succès.
        </p>

        <div className="bg-[#E8F5E9] rounded-xl p-5 text-left border border-[#81C784]/30 space-y-3.5 mb-8">
          <div className="flex gap-2 text-xs font-semibold text-[#1B5E20] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Processus d'approbation B2B</span>
          </div>
          <p className="text-xs text-[#212121] leading-relaxed">
            La régie municipale <strong>WasteAlert CI</strong> district d'Abidjan procède actuellement à la vérification de vos accréditations professionnelles.
          </p>
          <p className="text-xs text-[#757575] leading-relaxed">
            Un email contenant vos accès définitifs vous sera transmis à l'adresse <strong className="text-[#212121]">{email}</strong> d'ici 24 heures après confirmation de votre direction régionale.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsRequestSuccess(false);
            setIsRegisterMode(false);
          }}
          className="
            inline-flex items-center gap-2 text-sm font-semibold text-[#2E7D32] hover:text-[#1B5E20]
            hover:underline transition-all focus:outline-none
          "
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retourner à l'écran de connexion</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] mx-auto">
      
      {/* 1. HEADER DU FORMULAIRE */}
      <div className="text-left mb-6">
        <h1 className="text-[32px] font-bold text-[#212121] leading-tight mb-2">
          {isRegisterMode ? "Demander un accès" : "Connexion"}
        </h1>
        <p className="text-[16px] font-normal text-[#757575] leading-snug">
          {isRegisterMode 
            ? "Formulaire d'habilitation - Chef de projet & Opérateur" 
            : "Accédez à votre dashboard opérateur"}
        </p>
      </div>

      {/* GESTION DES ERREURS DE CONNEXION */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div 
            variants={shakeAnimation}
            animate="shake"
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 flex items-start gap-3 p-4 bg-[#FFEBEE] border-l-4 border-l-[#D32F2F] rounded-r-lg text-sm text-[#D32F2F]"
            role="alert"
          >
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-[#D32F2F] mt-0.5" />
            <div className="flex-1">
              <span className="font-semibold block">Erreur de saisie ou d'accès</span>
              <span className="font-normal text-xs leading-relaxed">
                {isLocked 
                  ? `Compte temporairement bloqué. Réessayez dans ${lockTimeRemaining} secondes.` 
                  : errorMessage}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FORMULAIRE DE CONNEXION */}
      {!isRegisterMode ? (
        <form 
          onSubmit={(e) => handleSubmit(e, onSuccess)} 
          className="space-y-4"
          noValidate
        >
          {/* CHAMP EMAIL */}
          <div>
            <InputField
              label="Adresse email professionnelle"
              id="login-email"
              type="email"
              placeholder="exemple@entreprise.ci"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={validateEmailOnBlur}
              error={emailError}
              isValid={emailValid && !emailError}
              disabled={isLoading || isLocked}
              icon="mail"
            />
          </div>

          {/* CHAMP MOT DE PASSE */}
          <div>
            <PasswordField
              label="Mot de passe"
              id="login-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={validatePasswordOnBlur}
              error={passwordError}
              isValid={passwordValid && !passwordError}
              disabled={isLoading || isLocked}
            />
          </div>

          {/* OPTIONS RAPIDES */}
          <div className="flex items-center justify-between text-sm mt-4">
            <label className="flex items-center gap-2 cursor-pointer select-none group text-[#757575]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading || isLocked}
                className="
                  w-4 h-4 rounded border-[#E0E0E0] text-[#2E7D32] 
                  focus:ring-[#2E7D32]/20 focus:ring-offset-0 
                  cursor-pointer transition-colors accent-[#2E7D32]
                "
              />
              <span className="text-sm group-hover:text-[#212121] transition-colors">
                Se souvenir de moi
              </span>
            </label>

            <a
              href="#forgot-password"
              onClick={handleForgotPassword}
              className="text-sm font-medium text-[#2E7D32] hover:underline transition-all"
            >
              Mot de passe oublié ?
            </a>
          </div>

          {/* Guide de connexion test rapide */}
          <div className="bg-[#E8F5E9]/80 p-3.5 rounded-xl border border-[#81C784]/40 text-xs leading-relaxed text-[#1B5E20]">
            <span className="font-bold block mb-1">Accès test rapide :</span>
            <div className="grid grid-cols-[50px_1fr] gap-x-1">
              <span className="opacity-80">Email:</span>
              <code className="font-mono font-bold">dispatcher@ecoeburnie.ci</code>
              <span className="opacity-80">M.P:</span>
              <code className="font-mono font-bold">abidjan2026</code>
            </div>
          </div>

          {/* BOUTON DE CONNEXION PRINCIPAL */}
          <button
            type="submit"
            disabled={!isLoginValid || isLoading || isLocked}
            className="
              w-full h-[52px] bg-[#2E7D32] text-white rounded-lg font-semibold text-[16px]
              hover:bg-[#1B5E20] hover:shadow-md transition-all duration-200 active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#2E7D32] disabled:hover:shadow-none
              flex items-center justify-center gap-2
            "
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Connexion...</span>
              </>
            ) : (
              <>
                <span>Se connecter à mon espace</span>
                <ArrowRight className="w-5 h-5 flex-shrink-0" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* FORMULAIRE DE DEMANDE D'ACCÈS / INSCRIPTION POUR CADRE ET CHEF DE PROJET */
        <form 
          onSubmit={handleRegisterSubmit} 
          className="space-y-3 max-h-[500px] overflow-y-auto pr-1"
          noValidate
        >
          {/* GROUPE PRENOM & NOM */}
          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Prénom"
              id="reg-firstname"
              placeholder="Ex: Jean-Luc"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onBlur={validateFirstNameOnBlur}
              error={firstNameError}
              isValid={firstNameValid && !firstNameError}
              disabled={isLoading}
              icon="user"
            />
            <InputField
              label="Nom de famille"
              id="reg-lastname"
              placeholder="Ex: Kouamé"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              onBlur={validateLastNameOnBlur}
              error={lastNameError}
              isValid={lastNameValid && !lastNameError}
              disabled={isLoading}
              icon="user"
            />
          </div>

          {/* ENTREPRISE / OPÉRATEUR */}
          <InputField
            label="Entreprise de collecte / Opérateur"
            id="reg-company"
            placeholder="Ex: ECO ÉBURNIE, SADEG, etc."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onBlur={validateCompanyOnBlur}
            error={companyError}
            isValid={companyValid && !companyError}
            disabled={isLoading}
            icon="building"
          />

          {/* FONCTION / POSTE */}
          <InputField
            label="Fonction / Poste occupé"
            id="reg-role"
            placeholder="Ex: Chef de projet, Dispatcher national"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            onBlur={validateRoleOnBlur}
            error={roleError}
            isValid={roleValid && !roleError}
            disabled={isLoading}
            icon="briefcase"
          />

          {/* NUMÉRO DE TÉLÉPHONE */}
          <InputField
            label="Téléphone professionnel"
            id="reg-phone"
            placeholder="Ex: +225 07 00 00 00 00"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={validatePhoneOnBlur}
            error={phoneError}
            isValid={phoneValid && !phoneError}
            disabled={isLoading}
            icon="phone"
          />

          {/* EMAIL PROFESSIONNEL */}
          <InputField
            label="Adresse email professionnelle"
            id="reg-email"
            type="email"
            placeholder="jeanluc.kouame@ecoeburnie.ci"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={validateEmailOnBlur}
            error={emailError}
            isValid={emailValid && !emailError}
            disabled={isLoading}
            icon="mail"
          />

          {/* MOT DE PASSE SOUHAITÉ */}
          <PasswordField
            label="Mot de passe souhaité"
            id="reg-password"
            placeholder="8 caractères minimum"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={validatePasswordOnBlur}
            error={passwordError}
            isValid={passwordValid && !passwordError}
            disabled={isLoading}
          />

          {/* BOUTON SOUMETTRE LA DEMANDE D'ACCÈS */}
          <button
            type="submit"
            disabled={!isRegisterValid || isLoading}
            className="
              w-full h-[52px] bg-[#2E7D32] text-white rounded-lg font-semibold text-[16px] mt-4
              hover:bg-[#1B5E20] hover:shadow-md transition-all duration-200 active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#2E7D32] disabled:hover:shadow-none
              flex items-center justify-center gap-2
            "
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Traitement en cours...</span>
              </>
            ) : (
              <>
                <span>Transmettre ma demande d'accès</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}

      {/* SÉPARATEUR (uniquement en mode connexion pour équilibrer, ou optionnel) */}
      {!isRegisterMode && (
        <>
          <div className="relative my-6 animate-fadeIn">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-[#E0E0E0]" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-3 text-[#757575] font-normal">
                ou
              </span>
            </div>
          </div>

          <SocialLoginButton 
            onClick={() => handleGoogleLogin(onSuccess)} 
            disabled={isLoading || isLocked} 
          />
        </>
      )}

      {/* FOOTER DU FORMULAIRE : SWITCH DE MODE */}
      <div className="mt-8 text-center text-sm font-normal text-[#757575]">
        {isRegisterMode ? (
          <>
            <span>Déjà enregistré ?</span>{' '}
            <button 
              type="button"
              onClick={() => {
                setIsRegisterMode(false);
                setErrorMessage('');
              }}
              className="text-[#2E7D32] font-semibold hover:underline bg-transparent border-none cursor-pointer p-0"
            >
              Se connecter
            </button>
          </>
        ) : (
          <>
            <span>Pas encore de compte ?</span>{' '}
            <button 
              type="button"
              onClick={() => {
                setIsRegisterMode(true);
                setErrorMessage('');
              }}
              className="text-[#2E7D32] font-semibold hover:underline bg-transparent border-none cursor-pointer p-0"
            >
              Demander un accès
            </button>
          </>
        )}
      </div>

      {/* INFORMATIONS DE SÉCURITÉ */}
      <SecurityInfo />
    </div>
  );
}
