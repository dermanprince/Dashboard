import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

interface PasswordFieldProps {
  label: string;
  id: string;
  error?: string;
  isValid?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function PasswordField({
  label,
  id,
  error,
  isValid,
  onChange,
  onBlur,
  value,
  disabled,
  placeholder
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <div className="w-full">
      <label 
        htmlFor={id} 
        className="block text-sm font-medium text-[#212121] mb-2 leading-none"
      >
        {label}
      </label>
      
      <div className="relative rounded-lg shadow-xs">
        <span 
          className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#757575]"
          aria-hidden="true"
        >
          <Lock className="w-5 h-5 transition-colors group-focus-within:text-[#2E7D32]" />
        </span>
        
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`
            block w-full h-[48px] pl-11 pr-12 text-sm bg-white border rounded-lg transition-all outline-none text-[#212121]
            placeholder:text-[#757575]/50
            focus:bg-white
            ${error 
              ? 'border-[#D32F2F] focus:ring-4 focus:ring-[#D32F2F]/10' 
              : isValid 
                ? 'border-[#4CAF50] focus:ring-4 focus:ring-[#4CAF50]/10'
                : 'border-[#E0E0E0] focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/10'
            }
          `}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          disabled={disabled}
          placeholder={placeholder}
        />

        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#757575] hover:text-[#2E7D32] transition-colors focus:outline-none"
          title={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>

      {error ? (
        <p 
          id={`${id}-error`} 
          className="text-xs text-[#D32F2F] mt-1.5 font-normal leading-relaxed animate-fadeIn"
          role="alert"
        >
          {error}
        </p>
      ) : (
        // Espacement réservé pour éviter les layout shifts
        <div className="h-5" aria-hidden="true" />
      )}
    </div>
  );
}
