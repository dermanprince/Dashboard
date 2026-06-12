import React from 'react';
import { Briefcase, Building, Layers, ShieldCheck, HelpCircle, Users } from 'lucide-react';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';
import MultiSelect from '../ui/MultiSelect';

interface ProfessionalData {
  company: string;
  companyType: string;
  position: string;
  department: string;
  startDate?: string;
  manager?: string;
  zones: string[];
  teamSize?: string;
}

interface ProfessionalInfoSectionProps {
  data: ProfessionalData;
  onChangeField: (key: string, val: any) => void;
  errors: Record<string, string>;
}

export default function ProfessionalInfoSection({
  data,
  onChangeField,
  errors
}: ProfessionalInfoSectionProps) {
  // Sector communes list in Abidjan
  const communeOptions = [
    'Cocody',
    'Marcory',
    'Yopougon',
    'Abobo',
    'Adjamé',
    'Treichville',
    'Port-Bouët',
    'Plateau',
    'Attécoubé',
    'Koumassi'
  ];

  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 space-y-6 text-xs text-slate-800"
      id="professional-info-card"
    >
      {/* Block Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-full bg-blue-550/10 text-blue-700 flex items-center justify-center shrink-0">
          <Briefcase className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Informations professionnelles
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Vos attributions opérationnelles au sein de la structure
          </p>
        </div>
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        
        {/* Entreprise - Disabled */}
        <div className="relative">
          <InputField
            label="Entreprise"
            defaultValue={data.company || "ECO Eburnie"}
            disabled
            icon={<Building className="w-4 h-4" />}
          />
          <p className="text-[10px] text-slate-400 mt-1 pl-1">
            Pour modifier l'entreprise, veuillez contacter l'administration de l'application
          </p>
        </div>

        {/* Type d'entreprise - Disabled */}
        <InputField
          label="Type d'entreprise"
          defaultValue={data.companyType || "Opérateur de collecte"}
          disabled
          icon={<Layers className="w-4 h-4" />}
        />

        {/* Fonction * */}
        <SelectField
          label="Fonction *"
          value={data.position}
          onChange={(e) => onChangeField('position', e.target.value)}
          required
          options={[
            { value: 'Chef de Projet Opération', label: 'Chef de Projet Opération' },
            { value: 'Directeur Opérationnel', label: 'Directeur Opérationnel' },
            { value: 'Dispatcher', label: 'Dispatcher' },
            { value: 'Responsable de Zone', label: 'Responsable de Zone' },
            { value: 'Service Client', label: 'Service Client' },
            { value: 'Autre', label: 'Autre' }
          ]}
          icon={<Briefcase className="w-4 h-4" />}
          error={errors.position}
        />

        {/* Département */}
        <SelectField
          label="Département *"
          value={data.department}
          onChange={(e) => onChangeField('department', e.target.value)}
          required
          options={[
            { value: 'Opérations', label: 'Opérations' },
            { value: 'Logistique', label: 'Logistique' },
            { value: 'Direction', label: 'Direction' },
            { value: 'Commercial', label: 'Commercial' },
            { value: 'RH', label: 'RH' }
          ]}
          icon={<Layers className="w-4 h-4" />}
          error={errors.department}
        />

        {/* Date de prise de fonction */}
        <InputField
          label="Date de prise de fonction"
          type="date"
          value={data.startDate || ''}
          onChange={(e) => onChangeField('startDate', e.target.value)}
          error={errors.startDate}
        />

        {/* Manager direct */}
        <InputField
          label="Manager direct"
          type="text"
          value={data.manager || ''}
          onChange={(e) => onChangeField('manager', e.target.value)}
          placeholder="Nom de votre supérieur"
          error={errors.manager}
        />

        {/* Zones de responsabilité - Full Width */}
        <div className="md:col-span-2">
          <MultiSelect
            label="Zones de responsabilité *"
            selectedValues={data.zones}
            options={communeOptions}
            onChange={(values) => onChangeField('zones', values)}
            error={errors.zones}
            required
          />
        </div>

        {/* Taille de l'équipe */}
        <SelectField
          label="Taille de votre équipe"
          value={data.teamSize || ''}
          onChange={(e) => onChangeField('teamSize', e.target.value)}
          options={[
            { value: '1-5 personnes', label: '1-5 personnes' },
            { value: '6-15 personnes', label: '6-15 personnes' },
            { value: '16-30 personnes', label: '16-30 personnes' },
            { value: '31-50 personnes', label: '31-50 personnes' },
            { value: 'Plus de 50', label: 'Plus de 50' }
          ]}
          icon={<Users className="w-4 h-4" />}
          error={errors.teamSize}
        />

      </div>
    </div>
  );
}
