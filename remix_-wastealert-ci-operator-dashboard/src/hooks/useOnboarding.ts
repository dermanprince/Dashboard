import { useState, useEffect } from 'react';
import { getStoredUser, saveStoredUser, setOnboardingCompleted, DEFAULT_MOCK_USER } from '../lib/storage';

export interface OnboardingForm {
  firstName: string;
  lastName: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  country: string;
  company: string;
  companyType: string;
  position: string;
  department: string;
  startDate: string;
  employeeNumber: string;
  zones: string[];
  teamSize: string;
  photoUrl: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  newsletter: boolean;
  termsAccepted: boolean;
}

const DEFAULT_ONBOARDING: OnboardingForm = {
  firstName: "",
  lastName: "",
  phone: "",
  dob: "",
  gender: "",
  address: "",
  city: "Abidjan",
  country: "Côte d'Ivoire",
  company: "",
  companyType: "Opérateur de collecte",
  position: "Chef de Projet Opération",
  department: "Opérations",
  startDate: "",
  employeeNumber: "",
  zones: [],
  teamSize: "1-5 personnes",
  photoUrl: "",
  emailNotifications: true,
  smsNotifications: false,
  newsletter: true,
  termsAccepted: false
};

export function useOnboarding() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<OnboardingForm>(DEFAULT_ONBOARDING);
  const [errors, setErrors] = useState<Partial<Record<keyof OnboardingForm, string>>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    // Attempt local recovery of current user profile
    const stored = getStoredUser();
    if (stored) {
      setFormData({
        firstName: stored.firstName || "",
        lastName: stored.lastName || "",
        phone: stored.phone || "",
        dob: stored.dob || "",
        gender: stored.gender || "",
        address: stored.address || "",
        city: stored.city || "Abidjan",
        country: stored.country || "Côte d'Ivoire",
        company: stored.company || "",
        companyType: stored.companyType || "Opérateur de collecte",
        position: stored.position || "Chef de Projet Opération",
        department: stored.department || "Opérations",
        startDate: stored.startDate || "",
        employeeNumber: stored.employeeNumber || "",
        zones: stored.zones || [],
        teamSize: stored.teamSize || "1-5 personnes",
        photoUrl: stored.photoUrl || "",
        emailNotifications: stored.preferences?.emailNotifications ?? true,
        smsNotifications: stored.preferences?.smsNotifications ?? false,
        newsletter: stored.preferences?.newsletter ?? true,
        termsAccepted: false
      });
    }
  }, []);

  const updateField = <K extends keyof OnboardingForm>(key: K, value: OnboardingForm[K]) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };
      
      // Auto-save progress to local storage!
      const stored = getStoredUser() || DEFAULT_MOCK_USER;
      saveStoredUser({
        ...stored,
        firstName: updated.firstName,
        lastName: updated.lastName,
        phone: updated.phone,
        city: updated.city,
        country: updated.country,
        company: updated.company,
        companyType: updated.companyType,
        position: updated.position,
        department: updated.department,
        zones: updated.zones,
        teamSize: updated.teamSize,
        photoUrl: updated.photoUrl,
        dob: updated.dob,
        gender: updated.gender,
        address: updated.address,
        employeeNumber: updated.employeeNumber,
        startDate: updated.startDate,
        preferences: {
          language: 'fr',
          timezone: 'GMT',
          emailNotifications: updated.emailNotifications,
          smsNotifications: updated.smsNotifications,
          pushNotifications: true,
          newsletter: updated.newsletter,
          theme: 'light',
          dateFormat: 'DD/MM/YYYY'
        }
      });
      return updated;
    });

    // Clear individual errors on change
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const stepErrors: Partial<Record<keyof OnboardingForm, string>> = {};
    let isValid = true;

    if (step === 1) {
      if (!formData.firstName.trim()) {
        stepErrors.firstName = "Veuillez entrer votre prénom";
        isValid = false;
      }
      if (!formData.lastName.trim()) {
        stepErrors.lastName = "Veuillez entrer votre nom de famille";
        isValid = false;
      }
      
      if (!formData.phone.trim()) {
        stepErrors.phone = "Le numéro de téléphone est requis";
        isValid = false;
      } else {
        const cleaned = formData.phone.replace(/[\s.-]/g, '');
        if (cleaned.length < 8) {
          stepErrors.phone = "Le format de téléphone n'est pas correct";
          isValid = false;
        }
      }
      
      if (!formData.city.trim()) {
        stepErrors.city = "La commune ou ville est requise";
        isValid = false;
      }
    }

    if (step === 2) {
      if (!formData.company.trim()) {
        stepErrors.company = "Le nom de l'entreprise est requis";
        isValid = false;
      }
      if (!formData.companyType.trim()) {
        stepErrors.companyType = "Le type d'entreprise est requis";
        isValid = false;
      }
      if (!formData.position.trim()) {
        stepErrors.position = "Votre fonction ou poste est requis";
        isValid = false;
      }
      if (formData.zones.length === 0) {
        stepErrors.zones = "Veuillez sélectionner au moins une zone de responsabilité";
        isValid = false;
      }
    }

    if (step === 3) {
      if (!formData.termsAccepted) {
        stepErrors.termsAccepted = "Vous devez confirmer l'exactitude des informations";
        isValid = false;
      }
    }

    setErrors(stepErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const finishOnboarding = async (onSuccess: () => void) => {
    if (!validateStep(3)) return;

    setIsLoading(true);
    // Simulate configuration logic
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Set completed
    setOnboardingCompleted(true);
    setIsLoading(false);
    onSuccess();
  };

  return {
    currentStep,
    formData,
    errors,
    isLoading,
    setCurrentStep,
    updateField,
    handleNext,
    handlePrev,
    finishOnboarding
  };
}
