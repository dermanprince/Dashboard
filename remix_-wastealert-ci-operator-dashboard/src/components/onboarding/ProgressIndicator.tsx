import React from 'react';
import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
}

export default function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const steps = [
    { title: "Personnel", number: 1 },
    { title: "Professionnel", number: 2 },
    { title: "Finalisation", number: 3 },
  ];

  return (
    <div className="w-full max-w-lg mx-auto mb-10 select-none">
      {/* Visual Stepper */}
      <div className="relative flex items-center justify-between">
        
        {/* Background Connecting Line */}
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
        
        {/* Active Progress Overlay Line */}
        <div 
          className="absolute left-0 top-1/2 h-0.5 bg-[#2E7D32] -translate-y-1/2 transition-all duration-500 ease-out z-0"
          style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}
        />

        {steps.map((s) => {
          const isCompleted = currentStep > s.number;
          const isActive = currentStep === s.number;
          
          return (
            <div key={s.number} className="relative z-10 flex flex-col items-center">
              
              {/* Step Circle Bubble */}
              <div 
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                  transition-all duration-300 border-2
                  ${isCompleted 
                    ? 'bg-[#2E7D32] border-[#2E7D32] text-white shadow-md' 
                    : isActive 
                    ? 'bg-white border-[#2E7D32] text-[#2E7D32] scale-110 shadow-lg' 
                    : 'bg-white border-slate-200 text-slate-400'
                  }
                `}
                id={`progress-bubble-${s.number}`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 stroke-[3px]" />
                ) : (
                  <span>{s.number}</span>
                )}
              </div>

              {/* Step Name Tag */}
              <span 
                className={`
                  text-xs font-semibold mt-2.5 transition-colors duration-200
                  ${isActive ? 'text-[#2E7D32]' : isCompleted ? 'text-slate-700' : 'text-slate-400'}
                `}
              >
                {s.title}
              </span>

            </div>
          );
        })}
      </div>

      {/* Numeric Indicator */}
      <div className="text-center mt-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Étape {currentStep} sur 3
        </span>
      </div>
    </div>
  );
}
