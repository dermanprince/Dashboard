import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Save, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import IdentityCard from '../components/account/IdentityCard';
import PersonalInfoSection from '../components/account/PersonalInfoSection';
import ProfessionalInfoSection from '../components/account/ProfessionalInfoSection';
import SecuritySection from '../components/account/SecuritySection';
import PreferencesSection from '../components/account/PreferencesSection';
import StatisticsSection from '../components/account/StatisticsSection';
import { useAccountData } from '../hooks/useAccountData';
import { useFormChanges } from '../hooks/useFormChanges';
import { toast } from '../hooks/useToast';
import { UserOnboardingData } from '../lib/storage';
import { personalInfoSchema, professionalInfoSchema } from '../lib/validation';

interface MonComptePageProps {
  onBackToDashboard: () => void;
  onTabChange?: (tab: string) => void;
}

export default function MonComptePage({ onBackToDashboard, onTabChange }: MonComptePageProps) {
  const { user, getInitials, saveProfileData, isSaving } = useAccountData();

  // Combine entire user data for single form state monitoring
  const {
    initial,
    current,
    setCurrent,
    updateField,
    reset,
    isDirty
  } = useFormChanges<UserOnboardingData>(user);

  // Validation errors state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showExitConfirm, setShowExitConfirm] = useState<string | null>(null); // holds destination tab if trying to navigate away

  // Setup prompt alert on browser cell close if dirty page is loaded
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter ?";
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  // Form Field editor
  const handleFieldChange = (key: string, val: any) => {
    updateField(key, val);
    // Clear validation error on type
    if (errors[key]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  // Preference fields editor
  const handlePreferenceChange = (key: string, val: any) => {
    const currentPreferences = current.preferences || {
      language: 'fr',
      timezone: 'UTC+00:00',
      emailNotifications: true,
      pushNotifications: true,
      newsletter: false,
      theme: 'light',
      dateFormat: 'DD/MM/YYYY'
    };
    const updatedPreferences = {
      ...currentPreferences,
      [key]: val
    };
    updateField('preferences', updatedPreferences);
  };

  // Security variables toggler
  const handle2faToggle = (enabled: boolean) => {
    const currentSecurity = current.security || {
      lastPasswordChange: 'il y a 45 jours',
      twoFactorEnabled: true,
      activeSessions: 3,
      lastLogin: "Aujourd'hui à 14:32"
    };
    const updatedSecurity = {
      ...currentSecurity,
      twoFactorEnabled: enabled
    };
    updateField('security', updatedSecurity);
  };

  const handlePhotoUrlChange = (newUrl: string) => {
    updateField('photoUrl', newUrl);
  };

  // Form submitter
  const handleSave = async () => {
    // 1. Compile Zod Validations
    const newErrors: Record<string, string> = {};

    // Validate personal fields
    const personalResult = personalInfoSchema.safeParse({
      firstName: current.firstName,
      lastName: current.lastName,
      email: current.email,
      phone: current.phone,
      birthDate: current.birthDate,
      gender: current.gender,
      address: current.address,
      bio: current.bio
    });
    if (!personalResult.success) {
      personalResult.error.issues.forEach(err => {
        if (err.path[0]) {
          newErrors[err.path[0] as string] = err.message;
        }
      });
    }

    // Validate professional fields
    const professionalResult = professionalInfoSchema.safeParse({
      position: current.position,
      department: current.department,
      startDate: current.startDate,
      manager: current.manager,
      zones: current.zones,
      teamSize: current.teamSize
    });
    if (!professionalResult.success) {
      professionalResult.error.issues.forEach(err => {
        if (err.path[0]) {
          newErrors[err.path[0] as string] = err.message;
        }
      });
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Veuillez corriger les erreurs de validation indiquées dans le formulaire.");
      
      // Scroll to first invalid field container to assist dispatcher readability
      const firstErrKey = Object.keys(newErrors)[0];
      const el = document.getElementById(`input-${firstErrKey}`) || document.getElementById(`select-${firstErrKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // 2. Commit profile changes matching simulated delay
    const success = await saveProfileData(current);
    if (success) {
      // Reload page and reset triggers
      setErrors({});
      // Sync initial state with newly committed fields
      setCurrent(current);
      // Wait for a full background reload across the dashboard, let's trigger reload indicator
      window.dispatchEvent(new Event('storage'));
    }
  };

  // Traps click menu navigations to show Unsaved Changes dialogs
  const handleAttemptNavigateBack = () => {
    if (isDirty) {
      setShowExitConfirm('dashboard');
    } else {
      onBackToDashboard();
    }
  };

  const handleConfirmExit = () => {
    setShowExitConfirm(null);
    reset(); // clear changes discarding
    if (onBackToDashboard) {
      onBackToDashboard();
    }
  };

  return (
    <div 
      className="bg-slate-50 min-h-screen text-slate-800 pb-16 relative" 
      id="root-mon-compte-view"
    >
      
      {/* Centered layout bounding box */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 space-y-6">
        
        {/* Breadcrumb section */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 font-medium select-none flex items-center gap-2">
          <button 
            type="button"
            onClick={handleAttemptNavigateBack}
            className="hover:text-emerald-700 hover:underline cursor-pointer"
          >
            Tableau de bord
          </button>
          <span>&gt;</span>
          <span className="text-slate-900 font-bold">Mon compte</span>
        </nav>

        {/* PAGE HEADER ROW */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="text-left">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none" id="mon-compte-heading">
              Mon compte
            </h1>
            <p className="text-sm font-semibold text-slate-500 mt-2">
              Gérez vos informations opérationnelles, vos préférences d'alertes et la sécurité
            </p>
          </div>

          {/* Action indicator toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Warning unsaved changes badge */}
            {isDirty && (
              <div 
                className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 flex items-center gap-2 text-amber-800 font-bold text-xs select-none shadow-xs animate-pulse"
                id="unsaved-warning-bar"
              >
                <Clock className="w-4 h-4 text-[#F57C00] shrink-0" />
                <span>Modifications non enregistrées</span>
              </div>
            )}

            {/* Cancel/Reset trigger */}
            {isDirty && (
              <button
                type="button"
                onClick={reset}
                className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl font-bold text-slate-650 transition cursor-pointer flex items-center gap-1 text-xs"
                title="Ignorer vos modifications actuelles"
              >
                Annuler
              </button>
            )}

            {/* Save trigger */}
            <button
              type="button"
              onClick={handleSave}
              disabled={!isDirty || isSaving}
              className={`px-5 py-2.5 rounded-xl font-extrabold text-white text-xs flex items-center gap-2 shadow-lg transition ${
                isDirty && !isSaving
                  ? 'bg-emerald-600 hover:bg-emerald-700 cursor-pointer hover:scale-[1.01]'
                  : 'bg-slate-350 text-slate-100 cursor-not-allowed shadow-none'
              }`}
              aria-live="polite"
            >
              {isSaving ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Enregistrement en cours...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Enregistrer les modifications</span>
                </>
              )}
            </button>

          </div>

        </div>

        {/* SECTION 1: Profile image and stats */}
        <IdentityCard 
          user={current} 
          initials={getInitials()} 
          onPhotoChange={handlePhotoUrlChange}
        />

        {/* 2 columns layout on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Column Left: Personal info section */}
          <div className="space-y-6 sm:space-y-8">
            <PersonalInfoSection 
              data={{
                firstName: current.firstName || '',
                lastName: current.lastName || '',
                email: current.email || '',
                phone: current.phone || '',
                birthDate: current.birthDate,
                gender: current.gender,
                address: current.address || '',
                bio: current.bio || ''
              }}
              onChangeField={handleFieldChange}
              errors={errors}
            />

            <PreferencesSection 
              preferences={{
                language: current.preferences?.language || 'fr',
                timezone: current.preferences?.timezone || 'UTC+00:00',
                emailNotifications: current.preferences?.emailNotifications ?? true,
                pushNotifications: current.preferences?.pushNotifications ?? true,
                newsletter: current.preferences?.newsletter ?? false,
                theme: current.preferences?.theme || 'light',
                dateFormat: current.preferences?.dateFormat || 'DD/MM/YYYY'
              }}
              onChangePreference={handlePreferenceChange}
            />
          </div>

          {/* Column Right: Professional info, security, and statistics */}
          <div className="space-y-6 sm:space-y-8">
            <ProfessionalInfoSection 
              data={{
                company: current.company || 'ECO Eburnie',
                companyType: current.companyType || 'Opérateur de collecte',
                position: current.position || 'Chef de Projet Opération',
                department: current.department || 'Opérations',
                startDate: current.startDate,
                manager: current.manager || '',
                zones: current.zones || [],
                teamSize: current.teamSize || ''
              }}
              onChangeField={handleFieldChange}
              errors={errors}
            />

            <SecuritySection 
              is2faEnabled={current.security?.twoFactorEnabled ?? true} 
              onToggle2fa={handle2faToggle}
            />

            <StatisticsSection 
              stats={{
                tournees: current.stats?.tournees ?? 127,
                tickets: current.stats?.tickets ?? 89,
                decisions: current.stats?.decisions ?? 234,
                averageResponseTime: current.stats?.averageResponseTime || '2h',
                satisfaction: current.stats?.satisfaction ?? 98
              }}
            />
          </div>

        </div>

      </div>

      {/* Alert Exit Confirmation Dialog Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowExitConfirm(null)} />
          <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-3xl p-6 text-center select-none animate-fadeIn border border-slate-100">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Modifications non enregistrées</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Vous avez des modifications non enregistrées sur votre compte. Si vous quittez cette page maintenant, vos changements seront perdus.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setShowExitConfirm(null)}
                className="w-full py-2.5 border border-slate-205 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition text-xs"
              >
                Rester ici
              </button>
              <button
                onClick={handleConfirmExit}
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition text-xs shadow-md"
              >
                Quitter
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
