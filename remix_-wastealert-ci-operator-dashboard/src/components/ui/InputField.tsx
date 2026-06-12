import React, { forwardRef } from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, icon, className = '', id, required, ...props }, ref) => {
    // Unique ID generation for screenreaders
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <div className="flex flex-col gap-1.5 w-full text-left" id={`field-container-${inputId}`}>
        <label 
          htmlFor={inputId}
          className="text-slate-800 text-xs font-semibold select-none flex items-center gap-1"
        >
          {label}
          {required && <span className="text-rose-500" aria-hidden="true">*</span>}
        </label>
        
        <div className="relative w-full rounded-lg shadow-xs">
          {icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={`h-11 w-full bg-white border border-slate-200 rounded-lg text-xs transition p-3 outline-none ${
              icon ? 'pl-10' : 'pl-3.5'
            } ${
              error 
                ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-100' 
                : 'border-slate-250 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
            } ${
              props.disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed border-slate-100' : 'text-slate-800'
            } ${className}`}
            {...props}
          />
        </div>

        {error && (
          <p 
            id={`${inputId}-error`}
            role="alert"
            className="text-[11px] font-medium text-rose-600 animate-slideDown"
          >
            ⚠️ {error}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";
export default InputField;
