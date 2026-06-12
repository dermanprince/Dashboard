import React from 'react';
import { motion } from 'motion/react';
import SignupForm from '../components/auth/SignupForm';
import { Leaf, Building2, Users2, TrendingUp } from 'lucide-react';

interface SignupPageProps {
  onSuccess: (email: string) => void;
  onNavigateToLogin: () => void;
}

export default function SignupPage({ onSuccess, onNavigateToLogin }: SignupPageProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col md:flex-row font-sans text-[#212121] select-none overflow-x-hidden" id="signup-page-container">
      
      {/* 50% Left Section Branding */}
      <div 
        className="
          w-full md:w-1/2 min-h-screen relative flex flex-col justify-between 
          p-6 md:p-12 lg:p-[60px] text-white overflow-hidden
          bg-gradient-to-br from-[#2E7D32] to-[#1B5E20]
        "
        style={{ backgroundImage: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)' }}
      >
        <div className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <pattern id="grid-signup" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-signup)" />
          </svg>
        </div>

        {/* LOGO */}
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
            <Leaf className="w-7 h-7 md:w-10 md:h-10 text-white animate-pulse" strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-xl md:text-2xl font-black block text-white leading-none">
              WasteAlert CI
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-widest text-[#81C784] uppercase mt-1 block">
              District Autonome d'Abidjan
            </span>
          </div>
        </div>

        {/* ILLUSTRATION */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 md:py-12">
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [-8, 8, -8] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-full max-w-[400px] h-[260px] md:h-[300px] flex items-center justify-center bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xs p-6 relative shadow-inner"
          >
            <svg 
              className="absolute bottom-4 left-6 right-6 h-[100px] opacity-25 text-[#E8F5E9]" 
              viewBox="0 0 400 100" 
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 0 95 Q 120 70 240 70 T 400 95 L 400 100 L 0 100 Z" opacity="0.3" />
              <rect x="30" y="40" width="18" height="60" rx="1" />
              <rect x="52" y="20" width="22" height="80" rx="1" />
              <rect x="78" y="55" width="16" height="45" rx="1" />
              <rect x="180" y="30" width="24" height="70" rx="1" />
              <polygon points="180,30 192,15 204,30" />
              <rect x="290" y="45" width="8" height="55" />
              <circle cx="294" cy="40" r="6" />
              <rect x="320" y="10" width="12" height="90" rx="1" />
              <rect x="336" y="35" width="20" height="65" rx="1" />
              <rect x="0" y="95" width="400" height="5" />
            </svg>
            
            {/* Eco Recycling Logo on green background */}
            <div className="w-32 h-32 rounded-full bg-white/10 flex items-center justify-center border border-white/20 relative shadow-2xl">
              <Leaf className="w-16 h-16 text-[#81C784] rotate-12" />
              <div className="absolute inset-0 border-3 border-emerald-300 border-dashed rounded-full animate-spin [animation-duration:15s]" />
            </div>
          </motion.div>

          {/* Slogan */}
          <h2 className="text-[28px] md:text-[32px] font-bold text-white mt-8 text-center leading-tight">
            Créer un compte
          </h2>
          <p className="text-[14px] md:text-[16px] font-normal text-white/90 mt-3 text-center max-w-[400px] leading-relaxed">
            Rejoignez ECO Eburnie et déployez votre logistique métropolitaine d'assainissement aujourd'hui.
          </p>
        </div>

        {/* Stats */}
        <div className="relative z-10 border-t border-white/10 pt-6 mt-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-bold">
            <span className="flex items-center gap-2"><Building2 className="w-4 h-4 text-[#81C784]" /> Abidjan, Côte d'Ivoire</span>
            <span className="flex items-center gap-2"><Users2 className="w-4 h-4 text-[#81C784]" /> Opérations certifiées</span>
            <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#81C784]" /> ISO 14001</span>
          </div>
        </div>
      </div>

      {/* 50% Right Section Form wrap */}
      <div 
        className="
          w-full md:w-1/2 min-h-screen bg-white flex items-center justify-center
          p-6 sm:p-12 md:p-16 lg:p-[80px]
        "
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-[420px]"
        >
          {/* Header */}
          <div className="text-left mb-6">
            <h1 className="text-[32px] font-extrabold text-[#212121] leading-tight mb-2">
              Inscription
            </h1>
            <p className="text-[15px] font-semibold text-[#757575] leading-snug">
              Inscrivez votre régie d'assainissement sur WasteAlert
            </p>
          </div>

          <SignupForm onSuccess={onSuccess} onNavigateToLogin={onNavigateToLogin} />
        </motion.div>
      </div>

    </div>
  );
}
