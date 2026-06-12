import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, Check } from 'lucide-react';

interface MultiSelectProps {
  label: string;
  selectedValues: string[];
  options: string[];
  onChange: (values: string[]) => void;
  error?: string;
  required?: boolean;
}

export default function MultiSelect({
  label,
  selectedValues,
  options,
  onChange,
  error,
  required
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleOption = (option: string) => {
    if (selectedValues.includes(option)) {
      onChange(selectedValues.filter(val => val !== option));
    } else {
      onChange([...selectedValues, option]);
    }
  };

  const handleRemoveValue = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selectedValues.filter(v => v !== val));
  };

  return (
    <div className="flex flex-col gap-1.5 w-full text-left relative" ref={containerRef} id={`multiselect-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <label className="text-slate-800 text-xs font-semibold select-none flex items-center gap-1">
        {label}
        {required && <span className="text-rose-500" aria-hidden="true">*</span>}
      </label>

      {/* Input container showcasing selected tags */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`min-h-11 w-full bg-white border rounded-lg text-xs p-1.5 flex flex-wrap items-center gap-1.5 cursor-pointer select-none relative pr-10 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-500/10 ${
          error ? 'border-rose-400' : 'border-slate-200'
        }`}
      >
        {selectedValues.length === 0 ? (
          <span className="text-slate-400 pl-2">Sélectionnez les communes...</span>
        ) : (
          selectedValues.map((val) => (
            <span
              key={val}
              className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full bg-emerald-550 min-h-6 text-[10px] font-bold text-white shadow-xs"
            >
              <span>{val}</span>
              <button
                type="button"
                onClick={(e) => handleRemoveValue(val, e)}
                className="hover:bg-emerald-700/60 p-0.5 rounded-full transition"
                aria-label={`Retirer la zone ${val}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))
        )}

        {/* Dropdown Chevron positioning */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {/* Dropdown Menu Option List */}
      {isOpen && (
        <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-slate-200 rounded-xl shadow-2xl z-30 max-h-56 overflow-y-auto p-1.5 space-y-0.5 animate-fadeIn">
          {options.map((option) => {
            const isSelected = selectedValues.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleToggleOption(option)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg text-left transition ${
                  isSelected 
                    ? 'bg-emerald-50 text-emerald-800' 
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{option}</span>
                {isSelected && <Check className="w-4 h-4 text-emerald-700" />}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p className="text-[11px] font-medium text-rose-600">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
