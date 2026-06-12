import { useState, useEffect } from 'react';
import { getStoredUser, saveStoredUser, DEFAULT_MOCK_USER, UserOnboardingData } from '../lib/storage';

export function useUser() {
  const [user, setUserState] = useState<UserOnboardingData | null>(null);

  useEffect(() => {
    // Load stored user, fallback to default mock user if none exists
    const stored = getStoredUser();
    if (!stored) {
      saveStoredUser(DEFAULT_MOCK_USER);
      setUserState(DEFAULT_MOCK_USER);
    } else {
      setUserState(stored);
    }
  }, []);

  const updateUser = (updatedFields: Partial<UserOnboardingData>) => {
    setUserState((prev) => {
      const merged = prev
        ? { ...prev, ...updatedFields }
        : { ...DEFAULT_MOCK_USER, ...updatedFields };
      saveStoredUser(merged);
      return merged;
    });
  };

  const getInitials = () => {
    if (!user) return "CN";
    const first = user.firstName ? user.firstName.charAt(0).toUpperCase() : "";
    const last = user.lastName ? user.lastName.charAt(0).toUpperCase() : "";
    return first + last || "CN";
  };

  return {
    user: user || DEFAULT_MOCK_USER,
    updateUser,
    getInitials,
    isAuthenticated: !!user
  };
}
