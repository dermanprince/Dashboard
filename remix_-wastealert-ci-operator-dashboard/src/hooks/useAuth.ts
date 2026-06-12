import { useState, useEffect } from 'react';
import { 
  isSessionActive, 
  setSessionActive, 
  getStoredUser, 
  saveStoredUser, 
  DEFAULT_MOCK_USER, 
  clearStoredUser, 
  setOnboardingCompleted, 
  getOnboardingCompleted,
  setSignupEmail
} from '../lib/storage';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(false);
  const [signupStepToken, setSignupStepToken] = useState<string | null>(null);

  useEffect(() => {
    // Check if user session is active on mount
    const active = isSessionActive();
    setIsAuthenticated(active);
    setIsOnboarded(getOnboardingCompleted());
  }, []);

  const login = async (email: string, passwordRequired: string, remember: boolean = false): Promise<boolean> => {
    // Standard operator simulation
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    // Fallbacks to default user
    const existing = getStoredUser() || DEFAULT_MOCK_USER;
    
    // Set appropriate attributes
    const updated = {
      ...existing,
      email,
      lastLogin: new Date().toISOString()
    };
    
    saveStoredUser(updated);
    setSessionActive(true, remember);
    setIsAuthenticated(true);
    setIsOnboarded(true); // Pre-onboarded for fallback
    setOnboardingCompleted(true);
    return true;
  };

  const signup = async (email: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSignupStepToken("token_onboarding_pending");
    setSignupEmail(email);
    // Create preconditioned profile
    const freshProfile = {
      ...DEFAULT_MOCK_USER,
      id: `user_${Math.floor(Math.random() * 90000 + 10000)}`,
      email,
      firstName: "",
      lastName: "",
      phone: "",
      photoUrl: "",
      zones: []
    };
    saveStoredUser(freshProfile);
    setOnboardingCompleted(false);
    setIsOnboarded(false);
  };

  const logout = () => {
    setSessionActive(false);
    setIsAuthenticated(false);
    // Maintain local storage for rapid return login fallback
  };

  return {
    isAuthenticated,
    isOnboarded,
    signupStepToken,
    login,
    signup,
    logout,
    setIsAuthenticated,
    setIsOnboarded,
    setSignupStepToken
  };
}
