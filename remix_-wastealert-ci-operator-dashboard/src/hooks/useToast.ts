import { useState, useCallback, useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

let subscribers: Function[] = [];
let staticToasts: ToastMessage[] = [];

// Static trigger helpers so we can add toast from anywhere in the application
export const toast = {
  success: (msg: string) => addGlobalToast(msg, 'success'),
  error: (msg: string) => addGlobalToast(msg, 'error'),
  info: (msg: string) => addGlobalToast(msg, 'info'),
  warning: (msg: string) => addGlobalToast(msg, 'warning')
};

function addGlobalToast(message: string, type: 'success' | 'error' | 'info' | 'warning') {
  const id = Math.random().toString(36).substring(2, 9);
  const newToast: ToastMessage = { id, type, message };
  staticToasts = [...staticToasts, newToast];
  
  subscribers.forEach(fn => fn(staticToasts));

  setTimeout(() => {
    staticToasts = staticToasts.filter(t => t.id !== id);
    subscribers.forEach(fn => fn(staticToasts));
  }, 4000);
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>(staticToasts);

  useEffect(() => {
    const handler = (newToasts: ToastMessage[]) => setToasts(newToasts);
    subscribers.push(handler);
    return () => {
      subscribers = subscribers.filter(fn => fn !== handler);
    };
  }, []);

  const removeToast = useCallback((id: string) => {
    staticToasts = staticToasts.filter(t => t.id !== id);
    setToasts(staticToasts);
    subscribers.forEach(fn => fn(staticToasts));
  }, []);

  return { 
    toasts, 
    removeToast,
    showSuccess: (msg: string) => addGlobalToast(msg, 'success'),
    showError: (msg: string) => addGlobalToast(msg, 'error')
  };
}
