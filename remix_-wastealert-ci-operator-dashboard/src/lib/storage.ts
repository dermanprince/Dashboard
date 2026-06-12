/**
 * Help manage user storage and active session data for WasteAlert CI.
 */

export interface UserOnboardingData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  country: string;
  company: string;
  companyType: string;
  position: string;
  department: string;
  zones: string[];
  teamSize: string;
  photoUrl: string;
  employeeNumber?: string;
  startDate?: string;
  dob?: string;
  birthDate?: string | null;
  gender?: string | null;
  address?: string;
  bio?: string;
  manager?: string;
  preferences?: {
    language: string;
    timezone: string;
    emailNotifications: boolean;
    smsNotifications?: boolean;
    pushNotifications: boolean;
    newsletter: boolean;
    theme: string;
    dateFormat: string;
  };
  security?: {
    lastPasswordChange: string;
    twoFactorEnabled: boolean;
    activeSessions: number;
    lastLogin: string;
  };
  stats?: {
    tournees: number;
    tickets: number;
    decisions: number;
    averageResponseTime: string;
    satisfaction: number;
  };
  createdAt?: string;
  lastLogin?: string;
}

const STORAGE_KEYS = {
  USER_DATA: 'wastealert_user_data',
  AUTH_TOKEN: 'wastealert_auth_token',
  SIGNUP_EMAIL: 'wastealert_signup_email',
  ACTIVE_SESSION: 'wastealert_authenticated',
  ONBOARDING_COMPLETED: 'wastealert_onboarding_completed'
};

// Default operator user profiles for rapid demonstration as requested in guidelines
export const DEFAULT_MOCK_USER: UserOnboardingData = {
  id: "user_123",
  email: "jean.dupont@ecoeburnie.ci",
  firstName: "Jean",
  lastName: "Dupont",
  phone: "+225 07 12 34 56 78",
  city: "Abidjan",
  country: "Côte d'Ivoire",
  company: "ECO Eburnie",
  companyType: "Opérateur de collecte",
  position: "Chef de Projet Opération",
  department: "Opérations",
  zones: ["Cocody", "Marcory", "Yopougon"],
  teamSize: "6-15 personnes",
  photoUrl: "", // Empty so initials fallback is illustrated
  birthDate: null,
  gender: null,
  address: "Riviera Palmeraie, Cocody, Abidjan",
  bio: "",
  startDate: "2024-01-15",
  manager: "Marc Konan",
  preferences: {
    language: "fr",
    timezone: "UTC+00:00",
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    newsletter: false,
    theme: "light",
    dateFormat: "DD/MM/YYYY"
  },
  security: {
    lastPasswordChange: "il y a 45 jours",
    twoFactorEnabled: true,
    activeSessions: 3,
    lastLogin: "Aujourd'hui à 14:32"
  },
  stats: {
    tournees: 127,
    tickets: 89,
    decisions: 234,
    averageResponseTime: "2h",
    satisfaction: 98
  },
  createdAt: "2024-06-06T14:32:00Z",
  lastLogin: "2026-06-11T08:00:00Z"
};

export const getStoredUser = (): UserOnboardingData | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading stored user:", error);
    return null;
  }
};

export const saveStoredUser = (user: UserOnboardingData): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  } catch (error) {
    console.error("Error writing stored user:", error);
  }
};

export const clearStoredUser = (): void => {
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.SIGNUP_EMAIL);
  localStorage.removeItem(STORAGE_KEYS.ONBOARDING_COMPLETED);
};

export const isSessionActive = (): boolean => {
  return sessionStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION) === 'true' || localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION) === 'true';
};

export const setSessionActive = (active: boolean, remember: boolean = false): void => {
  if (active) {
    sessionStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, 'true');
    if (remember) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, 'true');
    }
  } else {
    sessionStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
  }
};

export const getSignupEmail = (): string => {
  return localStorage.getItem(STORAGE_KEYS.SIGNUP_EMAIL) || '';
};

export const setSignupEmail = (email: string): void => {
  localStorage.setItem(STORAGE_KEYS.SIGNUP_EMAIL, email);
};

export const getOnboardingCompleted = (): boolean => {
  return localStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED) === 'true';
};

export const setOnboardingCompleted = (completed: boolean): void => {
  localStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, completed ? 'true' : 'false');
};
