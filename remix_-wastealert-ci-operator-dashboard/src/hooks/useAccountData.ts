import { useState, useCallback } from 'react';
import { useUser } from './useUser';
import { toast } from './useToast';
import { UserOnboardingData } from '../lib/storage';

export function useAccountData() {
  const { user, updateUser, getInitials } = useUser();
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const saveProfileData = useCallback(async (updatedFields: Partial<UserOnboardingData>): Promise<boolean> => {
    setIsSaving(true);
    // Simulate API round-trip delay as specified (1 second)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    try {
      updateUser(updatedFields);
      toast.success("Modifications enregistrées avec succès !");
      setIsSaving(false);
      return true;
    } catch (err) {
      toast.error("Erreur durant la sauvegarde de votre profil.");
      setIsSaving(false);
      return false;
    }
  }, [updateUser]);

  return {
    user,
    getInitials,
    saveProfileData,
    isSaving
  };
}
