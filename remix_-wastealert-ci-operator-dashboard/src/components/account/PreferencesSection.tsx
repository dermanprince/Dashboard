import React from 'react';
import { Settings, Globe, Clock, Mail, Bell, Newspaper, Eye, Calendar, Languages } from 'lucide-react';
import Toggle from '../ui/Toggle';
import SelectField from '../ui/SelectField';

interface UserPreferences {
  language: string;
  timezone: string;
  emailNotifications: boolean;
  smsNotifications?: boolean;
  pushNotifications: boolean;
  newsletter: boolean;
  theme: string;
  dateFormat: string;
}

interface PreferencesSectionProps {
  preferences: UserPreferences;
  onChangePreference: (key: string, val: any) => void;
}

export default function PreferencesSection({
  preferences,
  onChangePreference
}: PreferencesSectionProps) {
  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 space-y-6 text-xs text-slate-800"
      id="preferences-info-card"
    >
      {/* Block Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
        <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-605 flex items-center justify-center shrink-0">
          <Settings className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight">
            Préférences de navigation
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Personnalisez votre interface utilisateur et vos canaux d'alertes push
          </p>
        </div>
      </div>

      {/* List content */}
      <div className="divide-y divide-slate-100">

        {/* PRÉFÉRENCE 1: Langue */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Languages className="w-4 h-4 text-slate-400" /> Langue de l'interface
            </span>
            <p className="text-slate-500 font-medium">Langue d'affichage principale du tableau de bord WasteAlert</p>
          </div>
          <div className="w-48 shrink-0">
            <SelectField
              label=""
              value={preferences.language}
              onChange={(e) => onChangePreference('language', e.target.value)}
              options={[
                { value: 'fr', label: '🇫🇷 Français' },
                { value: 'en', label: '🇬🇧 English' }
              ]}
            />
          </div>
        </div>

        {/* PRÉFÉRENCE 2: Fuseau horaire */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" /> Fuseau horaire opérationnel
            </span>
            <p className="text-slate-500 font-medium">Synchronisation des heures de passage des bennes et signalements</p>
          </div>
          <div className="w-60 shrink-0">
            <SelectField
              label=""
              value={preferences.timezone}
              onChange={(e) => onChangePreference('timezone', e.target.value)}
              options={[
                { value: 'UTC+00:00', label: '(UTC+00:00) Abidjan / GMT' },
                { value: 'UTC+01:00', label: '(UTC+01:00) Paris / CET' }
              ]}
            />
          </div>
        </div>

        {/* PRÉFÉRENCE 3: Notifications email */}
        <div className="py-4.5 flex items-center justify-between gap-4 select-none">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-slate-400" /> Notifications par email
            </span>
            <p className="text-slate-500 font-medium">Recevoir les alertes d'incidents hebdomadaires et les bilans par email</p>
          </div>
          <Toggle
            checked={preferences.emailNotifications}
            onChange={(checked) => onChangePreference('emailNotifications', checked)}
            ariaLabel="Notifications par email"
          />
        </div>

        {/* PRÉFÉRENCE 4: Notifications push */}
        <div className="py-4.5 flex items-center justify-between gap-4 select-none">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-slate-400" /> Notifications push navigateur
            </span>
            <p className="text-slate-500 font-medium">Alertes en temps réel sur les signalements urgents de dépôts sauvages</p>
          </div>
          <Toggle
            checked={preferences.pushNotifications}
            onChange={(checked) => onChangePreference('pushNotifications', checked)}
            ariaLabel="Notifications push"
          />
        </div>

        {/* PRÉFÉRENCE 5: Newsletter */}
        <div className="py-4.5 flex items-center justify-between gap-4 select-none">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Newspaper className="w-4 h-4 text-slate-400" /> Newsletter WasteAlert CI
            </span>
            <p className="text-slate-500 font-medium">Actualités sur l'écosystème de salubrité et conseils produit mensuels</p>
          </div>
          <Toggle
            checked={preferences.newsletter}
            onChange={(checked) => onChangePreference('newsletter', checked)}
            ariaLabel="Newsletter WasteAlert"
          />
        </div>

        {/* PRÉFÉRENCE 6: Mode d'affichage/Thème */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-slate-400" /> Thème d'apparence
            </span>
            <p className="text-slate-500 font-medium">Choisissez votre mode d'affichage préféré pour réduire la fatigue oculaire</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 p-1 rounded-xl">
            {['light', 'dark', 'system'].map((th) => {
              const label = th === 'light' ? '☀️ Clair' : th === 'dark' ? '🌙 Sombre' : '🖥️ Système';
              const active = preferences.theme === th;
              return (
                <button
                  key={th}
                  type="button"
                  onClick={() => onChangePreference('theme', th)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    active 
                      ? 'bg-white text-slate-900 shadow-md' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PRÉFÉRENCE 7: Format de date */}
        <div className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 select-none">
          <div className="space-y-0.5 text-left">
            <span className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" /> Format de date d'affichage
            </span>
            <p className="text-slate-500 font-medium">Comment formater les dates à travers l'interface dispatcher</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'].map((fmt) => {
              const active = preferences.dateFormat === fmt;
              return (
                <label 
                  key={fmt}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border cursor-pointer select-none font-bold transition text-xs ${
                    active 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800' 
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-500'
                  }`}
                >
                  <input
                    type="radio"
                    name="dateFormatRadio"
                    checked={active}
                    aria-label={`Format de date ${fmt}`}
                    onChange={() => onChangePreference('dateFormat', fmt)}
                    className="hidden"
                  />
                  <span>{fmt}</span>
                </label>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
