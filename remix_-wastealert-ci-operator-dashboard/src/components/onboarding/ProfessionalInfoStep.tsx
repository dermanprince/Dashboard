import React, { useState } from 'react';
import { Building2, Briefcase, Network, Users, Calendar, Hash, Check } from 'lucide-react';
import { OnboardingForm } from '../../hooks/useOnboarding';

interface ProfessionalInfoStepProps {
  formData: OnboardingForm;
  errors: Partial<Record<keyof OnboardingForm, string>>;
  onChange: <K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) => void;
}

const AVAILABLE_ZONES = [
  "Cocody", "Marcory", "Yopougon", "Abobo", "Plateau", 
  "Treichville", "Adjamé", "Koumassi", "Port-Bouët", "Zone Industrielle"
];

const COMPANY_TYPES = [
  "Opérateur de collecte (ex: ECO Eburnie, ECOTI-SA)",
  "Pré-collecteur agréé d'Abidjan",
  "Coopérative de recyclage communale",
  "Régie Autonome Métropolitaine",
  "Autre structure environnementale"
];

const POSITIONS = [
  "Chef de Projet Opération",
  "Directeur Opérationnel",
  "Dispatcher Général",
  "Responsable de Zone",
  "Coordonnateur ESG / Rapports",
  "Superviseur Collecte Municipale",
  "Autre"
];

export default function ProfessionalInfoStep({ formData, errors, onChange }: ProfessionalInfoStepProps) {
  const [showZonesDropdown, setShowZonesDropdown] = useState(false);

  const toggleZone = (zone: string) => {
    const currentZones = formData.zones || [];
    let updated: string[];
    if (currentZones.includes(zone)) {
      updated = currentZones.filter(z => z !== zone);
    } else {
      updated = [...currentZones, zone];
    }
    onChange('zones', updated);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Votre activité professionnelle</h2>
        <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
          Renseignez vos habilitations et zones d'opération pour calibrer les alertes intelligentes de votre flotte de camions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3">
        {/* Entreprise */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-company">
            Nom de l'entreprise / Opérateur <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Building2 className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-company"
              type="text"
              required
              placeholder="Ex: ECO Eburnie, ECOTI-SA, etc."
              value={formData.company}
              onChange={(e) => onChange('company', e.target.value)}
              className={`
                w-full pl-10.5 pr-4 py-3 bg-slate-50 border rounded-xl text-sm font-semibold text-slate-800
                focus:outline-none focus:ring-1 focus:bg-white placeholder:text-slate-400
                ${errors.company ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-[#2E7D32]'}
              `}
            />
          </div>
          {errors.company && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{errors.company}</p>
          )}
        </div>

        {/* Type d'entreprise */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-company-type">
            Type de structure <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Network className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <select
              id="onb-company-type"
              value={formData.companyType}
              onChange={(e) => onChange('companyType', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-750 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            >
              {COMPANY_TYPES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Fonction */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" id="onb-position-label">
            Votre fonction / Poste <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Briefcase className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <select
              aria-labelledby="onb-position-label"
              value={formData.position}
              onChange={(e) => onChange('position', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-750 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            >
              {POSITIONS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Département */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-department">
            Département interne
          </label>
          <select
            id="onb-department"
            value={formData.department}
            onChange={(e) => onChange('department', e.target.value)}
            className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-750 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
          >
            <option value="Opérations">Opérations & Flotte</option>
            <option value="Logistique">Logistique & Planification</option>
            <option value="ESG">Environnement & Rapports</option>
            <option value="Direction Générale">Direction Générale</option>
            <option value="Ressources Humaines">Ressources Humaines</option>
          </select>
        </div>

        {/* Date de prise de fonction */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-start-date">
            Date d'entrée en fonction
          </label>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-start-date"
              type="date"
              value={formData.startDate}
              onChange={(e) => onChange('startDate', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            />
          </div>
        </div>

        {/* Numéro d'employé */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="onb-employee-number">
            Numéro de carte professionnelle ou Matricule
          </label>
          <div className="relative">
            <Hash className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <input
              id="onb-employee-number"
              type="text"
              placeholder="Ex: OP-2026-8809"
              value={formData.employeeNumber}
              onChange={(e) => onChange('employeeNumber', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Zones de responsabilité - Pleine Largeur */}
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" id="onb-zones-label">
            Zones communales de responsabilité <span className="text-rose-500">*</span>
          </label>
          
          <div className="relative">
            {/* Display Box / Trigger */}
            <button
              type="button"
              aria-labelledby="onb-zones-label"
              onClick={() => setShowZonesDropdown(!showZonesDropdown)}
              className={`
                w-full min-h-[48px] px-3.5 py-2.5 bg-slate-50 border rounded-xl text-left text-sm font-semibold text-slate-700
                flex flex-wrap gap-1.5 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white
                ${errors.zones ? 'border-rose-500' : 'border-slate-200'}
              `}
            >
              {formData.zones.length === 0 ? (
                <span className="text-slate-400 font-normal">Cliquer pour attribuer des communes</span>
              ) : (
                formData.zones.map(z => (
                  <span 
                    key={z} 
                    className="inline-flex items-center gap-1 bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold px-2 py-0.5 rounded-lg border border-[#81C784]/30"
                  >
                    {z}
                    <span 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleZone(z);
                      }}
                      className="hover:bg-[#81C784]/30 w-3.5 h-3.5 rounded-full flex items-center justify-center cursor-pointer font-black select-none text-[10px]"
                    >
                      ×
                    </span>
                  </span>
                ))
              )}
            </button>

            {/* Dropdown Options */}
            {showZonesDropdown && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-20 max-h-56 overflow-y-auto p-2" id="onb-zones-dropdown">
                {AVAILABLE_ZONES.map(z => {
                  const isChecked = formData.zones.includes(z);
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => toggleZone(z)}
                      className={`
                        w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-bold text-left transition-colors
                        ${isChecked ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'text-slate-700 hover:bg-slate-50'}
                      `}
                    >
                      <span>{z}</span>
                      {isChecked && <Check className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {errors.zones && (
            <p className="text-xs text-rose-600 mt-1.5 font-medium">{errors.zones}</p>
          )}
        </div>

        {/* Taille de l'équipe */}
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" id="onb-teamsize-label">
            Taille de votre équipe supervisée
          </label>
          <div className="relative">
            <Users className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
            <select
              aria-labelledby="onb-teamsize-label"
              value={formData.teamSize}
              onChange={(e) => onChange('teamSize', e.target.value)}
              className="w-full pl-10.5 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-750 focus:outline-none focus:ring-1 focus:ring-[#2E7D32] focus:bg-white"
            >
              <option value="1-5 personnes">Petite équipe (1 à 5 agents)</option>
              <option value="6-15 personnes">Moyenne équipe (6 à 15 agents)</option>
              <option value="16-30 personnes">Grande équipe (16 à 30 agents)</option>
              <option value="31-50 personnes">Régie lourde (31 à 50 agents)</option>
              <option value="Plus de 50">District national (Plus de 50 agents)</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
}
