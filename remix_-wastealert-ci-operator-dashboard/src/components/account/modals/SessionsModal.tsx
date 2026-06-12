import React, { useState } from 'react';
import { Laptop, Smartphone, AlertCircle, X, ShieldAlert } from 'lucide-react';
import Modal from '../../ui/Modal';
import { toast } from '../../../hooks/useToast';

interface SessionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SessionDevice {
  id: string;
  deviceType: 'desktop' | 'mobile';
  browser: string;
  location: string;
  lastActive: string;
  ip: string;
  isCurrent: boolean;
}

export default function SessionsModal({ isOpen, onClose }: SessionsModalProps) {
  const [sessions, setSessions] = useState<SessionDevice[]>([
    {
      id: 'sess-1',
      deviceType: 'desktop',
      browser: "Chrome sur MacOS",
      location: "📍 Abidjan, Côte d'Ivoire",
      lastActive: "Actif maintenant",
      ip: "196.102.14.88",
      isCurrent: true
    },
    {
      id: 'sess-2',
      deviceType: 'mobile',
      browser: "Safari sur iPhone",
      location: "📍 Cocody, Abidjan",
      lastActive: "Il y a 2 heures",
      ip: "172.99.112.190",
      isCurrent: false
    },
    {
      id: 'sess-3',
      deviceType: 'desktop',
      browser: "Firefox sur Windows",
      location: "📍 Yopougon, Abidjan",
      lastActive: "Hier",
      ip: "41.222.10.45",
      isCurrent: false
    }
  ]);

  const handleRevokeSession = (id: string, browserName: string) => {
    setSessions((prev) => prev.filter(s => s.id !== id));
    toast.success(`La session sur ${browserName} a été révoquée et déconnectée.`);
  };

  const handleRevokeAllOthers = () => {
    setSessions((prev) => prev.filter(s => s.isCurrent));
    toast.success("Toutes les autres sessions secondaires ont été révoquées.");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sessions actives" maxWidthClassName="max-w-lg">
      <div className="space-y-5 text-xs text-slate-800" id="sessions-modal-panel">
        
        <p className="text-slate-500 font-medium leading-relaxed leading-normal select-all">
          Voici la liste complète des terminaux connectés actuellement à votre compte WasteAlert CI. Vous pouvez déconnecter immédiatement un appareil s'il ne vous appartient pas.
        </p>

        {/* Device Items mapping */}
        <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden bg-white">
          {sessions.map((sess) => (
            <div key={sess.id} className="p-4 flex items-center justify-between gap-4 transition hover:bg-slate-50/50">
              <div className="flex items-center gap-3.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  sess.isCurrent ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-105 text-slate-500'
                }`}>
                  {sess.deviceType === 'desktop' ? <Laptop className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                </div>
                
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">{sess.browser}</span>
                    {sess.isCurrent && (
                      <span className="bg-emerald-205 text-emerald-800 text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                        Session actuelle
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-slate-450 font-medium text-[10px]">
                    <span>{sess.location}</span>
                    <span className="text-slate-200" aria-hidden="true">•</span>
                    <span>IP : {sess.ip}</span>
                    <span className="text-slate-200" aria-hidden="true">•</span>
                    <span className="text-emerald-700 font-bold">{sess.lastActive}</span>
                  </div>
                </div>
              </div>

              {/* Action column */}
              {!sess.isCurrent && (
                <button
                  onClick={() => handleRevokeSession(sess.id, sess.browser)}
                  className="px-2.5 py-1.5 border border-rose-200 hover:bg-rose-50 text-rose-600 hover:text-rose-700 font-bold rounded-lg transition text-[10px] uppercase tracking-wider shrink-0"
                  aria-label={`Déconnecter l'appareil ${sess.browser}`}
                >
                  Déconnecter
                </button>
              )}
            </div>
          ))}

          {sessions.length === 1 && (
            <div className="p-4 text-center text-slate-400 font-medium py-6 bg-slate-50" id="no-other-active">
              Aucun autre appareil n'est actuellement connecté.
            </div>
          )}
        </div>

        {/* Global disconnect secondary button */}
        {sessions.length > 1 && (
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-slate-100 justify-between">
            <p className="text-slate-400 text-[10px] font-semibold flex items-center gap-1">
              <ShieldAlert className="w-4 h-4 text-rose-500" /> Sécurité des locaux
            </p>
            <button
              onClick={handleRevokeAllOthers}
              className="w-full sm:w-auto px-4 py-2 border border-rose-600 bg-rose-50/50 hover:bg-rose-100/50 text-rose-700 hover:text-rose-800 font-extrabold rounded-lg text-xs transition"
            >
              Déconnecter toutes les autres sessions
            </button>
          </div>
        )}

      </div>
    </Modal>
  );
}
