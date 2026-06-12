import React, { forwardRef } from 'react';

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
  icon?: React.ReactNode;
}

const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, options, error, icon, className = '', id, required, ...props }, ref) => {
    const selectId = id || `select-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <div className="flex flex-col gap-1.5 w-full text-left" id={`select-field-${selectId}`}>
        <label 
          htmlFor={selectId}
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
          <select
            ref={ref}
            id={selectId}
            required={required}
            aria-invalid={!!error}
            aria-describedby={error ? `${selectId}-error` : undefined}
            className={`h-11 w-full bg-white border border-slate-200 rounded-lg text-xs transition p-2.5 outline-none appearance-none ${
              icon ? 'pl-10 mr-1.5' : 'pl-3.5'
            } ${
              error 
                ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-100' 
                : 'border-slate-250 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
            } ${
              props.disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed border-slate-100' : 'text-slate-800'
            } ${className}`}
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23757575' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
              backgroundPosition: 'right 12px center',
              backgroundSize: '16px',
              backgroundRepeat: 'no-repeat',
              paddingRight: '36px'
            }}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p 
            id={`${selectId}-error`}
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

SelectField.displayName = "SelectField";
export default SelectField;
