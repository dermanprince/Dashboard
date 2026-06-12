import React from 'react';
import { motion } from 'motion/react';
import LoginForm from './LoginForm';
import { Leaf, Building2, Users2, TrendingUp } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col md:flex-row font-sans text-[#212121] select-none overflow-x-hidden">
      
      {/* =======================================================================
          PARTIE GAUCHE (50% de l'écran sur desktop, adapté sur mobile)
          ======================================================================= */}
      <div 
        className="
          w-full md:w-1/2 min-h-screen relative flex flex-col justify-between 
          p-6 md:p-12 lg:p-[60px] text-white overflow-hidden
          bg-gradient-to-br from-[#2E7D32] to-[#1B5E20]
        "
        style={{ backgroundImage: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)' }}
      >
        {/* Background Decorative Grid - subtle but visible */}
        <div className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* 1. LOGO WASTEALERT CI (en haut) */}
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
            <Leaf className="w-7 h-7 md:w-10 md:h-10 text-white animate-pulse" strokeWidth={1.8} />
          </div>
          <div>
            <span className="text-xl md:text-2xl font-black tracking-tight block text-white leading-none">
              WasteAlert CI
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-widest text-[#81C784] uppercase mt-1 block">
              District Autonome d'Abidjan
            </span>
          </div>
        </div>

        {/* 2. ILLUSTRATION CENTRALE & TEXTES ACCROCHEURS */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 md:py-12">
          {/* Grande illustration vectorielle de camion de collecte stylisé */}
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
            {/* Silhouetted skyline of Abidjan (Le Plateau core buildings) */}
            <svg 
              className="absolute bottom-4 left-6 right-6 h-[100px] opacity-25 text-[#E8F5E9]" 
              viewBox="0 0 400 100" 
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Pont Henri Konan Bédié curve */}
              <path d="M 0 95 Q 120 70 240 70 T 400 95 L 400 100 L 0 100 Z" opacity="0.3" />
              {/* Plateau Towers */}
              <rect x="30" y="40" width="18" height="60" rx="1" />
              <rect x="52" y="20" width="22" height="80" rx="1" />
              <rect x="78" y="55" width="16" height="45" rx="1" />
              {/* Hotel Ivoire tower shape */}
              <rect x="180" y="30" width="24" height="70" rx="1" />
              <polygon points="180,30 192,15 204,30" />
              {/* Mosque cupola & Cathedral columns */}
              <rect x="290" y="45" width="8" height="55" />
              <circle cx="294" cy="40" r="6" />
              <rect x="320" y="10" width="12" height="90" rx="1" />
              <rect x="336" y="35" width="20" height="65" rx="1" />
              {/* Ground base */}
              <rect x="0" y="95" width="400" height="5" />
            </svg>

            {/* Clean stylized SVG of modern waste truck in flat design green and white */}
            <svg 
              className="w-full h-full max-w-[340px] z-10 filter drop-shadow-2xl" 
              viewBox="0 0 340 180" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Road shadow */}
              <ellipse cx="170" cy="155" rx="130" ry="8" fill="#1B5E20" opacity="0.4" />
              
              {/* Floating green leaves */}
              <path d="M 50 40 Q 60 25 75 40 T 100 40 Q 80 55 50 40 Z" fill="#81C784" opacity="0.8" />
              <path d="M 290 80 Q 298 68 310 80 T 325 80 Q 312 92 290 80 Z" fill="#E8F5E9" opacity="0.9" />

              {/* Truck Cabin (Front, white and green accents) */}
              <rect x="220" y="70" width="65" height="65" rx="6" fill="#FFFFFF" />
              <rect x="245" y="75" width="40" height="30" rx="4" fill="#212121" /> {/* Windshield */}
              <rect x="225" y="85" width="15" height="20" rx="2" fill="#2E7D32" opacity="0.8" /> {/* Side door decal */}
              <circle cx="280" cy="110" r="4" fill="#FBBC05" /> {/* Front headlamp */}
              <rect x="215" y="100" width="8" height="25" fill="#E0E0E0" /> {/* Grill joint */}

              {/* Truck Body / Container (Back, forest-green) */}
              <path d="M 55 60 L 220 60 L 220 135 L 75 135 L 55 110 Z" fill="#2E7D32" />
              <rect x="80" y="55" width="120" height="8" rx="2" fill="#1B5E20" /> {/* Support rail */}
              
              {/* Recycling White Logo Symbol on the truck cargo */}
              <path 
                d="M 125 90 L 135 73 L 145 90 Z M 132 98 L 148 98 L 140 112 Z M 148 83 L 158 100 L 138 100 Z" 
                stroke="#FFFFFF" 
                strokeWidth="2.5" 
                strokeLinejoin="round" 
                className="animate-pulse"
                opacity="0.9"
              />

              {/* Rear mechanism (Ejection slider) */}
              <path d="M 45 75 L 56 75 L 56 125 L 35 115 Z" fill="#E0E0E0" />
              <circle cx="45" cy="95" r="3" fill="#757575" />

              {/* Wheels */}
              <circle cx="100" cy="145" r="18" fill="#212121" />
              <circle cx="100" cy="145" r="8" fill="#E0E0E0" />
              <circle cx="185" cy="145" r="18" fill="#212121" />
              <circle cx="185" cy="145" r="8" fill="#E0E0E0" />
              <circle cx="255" cy="145" r="18" fill="#212121" />
              <circle cx="255" cy="145" r="8" fill="#E0E0E0" />
              
              {/* Front Orange alert light */}
              <rect x="260" y="66" width="8" height="5" rx="1" fill="#F57C00" />
            </svg>
          </motion.div>

          {/* 3. TITRE ACCROCHEUR */}
          <h2 className="text-[28px] md:text-[32px] font-bold text-white mt-8 text-center leading-tight">
            Espace Opérateur
          </h2>

          {/* 4. SOUS-TITRE */}
          <p className="text-[14px] md:text-[16px] font-normal text-white/90 mt-3 text-center max-w-[400px] leading-relaxed">
            Gerez votre flotte de collecte en temps réel pour une Abidjan plus propre.
          </p>
        </div>

        {/* 5. STATISTIQUES DE CONFIANCE (en bas) */}
        <div className="relative z-10 border-t border-white/10 pt-6 mt-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                <Building2 className="w-5 h-5 text-[#81C784]" />
              </div>
              <div className="text-left">
                <div className="text-[24.5px] md:text-[28px] font-bold leading-none text-white">15+</div>
                <div className="text-[11px] md:text-[12px] text-white/80 font-normal mt-0.5 whitespace-nowrap">
                  Opérateurs partenaires
                </div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                <Users2 className="w-5 h-5 text-[#81C784]" />
              </div>
              <div className="text-left">
                <div className="text-[24.5px] md:text-[28px] font-bold leading-none text-white">12K+</div>
                <div className="text-[11px] md:text-[12px] text-white/80 font-normal mt-0.5 whitespace-nowrap">
                  Ménages servis
                </div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                <TrendingUp className="w-5 h-5 text-[#81C784]" />
              </div>
              <div className="text-left">
                <div className="text-[24.5px] md:text-[28px] font-bold leading-none text-white">35%</div>
                <div className="text-[11px] md:text-[12px] text-white/80 font-normal mt-0.5 whitespace-nowrap">
                  Réduction des brûlages
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* =======================================================================
          PARTIE DROITE (50% de l'écran on desktop, centered blanc bg)
          ======================================================================= */}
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
          <LoginForm onSuccess={onLoginSuccess} />
        </motion.div>
      </div>

    </div>
  );
}
