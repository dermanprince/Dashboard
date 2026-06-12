import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToast, ToastMessage } from '../../hooks/useToast';

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full select-none" id="toast-outer-container">
      {toasts.map((toast: ToastMessage) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 p-4 rounded-xl border shadow-xl transition-all duration-300 move-up bg-white text-xs ${
              isSuccess ? 'border-emerald-100 bg-emerald-50/50 text-emerald-900' :
              isError ? 'border-rose-100 bg-rose-50/50 text-rose-900' :
              isWarning ? 'border-amber-100 bg-amber-50/50 text-amber-900' :
              'border-blue-100 bg-blue-50/50 text-blue-900'
            }`}
            id={`toast-item-${toast.id}`}
          >
            <div className="shrink-0 mt-0.5 animate-pulse">
              {isSuccess && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              {isError && <AlertCircle className="w-4 h-4 text-rose-600" />}
              {isWarning && <AlertTriangle className="w-4 h-4 text-amber-600" />}
              {!isSuccess && !isError && !isWarning && <Info className="w-4 h-4 text-blue-600" />}
            </div>

            <div className="flex-1 font-semibold leading-relaxed">
              {toast.message}
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 text-slate-400 hover:text-slate-600 p-0.5 rounded-lg hover:bg-slate-100/50 transition"
              aria-label="Fermer la notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
