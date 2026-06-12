import React from 'react';
import { User, Phone, MapPin, Calendar, Globe } from 'lucide-react';
import { OnboardingForm } from '../../hooks/useOnboarding';

interface PersonalInfoStepProps {
  formData: OnboardingForm;
  errors: Partial<Record<keyof OnboardingForm, string>>;
  onChange: <K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) => void;
}

const ABIDJAN_COMMUNES = ["Cocody", "Marcory", "Yopougon", "Abobo", "Plateau", "Treichville", "Adjamé", "Koumassi", "Port-Bouët", "Attécoubé"];

export default function PersonalInfoStep({ formData, errors, onChange }: PersonalInfoStepProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title block */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Parlez-nous de vous</h2>
        <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
          Ces informations vous permettront de personnaliser votre expérience et d'éditer vos rapports de collecte officiels d'Abidjan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
        {/* Prénom */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-firstname">
            Prénom <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-firstname"
              type="text"
              required
              placeholder="Ex: Jean"
              value={formData.firstName}
              onChange={(e) => onChange('firstName', e.target.value)}
              className={`
                w-full pl-10.5 pr-4 py-3 bg-slate-50 border rounded-xl text-sm font-semibold text-slate-800
                focus:outline-none focus:ring-1 focus:bg-white placeholder:text-slate-400
                ${errors.firstName ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-[#2E7D32]'}
              `}
            />
          </div>
          {errors.firstName && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{errors.firstName}</p>
          )}
        </div>

        {/* Nom */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-lastname">
            Nom de famille <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-lastname"
              type="text"
              required
              placeholder="Ex: Dupont"
              value={formData.lastName}
              onChange={(e) => onChange('lastName', e.target.value)}
              className={`
                w-full pl-10.5 pr-4 py-3 bg-slate-50 border rounded-xl text-sm font-semibold text-slate-800
                focus:outline-none focus:ring-1 focus:bg-white placeholder:text-slate-400
                ${errors.lastName ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-[#2E7D32]'}
              `}
            />
          </div>
          {errors.lastName && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{errors.lastName}</p>
          )}
        </div>

        {/* Téléphone professionnel */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-phone">
            Téléphone pro <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-phone"
              type="tel"
              required
              placeholder="Ex: +225 07 12 34 56 78"
              value={formData.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              className={`
                w-full pl-10.5 pr-4 py-3 bg-slate-50 border rounded-xl text-sm font-semibold text-slate-800
                focus:outline-none focus:ring-1 focus:bg-white placeholder:text-slate-400
                ${errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-[#2E7D32]'}
              `}
            />
          </div>
          {errors.phone && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{errors.phone}</p>
          )}
        </div>

        {/* Date de naissance */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-dob">
            Date de naissance
          </label>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-dob"
              type="date"
              value={formData.dob}
              onChange={(e) => onChange('dob', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            />
          </div>
        </div>

        {/* Genre optionel */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" id="onb-gender-label">
            Genre
          </label>
          <select
            aria-labelledby="onb-gender-label"
            value={formData.gender}
            onChange={(e) => onChange('gender', e.target.value)}
            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
          >
            <option value="">Sélectionner</option>
            <option value="Homme">Homme</option>
            <option value="Femme">Femme</option>
            <option value="Autre">Autre</option>
            <option value="Préfère ne pas dire">Préfère ne pas dire</option>
          </select>
        </div>

        {/* Ville (Commune) */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-city">
            Commune d'Abidjan / Ville <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <MapPin className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <select
              id="onb-city"
              value={formData.city}
              onChange={(e) => onChange('city', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            >
              {ABIDJAN_COMMUNES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
              <option value="Autre">Autre ville de Côte d'Ivoire</option>
            </select>
          </div>
        </div>

        {/* Pays */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-country">
            Pays <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Globe className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <select
              id="onb-country"
              value={formData.country}
              onChange={(e) => onChange('country', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            >
              <option value="Côte d'Ivoire">Côte d'Ivoire (CI)</option>
              <option value="Sénégal">Sénégal</option>
              <option value="Mali">Mali</option>
              <option value="Burkina Faso">Burkina Faso</option>
            </select>
          </div>
        </div>

        {/* Adresse */}
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-address">
            Adresse physique
          </label>
          <input
            id="onb-address"
            type="text"
            placeholder="Ex: Riviera 3, Rue des Ministres, Villa 14"
            value={formData.address}
            onChange={(e) => onChange('address', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white placeholder:text-slate-400"
          />
        </div>
      </div>
    </div>
  );
}
