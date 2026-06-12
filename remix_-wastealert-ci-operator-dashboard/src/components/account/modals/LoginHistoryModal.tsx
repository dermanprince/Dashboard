import React, { useState } from 'react';
import Modal from '../../ui/Modal';
import SelectField from '../../ui/SelectField';

interface LoginHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HistoryRow {
  id: string;
  datetime: string;
  device: string;
  location: string;
  ip: string;
  status: 'succes' | 'echec';
}

export default function LoginHistoryModal({ isOpen, onClose }: LoginHistoryModalProps) {
  const [filterDays, setFilterDays] = useState('7_days');

  // Static mock history lines as requested
  const historyData: HistoryRow[] = [
    { id: '1', datetime: "Aujourd'hui 14:32", device: "Chrome MacOS", location: "Abidjan", ip: "196.102.14.88", status: 'succes' },
    { id: '2', datetime: "Aujourd'hui 09:15", device: "Safari iPhone", location: "Abidjan", ip: "172.99.112.190", status: 'succes' },
    { id: '3', datetime: "Hier 17:48", device: "Firefox Windows", location: "Yopougon", ip: "41.222.10.45", status: 'succes' },
    { id: '4', datetime: "06/06 22:30", device: "Chrome Android", location: "Inconnu", ip: "88.221.90.103", status: 'echec' },
    { id: '5', datetime: "05/06 08:12", device: "Chrome MacOS", location: "Abidjan", ip: "196.102.14.88", status: 'succes' },
    { id: '6', datetime: "04/06 11:24", device: "Safari iPhone", location: "Cocody", ip: "172.99.112.190", status: 'succes' }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Historique de connexion" maxWidthClassName="max-w-xl">
      <div className="space-y-4 text-xs text-slate-800" id="login-history-panel">
        
        {/* Dynamic Days Filter selector */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-slate-400 font-semibold select-none">
            Analyse des logs de connexion
          </p>
          <div className="w-48">
            <SelectField
              label=""
              value={filterDays}
              onChange={(e) => setFilterDays(e.target.value)}
              options={[
                { value: '7_days', label: '7 derniers jours' },
                { value: '30_days', label: '30 derniers jours' },
                { value: '90_days', label: '90 derniers jours' }
              ]}
            />
          </div>
        </div>

        {/* Scrollable table container */}
        <div className="border border-slate-100 rounded-xl overflow-hidden bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-100 font-black text-[10px] uppercase tracking-wider">
                  <th className="py-3 px-4">Date / Heure</th>
                  <th className="py-3 px-4">Appareil</th>
                  <th className="py-3 px-4">Localisation</th>
                  <th className="py-3 px-4">IP</th>
                  <th className="py-3 px-4 text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[11px] font-semibold">
                {historyData.map((row) => {
                  const isSuccess = row.status === 'succes';
                  return (
                    <tr key={row.id} className="hover:bg-slate-50/50 transition duration-150">
                      <td className="py-3 px-4 text-slate-900 whitespace-nowrap">{row.datetime}</td>
                      <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.device}</td>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{row.location}</td>
                      <td className="py-3 px-4 text-slate-450 font-mono text-[10px] whitespace-nowrap">{row.ip}</td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isSuccess 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isSuccess ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          {isSuccess ? 'Succès' : 'Échec'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info label */}
        <p className="text-slate-400 text-[10px] font-medium leading-relaxed" id="rec-policy-logs">
          ℹ️ En cas de suspicion de connexion inattendue, changez immédiatement de mot de passe et révoquez les sessions actives depuis la fenêtre correspondante.
        </p>

      </div>
    </Modal>
  );
}
