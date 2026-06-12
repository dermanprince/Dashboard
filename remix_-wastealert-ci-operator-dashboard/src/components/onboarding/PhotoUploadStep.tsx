import React, { useRef } from 'react';
import { Camera, Image, Trash2, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Building2, Briefcase, ListTodo } from 'lucide-react';
import { OnboardingForm } from '../../hooks/useOnboarding';

interface PhotoUploadStepProps {
  formData: OnboardingForm;
  errors: Partial<Record<keyof OnboardingForm, string>>;
  onChange: <K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) => void;
  goToStep: (step: number) => void;
}

export default function PhotoUploadStep({ formData, errors, onChange, goToStep }: PhotoUploadStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('photoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    onChange('photoUrl', '');
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleSimulateCamera = () => {
    // Generate a beautiful avatar placeholder for demo
    const mockAvatars = [
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=60"
    ];
    const chosen = mockAvatars[Math.floor(Math.random() * mockAvatars.length)];
    onChange('photoUrl', chosen);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Vérification & Finalisation</h2>
        <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
          Ajoutez votre photo de profil professionnelle et confirmez l'exactitude de vos coordonnées pour initialiser votre espace.
        </p>
      </div>

      {/* Profil Photo Area */}
      <div className="flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-100 rounded-2xl relative select-none">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3">Photo de profil</label>
        
        <div className="relative group">
          {formData.photoUrl ? (
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#2E7D32]/80 shadow-md relative">
              <img 
                src={formData.photoUrl} 
                alt="Profile Avatar Preview" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div className="w-28 h-28 rounded-full border-3 border-dashed border-slate-350 bg-slate-100 flex flex-col items-center justify-center text-slate-400 group-hover:border-[#2E7D32] transition">
              <Camera className="w-8 h-8 stroke-[1.5]" />
              <span className="text-[10px] font-bold mt-1.5 uppercase">Aucune photo</span>
            </div>
          )}
        </div>

        {/* Input trigger */}
        <input 
          type="file" 
          ref={fileInputRef} 
          accept="image/*" 
          onChange={handleFileChange} 
          className="hidden" 
          id="onboard-file-input"
        />

        {/* Action button rows */}
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          <button
            type="button"
            onClick={handleSimulateCamera}
            className="px-3 py-1.5 bg-slate-200 hover:bg-[#E8F5E9] hover:text-[#2E7D32] text-slate-700 font-bold rounded-lg text-xs transition"
          >
            📸 Simuler Caméra
          </button>
          
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5"
          >
            <Image className="w-3.5 h-3.5" />
            Importer galerie
          </button>

          {formData.photoUrl && (
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="p-1 px-2.5 bg-rose-50 text-rose-650 hover:bg-rose-100 rounded-lg text-xs font-black flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Effacer
            </button>
          )}
        </div>
      </div>

      {/* Recap Slate Grid */}
      <div className="border border-slate-100 bg-white shadow-xs rounded-xl p-5 space-y-4">
        <h3 className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-2 border-b border-slate-105 pb-2">
          <ListTodo className="w-4 h-4 text-[#2E7D32]" />
          <span>Vérifiez vos coordonnées</span>
        </h3>

        {/* Personal Recap */}
        <div className="grid grid-cols-[1fr_auto] gap-2 items-start bg-slate-50/70 p-3 rounded-lg border border-slate-101 text-xs">
          <div>
            <span className="font-bold text-slate-800 uppercase block tracking-wide mb-1.5 text-[10px]">Identité personnelle</span>
            <div className="space-y-1 font-semibold text-slate-600">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" /> {formData.firstName} {formData.lastName}</span>
              <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-slate-500" /> {formData.phone}</span>
              <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {formData.city}, {formData.country}</span>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => goToStep(1)} 
            className="text-[11px] font-bold text-[#2E7D32] hover:underline"
          >
            Modifier
          </button>
        </div>

        {/* Professional Recap */}
        <div className="grid grid-cols-[1fr_auto] gap-2 items-start bg-slate-50/70 p-3 rounded-lg border border-slate-101 text-xs">
          <div>
            <span className="font-bold text-slate-800 uppercase block tracking-wide mb-1.5 text-[10px]">Habilitation professionnelle</span>
            <div className="space-y-1 font-semibold text-slate-600">
              <span className="flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-[#2E7D32]" /> {formData.company} ({formData.companyType})</span>
              <span className="flex items-center gap-2"><Briefcase className="w-3.5 h-3.5 text-slate-500" /> {formData.position}</span>
              <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-500" /> Communes : {formData.zones.join(', ') || 'Aucune commune sélectionnée'}</span>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => goToStep(2)} 
            className="text-[11px] font-bold text-[#2E7D32] hover:underline"
          >
            Modifier
          </button>
        </div>
      </div>

      {/* Preferences checkboxes Toggles */}
      <div className="p-4 border border-[#81C784]/20 rounded-xl bg-[#E8F5E9]/30 space-y-3.5 text-xs">
        <span className="font-black text-slate-700 uppercase tracking-widest text-[10px] block">Préférences d'alerte</span>
        
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input 
            type="checkbox" 
            checked={formData.emailNotifications}
            onChange={(e) => onChange('emailNotifications', e.target.checked)}
            className="w-4 h-4 accent-[#2E7D32] rounded cursor-pointer"
          />
          <span className="font-semibold text-slate-700">Recevoir les notifications et rapports de collecte par email</span>
        </label>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input 
            type="checkbox" 
            checked={formData.smsNotifications}
            onChange={(e) => onChange('smsNotifications', e.target.checked)}
            className="w-4 h-4 accent-[#2E7D32] rounded cursor-pointer"
          />
          <span className="font-semibold text-slate-700">Activer le dispatch urgent par SMS (+225)</span>
        </label>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input 
            type="checkbox" 
            checked={formData.newsletter}
            onChange={(e) => onChange('newsletter', e.target.checked)}
            className="w-4 h-4 accent-[#2E7D32] rounded cursor-pointer"
          />
          <span className="font-semibold text-slate-700">Newsletter métropolitaine d'assainissement WasteAlert</span>
        </label>

        {/* Required Confirmation Box */}
        <div className="border-t border-[#81C784]/20 pt-3.5 mt-2">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={formData.termsAccepted}
              onChange={(e) => onChange('termsAccepted', e.target.checked)}
              className="w-4 h-4 mt-0.5 accent-[#2E7D32] rounded cursor-pointer"
              required
            />
            <span className="font-bold text-slate-800 leading-tight">
              Je certifie sous serment que toutes les informations professionnelles communiquées ci-dessus sont exactes et correspondent à ma carte professionnelle. <span className="text-rose-500">*</span>
            </span>
          </label>
          {errors.termsAccepted && (
            <p className="text-xs text-rose-600 mt-1.5 font-bold">{errors.termsAccepted}</p>
          )}
        </div>
      </div>
    </div>
  );
}
