import React, { useState } from 'react';
import ProgressIndicator from './ProgressIndicator';
import PersonalInfoStep from './PersonalInfoStep';
import ProfessionalInfoStep from './ProfessionalInfoStep';
import PhotoUploadStep from './PhotoUploadStep';
import { useOnboarding } from '../../hooks/useOnboarding';
import { ArrowRight, ArrowLeft, Loader2, ShieldAlert } from 'lucide-react';

interface OnboardingWizardProps {
  onComplete: () => void;
  onCancel: () => void;
}

export default function OnboardingWizard({ onComplete, onCancel }: OnboardingWizardProps) {
  const {
    currentStep,
    formData,
    errors,
    isLoading,
    setCurrentStep,
    updateField,
    handleNext,
    handlePrev,
    finishOnboarding
  } = useOnboarding();

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Configuration de votre dashboard...");

  const handleFinishCustom = async () => {
    // Alternate messages dynamically to demonstrate responsive initialization
    const stepsMessages = [
      "Configuration de votre dashboard...",
      "Personnalisation en cours...",
      "Préparation de votre espace écologique d'Abidjan..."
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % stepsMessages.length;
      setLoadingMessage(stepsMessages[idx]);
    }, 600);

    await finishOnboarding(() => {
      clearInterval(interval);
      onComplete();
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep formData={formData} errors={errors} onChange={updateField} />;
      case 2:
        return <ProfessionalInfoStep formData={formData} errors={errors} onChange={updateField} />;
      case 3:
        return (
          <PhotoUploadStep 
            formData={formData} 
            errors={errors} 
            onChange={updateField} 
            goToStep={(step) => setCurrentStep(step)} 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-[720px] mx-auto py-10 px-4 md:px-0">
      
      {/* 1. PROGRESS INDICATOR OUTLINE */}
      <ProgressIndicator currentStep={currentStep} />

      {/* 2. MAIN ENCLOSING CARD WIZARD */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-12 relative overflow-hidden transition-all duration-300">
        
        {/* Step screen content rendering */}
        {renderStepContent()}

        {/* 3. MULTI-STEP NAVIGATION ACTIONS FOOTER */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap gap-3 justify-between items-center select-none">
          
          {/* Action Left */}
          {currentStep === 1 ? (
            <button
              type="button"
              onClick={() => setCancelModalOpen(true)}
              className="px-5 h-11 border border-slate-205 text-slate-500 rounded-xl hover:bg-slate-50 text-xs font-bold transition"
            >
              Annuler
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePrev}
              disabled={isLoading}
              className="px-5 h-11 border border-slate-250 text-slate-700 rounded-xl hover:bg-slate-50 text-xs font-bold transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>
          )}

          {/* Action Right */}
          {currentStep < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 h-11 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-xl text-xs transition flex items-center gap-2 ml-auto"
            >
              <span>Suivant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishCustom}
              disabled={isLoading || !formData.termsAccepted}
              className="px-7 h-11 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs transition flex items-center gap-2 ml-auto shadow-md"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4.5 h-4.5 animate-spin" />
                  <span>{loadingMessage}</span>
                </>
              ) : (
                <>
                  <span>🚀 Accéder à mon dashboard</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* 4. MODAL: ANNULATION / QUITCONFIRM */}
      {cancelModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 animate-fadeIn text-center">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 border border-slate-100 mx-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mx-auto mb-4">
              <ShieldAlert className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="font-extrabold text-slate-800 text-base mb-2">Interrompre l'inscription ?</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-5">
              Êtes-vous certain de vouloir quitter l'onboarding ? Vos informations de progression saisies seront conservées en mémoire locale pour votre retour.
            </p>
            <div className="flex gap-2 justify-center text-xs font-bold">
              <button
                type="button"
                onClick={onCancel}
                className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-lg transition"
              >
                Oui, quitter
              </button>
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-lg transition"
              >
                Continuer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
