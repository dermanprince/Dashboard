import React, { useRef, useState } from 'react';
import { Camera, Calendar, Mail, Building, Plus, Check, Star, Users, Truck } from 'lucide-react';
import { UserOnboardingData } from '../../lib/storage';
import { toast } from '../../hooks/useToast';
import { formatBytes } from '../../lib/formatters';

interface IdentityCardProps {
  user: UserOnboardingData;
  initials: string;
  onPhotoChange: (newPhotoUrl: string) => void;
}

export default function IdentityCard({ user, initials, onPhotoChange }: IdentityCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    if (!file.type.startsWith('image/')) {
      toast.error("Veuillez sélectionner uniquement des images.");
      return;
    }

    // Validate size (< 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error(`Fichier trop volumineux. Taille max: 5 MB (votre fichier: ${formatBytes(file.size)})`);
      return;
    }

    // Read and preview
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
        onPhotoChange(reader.result);
        toast.success("Photo de profil mise à jour localement ! Cliquez sur Enregistrer en haut pour valider définitivement.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-10 shadow-xs border border-slate-100 flex flex-col lg:flex-row gap-8 items-center justify-between transition-all"
      id="profile-identity-card"
    >
      {/* ZONE 1: Profile image or initials + upload mechanism */}
      <div className="flex flex-col items-center gap-3.5 shrink-0 select-none">
        <div className="relative group/avatar">
          <div 
            className="w-30 h-30 rounded-full border-4 border-emerald-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] shadow-md transition-transform duration-300 hover:scale-[1.02]"
            id="avatar-circle-display"
          >
            {photoPreview || user.photoUrl ? (
              <img 
                src={photoPreview || user.photoUrl} 
                alt={`${user.firstName} ${user.lastName}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="text-white text-4xl font-extrabold tracking-tight select-all">
                {initials}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleTriggerUpload}
            className="absolute bottom-1 right-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-2 border-2 border-white shadow-lg cursor-pointer transition hover:scale-110 active:scale-95"
            title="Changer la photo de profil"
            aria-label="Changer la photo de profil (formats acceptés: images, max 5 Mo)"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        {/* Hidden internal HTML file selector */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="hidden"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={handleTriggerUpload}
          className="text-[11px] font-bold text-[#2E7D32] hover:text-emerald-800 hover:underline flex items-center gap-1 cursor-pointer"
        >
          Changer la photo
        </button>
      </div>

      {/* ZONE 2: Middle Profile detailed specifications */}
      <div className="flex-1 text-center lg:text-left space-y-3 lg:pr-8 min-w-0">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none break-words select-all">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-[#2E7D32] font-bold text-sm sm:text-base mt-1.5 select-all">
            {user.position || "Chef de Projet Opération"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap items-center lg:items-start xl:items-center gap-x-4 gap-y-2 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5 select-all">
            <Building className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{user.company || "ECO Eburnie"}</span>
          </div>
          <div className="hidden sm:inline lg:hidden xl:inline text-slate-250">•</div>
          <div className="flex items-center gap-1.5 select-all">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate max-w-[200px]">{user.email}</span>
          </div>
          <div className="hidden sm:inline lg:hidden xl:inline text-slate-250">•</div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Membre depuis Janvier 2024</span>
          </div>
        </div>

        {/* Action checks and active badges */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1.5 select-none animate-fadeIn">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-[#2E7D32] text-[10px] font-bold border border-emerald-100">
            🟢 Actif
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-[#1976D2] text-[10px] font-bold border border-blue-100">
            <Check className="w-3 h-3 stroke-[3px]" /> Compte vérifié
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50/50 text-[#F57C00] text-[10px] font-bold border border-amber-100">
            🔐 2FA activée
          </span>
        </div>
      </div>

      {/* ZONE 3: Right Side key operational stats grids */}
      <div className="w-full lg:w-72 xl:w-80 shrink-0 select-none">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0 lg:pl-6 xl:pl-8">
          
          {/* Stat Cell 1: Duration in business */}
          <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col items-center text-center transition">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center mb-1.5">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-lg font-extrabold text-slate-900 leading-none">6 mois</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Dans l'entreprise</span>
          </div>

          {/* Stat Cell 2: Supervised team depth */}
          <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col items-center text-center transition">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-[#1976D2] flex items-center justify-center mb-1.5">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-lg font-extrabold text-slate-900 leading-none">12</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Équipe supervisée</span>
          </div>

          {/* Stat Cell 3: Number of rounds managed */}
          <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col items-center text-center transition">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-[#F57C00] flex items-center justify-center mb-1.5">
              <Truck className="w-4 h-4" />
            </div>
            <span className="text-lg font-extrabold text-slate-900 leading-none">847</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Tournées gérées</span>
          </div>

          {/* Stat Cell 4: Customer satisfaction index */}
          <div className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col items-center text-center transition">
            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mb-1.5">
              <Star className="w-4 h-4 fill-purple-700/25" />
            </div>
            <span className="text-lg font-extrabold text-slate-900 leading-none">98%</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Satisfaction</span>
          </div>

        </div>
      </div>

    </div>
  );
}
