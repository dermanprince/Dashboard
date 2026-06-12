import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClassName?: string;
  id?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidthClassName = 'max-w-lg',
  id
}: ModalProps) {
  // Listen for Escape key to dismiss
  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Disable layout scroll under open modals
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto select-none"
      id={id || `modal-${title.toLowerCase().replace(/\s+/g, '-')}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Absolute high-contrast translucent backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Styled Inner Container */}
      <div 
        className={`relative bg-white w-full rounded-2xl shadow-3xl border border-slate-100 overflow-hidden transform duration-300 scale-100 p-6 sm:p-8 animate-fadeIn ${maxWidthClassName}`}
      >
        {/* Header Block */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 id="modal-title" className="font-bold text-slate-900 text-[18px]">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 hover:bg-slate-100/60 p-1.5 rounded-xl transition duration-150 shrink-0"
            aria-label="Fermer la boîte de dialogue"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="pt-5" id="modal-content-panel">
          {children}
        </div>
      </div>
    </div>
  );
}
