import React from 'react';
import { User, Mail, Phone, Calendar, Globe, MapPin, AlignLeft } from 'lucide-react';
import InputField from '../ui/InputField';
import SelectField from '../ui/SelectField';

interface PersonalInfoData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate?: string | null;
  gender?: string | null;
  address?: string;
  bio?: string;
}

interface PersonalInfoSectionProps {
  data: PersonalInfoData;
  onChangeField: (key: string, val: any) => void;
  errors: Record<string, string>;
}

export default function PersonalInfoSection({
  data,
  onChangeField,
  errors
}: PersonalInfoSectionProps) {
  const bioLength = data.bio?.length || 0;

  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 space-y-6"
      id="personal-info-card"
    >
      {/* Block Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center shrink-0">
          <User className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Informations personnelles
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Ces informations sont visibles par votre équipe de collecte et de dispatch
          </p>
        </div>
      </div>

      {/* Grid Inputs Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        
        {/* Prénom */}
        <InputField
          label="Prénom *"
          value={data.firstName}
          onChange={(e) => onChangeField('firstName', e.target.value)}
          required
          placeholder="Jean"
          error={errors.firstName}
        />

        {/* Nom */}
        <InputField
          label="Nom *"
          value={data.lastName}
          onChange={(e) => onChangeField('lastName', e.target.value)}
          required
          placeholder="Dupont"
          error={errors.lastName}
        />

        {/* Email pro */}
        <div className="relative">
          <InputField
            label="Email professionnel *"
            type="email"
            value={data.email}
            onChange={(e) => onChangeField('email', e.target.value)}
            required
            placeholder="jean.dupont@ecoeburnie.ci"
            icon={<Mail className="w-4 h-4" />}
            error={errors.email}
          />
          <p className="text-[10px] text-slate-400 mt-1 pl-1 select-none">
            Changer l'email nécessitera une vérification à la prochaine connexion
          </p>
        </div>

        {/* Téléphone */}
        <InputField
          label="Téléphone *"
          type="tel"
          value={data.phone}
          onChange={(e) => onChangeField('phone', e.target.value)}
          required
          placeholder="+225 07 12 34 56 78"
          icon={<Phone className="w-4 h-4" />}
          error={errors.phone}
        />

        {/* Date de naissance */}
        <InputField
          label="Date de naissance de secours"
          type="date"
          value={data.birthDate || ''}
          onChange={(e) => onChangeField('birthDate', e.target.value || null)}
          icon={<Calendar className="w-4 h-4" />}
          error={errors.birthDate}
        />

        {/* Genre */}
        <SelectField
          label="Genre"
          value={data.gender || ''}
          onChange={(e) => onChangeField('gender', e.target.value || null)}
          options={[
            { value: '', label: 'Non spécifié' },
            { value: 'Homme', label: 'Homme' },
            { value: 'Femme', label: 'Femme' },
            { value: 'Autre', label: 'Autre' },
            { value: 'Préfère ne pas dire', label: 'Préfère ne pas dire' }
          ]}
          icon={<Globe className="w-4 h-4" />}
          error={errors.gender}
        />

        {/* Adresse - col-span-2 */}
        <div className="md:col-span-2">
          <InputField
            label="Adresse de résidence"
            value={data.address || ''}
            onChange={(e) => onChangeField('address', e.target.value)}
            placeholder="Riviera Palmeraie, Cocody, Abidjan"
            icon={<MapPin className="w-4 h-4" />}
            error={errors.address}
          />
        </div>

        {/* Bio Textarea - col-span-2 */}
        <div className="md:col-span-2 flex flex-col gap-1.5 text-left" id="bio-container">
          <label className="text-slate-800 text-xs font-semibold select-none flex items-center gap-1">
            À propos de moi
          </label>
          <div className="relative">
            <div className="absolute left-3.5 top-3 text-slate-400 pointer-events-none">
              <AlignLeft className="w-4 h-4" />
            </div>
            <textarea
              value={data.bio || ''}
              onChange={(e) => {
                if (e.target.value.length <= 200) {
                  onChangeField('bio', e.target.value);
                }
              }}
              rows={4}
              maxLength={200}
              placeholder="Présentez-vous brièvement auprès de l'équipe (ex: parcours, spécialisation dans la logistique des déchets...)"
              className="w-full bg-white border border-slate-200 rounded-lg text-xs p-3 pl-10 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 placeholder-slate-400 resize-none min-h-[100px]"
            />
            {/* Compteur d'écriture à la droite */}
            <div className="absolute bottom-2.5 right-3 text-[10px] text-slate-450 font-mono select-none">
              {bioLength} / 200
            </div>
          </div>
          {errors.bio && (
            <p className="text-[11px] font-medium text-rose-600">⚠️ {errors.bio}</p>
          )}
        </div>

      </div>

    </div>
  );
}
