import React from 'react';
import LoginPage from '../components/auth/LoginPage';

interface LoginPageWrapperProps {
  onLoginSuccess: () => void;
  onNavigateToSignup: () => void;
}

export default function LoginPageWrapper({ onLoginSuccess, onNavigateToSignup }: LoginPageWrapperProps) {
  return (
    <div className="relative">
      <LoginPage onLoginSuccess={onLoginSuccess} />
      
      {/* Overlay switch to capture bottom toggle and override it if they click Signup */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-3/4 md:-translate-x-1/2 text-center text-sm font-semibold text-slate-505 z-30 pointer-events-auto bg-transparent">
        <span className="text-slate-500">Pas encore de compte ?</span>{' '}
        <button
          onClick={onNavigateToSignup}
          className="text-[#2E7D32] hover:underline font-extrabold cursor-pointer ml-1"
        >
          Créer un compte
        </button>
      </div>
    </div>
  );
}
