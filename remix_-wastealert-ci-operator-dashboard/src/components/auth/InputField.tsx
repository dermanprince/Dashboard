import React from 'react';
import { Mail, Check, User, Phone, Briefcase, Building2, Type } from 'lucide-react';

interface InputFieldProps {
  label: string;
  id: string;
  error?: string;
  isValid?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  disabled?: boolean;
  type?: string;
  placeholder?: string;
  icon?: 'mail' | 'user' | 'phone' | 'briefcase' | 'building' | 'text';
}

export default function InputField({
  label,
  id,
  error,
  isValid,
  onChange,
  onBlur,
  value,
  disabled,
  type = 'text',
  placeholder,
  icon = 'text'
}: InputFieldProps) {
  const renderIcon = () => {
    const className = "w-5 h-5 transition-colors group-focus-within:text-[#2E7D32]";
    switch (icon) {
      case 'mail':
        return <Mail className={className} />;
      case 'user':
        return <User className={className} />;
      case 'phone':
        return <Phone className={className} />;
      case 'briefcase':
        return <Briefcase className={className} />;
      case 'building':
        return <Building2 className={className} />;
      default:
        return <Type className={className} />;
    }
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
          {renderIcon()}
        </span>
        
        <input
          id={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`
            block w-full h-[48px] pl-11 pr-11 text-sm bg-white border rounded-lg transition-all outline-none text-[#212121]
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
          type={type}
          placeholder={placeholder}
        />

        {isValid && (
          <span className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#4CAF50] animate-fadeIn">
            <Check className="w-5 h-5 stroke-[2.5]" />
          </span>
        )}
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
