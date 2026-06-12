import React, { useState, useEffect } from 'react';

export interface UseLoginResult {
  email: string;
  setEmail: (val: string) => void;
  emailError: string;
  emailValid: boolean;
  
  password: string;
  setPassword: (val: string) => void;
  passwordError: string;
  passwordValid: boolean;
  
  // Registration / Access Request States
  firstName: string;
  setFirstName: (val: string) => void;
  firstNameError: string;
  firstNameValid: boolean;
  
  lastName: string;
  setLastName: (val: string) => void;
  lastNameError: string;
  lastNameValid: boolean;
  
  phone: string;
  setPhone: (val: string) => void;
  phoneError: string;
  phoneValid: boolean;
  
  company: string;
  setCompany: (val: string) => void;
  companyError: string;
  companyValid: boolean;
  
  role: string;
  setRole: (val: string) => void;
  roleError: string;
  roleValid: boolean;

  rememberMe: boolean;
  setRememberMe: (val: boolean) => void;
  
  isLoading: boolean;
  isUnlocked: boolean;
  errorMessage: string;
  setErrorMessage: (val: string) => void;
  attempts: number;
  isLocked: boolean;
  lockTimeRemaining: number;
  isRequestSuccess: boolean;
  setIsRequestSuccess: (val: boolean) => void;
  
  handleSubmit: (e: React.FormEvent, onSuccess: () => void) => Promise<void>;
  handleRegisterSubmit: (e: React.FormEvent) => Promise<void>;
  handleGoogleLogin: (onSuccess: () => void) => Promise<void>;
  validateEmailOnBlur: () => void;
  validatePasswordOnBlur: () => void;
  validateFirstNameOnBlur: () => void;
  validateLastNameOnBlur: () => void;
  validatePhoneOnBlur: () => void;
  validateCompanyOnBlur: () => void;
  validateRoleOnBlur: () => void;
}

export function useLogin(): UseLoginResult {
  const [email, setEmailState] = useState('');
  const [password, setPasswordState] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  
  // Registration specific states
  const [firstName, setFirstNameState] = useState('');
  const [lastName, setLastNameState] = useState('');
  const [phone, setPhoneState] = useState('');
  const [company, setCompanyState] = useState('');
  const [role, setRoleState] = useState('');

  // Validation states for login
  const [emailError, setEmailError] = useState('');
  const [emailValid, setEmailValid] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [passwordValid, setPasswordValid] = useState(false);

  // Validation states for registration
  const [firstNameError, setFirstNameError] = useState('');
  const [firstNameValid, setFirstNameValid] = useState(false);
  const [lastNameError, setLastNameError] = useState('');
  const [lastNameValid, setLastNameValid] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [phoneValid, setPhoneValid] = useState(false);
  const [companyError, setCompanyError] = useState('');
  const [companyValid, setCompanyValid] = useState(false);
  const [roleError, setRoleError] = useState('');
  const [roleValid, setRoleValid] = useState(false);
  
  // Submission & Security states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
  const [isRequestSuccess, setIsRequestSuccess] = useState(false);

  // Load state from localStorage on init
  useEffect(() => {
    const savedEmail = localStorage.getItem('wastealert_saved_email');
    const savedRemember = localStorage.getItem('wastealert_remember_me') === 'true';
    if (savedEmail && savedRemember) {
      setEmailState(savedEmail);
      setRememberMe(true);
      // Valid email if restored
      setEmailValid(true);
    }
    
    // Check if locked
    const lockedUntil = localStorage.getItem('wastealert_locked_until');
    if (lockedUntil) {
      const remaining = Math.max(0, Math.ceil((parseInt(lockedUntil, 10) - Date.now()) / 1000));
      if (remaining > 0) {
        setIsLocked(true);
        setLockTimeRemaining(remaining);
      }
    }
  }, []);

  // Countdown timer if locked
  useEffect(() => {
    if (!isLocked || lockTimeRemaining <= 0) return;
    
    const interval = setInterval(() => {
      setLockTimeRemaining(prev => {
        if (prev <= 1) {
          setIsLocked(false);
          setAttempts(0);
          localStorage.removeItem('wastealert_locked_until');
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isLocked, lockTimeRemaining]);

  // Wrapper setters to clear general errors on input changes (per request "Disparition au prochain input")
  const setEmail = (val: string) => {
    setEmailState(val);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const setPassword = (val: string) => {
    setPasswordState(val);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const setFirstName = (val: string) => {
    setFirstNameState(val);
    if (firstNameError) setFirstNameError('');
  };

  const setLastName = (val: string) => {
    setLastNameState(val);
    if (lastNameError) setLastNameError('');
  };

  const setPhone = (val: string) => {
    setPhoneState(val);
    if (phoneError) setPhoneError('');
  };

  const setCompany = (val: string) => {
    setCompanyState(val);
    if (companyError) setCompanyError('');
  };

  const setRole = (val: string) => {
    setRoleState(val);
    if (roleError) setRoleError('');
  };

  // Live validator on blur
  const validateEmailOnBlur = () => {
    if (!email) {
      setEmailError("L'adresse email est requise");
      setEmailValid(false);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Veuillez entrer un email valide (ex: exemple@entreprise.ci)");
      setEmailValid(false);
    } else {
      setEmailError('');
      setEmailValid(true);
    }
  };

  const validatePasswordOnBlur = () => {
    if (!password) {
      setPasswordError("Le mot de passe est requis");
      setPasswordValid(false);
      return;
    }
    if (password.length < 8) {
      setPasswordError("Le mot de passe doit contenir au moins 8 caractères");
      setPasswordValid(false);
    } else {
      setPasswordError('');
      setPasswordValid(true);
    }
  };

  const validateFirstNameOnBlur = () => {
    if (!firstName.trim()) {
      setFirstNameError("Votre prénom est requis");
      setFirstNameValid(false);
    } else if (firstName.trim().length < 2) {
      setFirstNameError("Le prénom doit contenir au moins 2 caractères");
      setFirstNameValid(false);
    } else {
      setFirstNameError('');
      setFirstNameValid(true);
    }
  };

  const validateLastNameOnBlur = () => {
    if (!lastName.trim()) {
      setLastNameError("Votre nom est de famille requis");
      setLastNameValid(false);
    } else if (lastName.trim().length < 2) {
      setLastNameError("Le nom doit contenir au moins 2 caractères");
      setLastNameValid(false);
    } else {
      setLastNameError('');
      setLastNameValid(true);
    }
  };

  const validatePhoneOnBlur = () => {
    if (!phone.trim()) {
      setPhoneError("Le numéro de téléphone est requis");
      setPhoneValid(false);
      return;
    }
    // Ivory Coast updated phone format (10 digits starting with 01, 05, 07, etc.)
    const cleanedPhone = phone.replace(/[\s.-]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(cleanedPhone)) {
      setPhoneError("Numéro de téléphone invalide (format attendu : 10 chiffres ou international)");
      setPhoneValid(false);
    } else {
      setPhoneError('');
      setPhoneValid(true);
    }
  };

  const validateCompanyOnBlur = () => {
    if (!company.trim()) {
      setCompanyError("Le nom de l'entreprise ou opérateur est requis");
      setCompanyValid(false);
    } else {
      setCompanyError('');
      setCompanyValid(true);
    }
  };

  const validateRoleOnBlur = () => {
    if (!role.trim()) {
      setRoleError("Votre fonction / poste est requis");
      setRoleValid(false);
    } else {
      setRoleError('');
      setRoleValid(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent, onSuccess: () => void) => {
    e.preventDefault();
    
    if (isLocked) {
      return;
    }

    // Run final validation
    validateEmailOnBlur();
    validatePasswordOnBlur();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !password || !emailRegex.test(email) || password.length < 8) {
      // Form is invalid
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    // Simulate Server latency
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check credentials
    const isCorrect = (email === 'admin@wastealert.ci' && password === 'admin1234') || 
                      (email === 'dispatcher@ecoeburnie.ci' && password === 'abidjan2026') ||
                      (!password.toLowerCase().includes('wrong') && password !== '12345678');

    if (isCorrect) {
      // Success
      if (rememberMe) {
        localStorage.setItem('wastealert_saved_email', email);
        localStorage.setItem('wastealert_remember_me', 'true');
      } else {
        localStorage.removeItem('wastealert_saved_email');
        localStorage.removeItem('wastealert_remember_me');
      }
      setIsLoading(false);
      onSuccess();
    } else {
      // Fail count and locked rules
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setIsLoading(false);
      
      if (nextAttempts >= 5) {
        setIsLocked(true);
        // Lock for 15 minutes (or 900 seconds)
        const lockDuration = 900; 
        setLockTimeRemaining(lockDuration);
        const lockedUntil = Date.now() + lockDuration * 1000;
        localStorage.setItem('wastealert_locked_until', lockedUntil.toString());
        setErrorMessage("Compte temporairement bloqué. Réessayez dans 15 minutes.");
      } else {
        setErrorMessage("Email ou mot de passe incorrect");
      }
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    // Validate all fields
    validateFirstNameOnBlur();
    validateLastNameOnBlur();
    validateEmailOnBlur();
    validatePhoneOnBlur();
    validateCompanyOnBlur();
    validateRoleOnBlur();
    validatePasswordOnBlur();

    if (
      !firstName || firstNameError ||
      !lastName || lastNameError ||
      !email || emailError ||
      !phone || phoneError ||
      !company || companyError ||
      !role || roleError ||
      !password || passwordError
    ) {
      setErrorMessage("Veuillez corriger les erreurs de saisie avant de soumettre la demande.");
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    // Simulate Server latency
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    setIsRequestSuccess(true);
  };

  const handleGoogleLogin = async (onSuccess: () => void) => {
    if (isLocked) return;
    setIsLoading(true);
    setErrorMessage('');
    
    // Simulate SDK Google authentication
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Auto populate B2B session
    setEmailState('dispatcher@ecoeburnie.ci');
    setEmailValid(true);
    setIsLoading(false);
    onSuccess();
  };

  return {
    email,
    setEmail,
    emailError,
    emailValid,
    password,
    setPassword,
    passwordError,
    passwordValid,
    
    firstName,
    setFirstName,
    firstNameError,
    firstNameValid,
    lastName,
    setLastName,
    lastNameError,
    lastNameValid,
    phone,
    setPhone,
    phoneError,
    phoneValid,
    company,
    setCompany,
    companyError,
    companyValid,
    role,
    setRole,
    roleError,
    roleValid,
    
    rememberMe,
    setRememberMe,
    isLoading,
    isUnlocked: !isLocked,
    errorMessage,
    attempts,
    isLocked,
    lockTimeRemaining,
    isRequestSuccess,
    setIsRequestSuccess,
    
    handleSubmit,
    handleRegisterSubmit,
    handleGoogleLogin,
    validateEmailOnBlur,
    validatePasswordOnBlur,
    validateFirstNameOnBlur,
    validateLastNameOnBlur,
    validatePhoneOnBlur,
    validateCompanyOnBlur,
    validateRoleOnBlur,
    setErrorMessage
  };
}
