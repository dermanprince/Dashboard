/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Signalement, Camion } from '../types';
import { 
  AlertTriangle, 
  MapPin, 
  User, 
  Clock, 
  CheckCircle, 
  Send,
  Plus,
  Compass,
  Info
} from 'lucide-react';

interface AlertsManagerProps {
  tickets: Signalement[];
  idleTrucks: Camion[];
  onDispatchAssign: (ticketId: string, truckId: number) => void;
  onSelectTicket?: (ticket: Signalement) => void;
  selectedTicket?: Signalement | null;
  compactMode?: boolean;
}

export function TicketThumbnail({ type }: { type: 'bac_vert' | 'decharge_plastique' | 'gravats' | 'pneus_vieux' }) {
  // SVG Mock representation of photo
  const styles = {
    bac_vert: {
      bg: 'from-emerald-800 to-green-950',
      text: '🗑️ Bac Vert',
      svg: (
        <svg viewBox="0 0 60 40" className="w-full h-full opacity-80">
          <rect x="20" y="8" width="20" height="26" rx="2" fill="#1b5e20" />
          <line x1="16" y1="8" x2="44" y2="8" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="25" cy="31" r="3" fill="#334155" />
          <circle cx="35" cy="31" r="3" fill="#334155" />
          <path d="M12,5 C18,2 25,6 30,3 C35,6 44,2 50,5" stroke="#f43f5e" strokeWidth="1.5" fill="none" />
        </svg>
      )
    },
    decharge_plastique: {
      bg: 'from-cyan-800 to-blue-950',
      text: '📦 Plastique',
      svg: (
        <svg viewBox="0 0 60 40" className="w-full h-full opacity-80">
          <ellipse cx="30" cy="25" rx="18" ry="10" fill="#0c4a6e" />
          <rect x="22" y="15" width="10" height="8" transform="rotate(15, 25, 15)" fill="#0ea5e9" opacity="0.8" />
          <rect x="34" y="20" width="8" height="12" transform="rotate(-10, 38, 26)" fill="#67e8f9" opacity="0.9" />
          <circle cx="30" cy="18" r="4" fill="#38bdf8" />
        </svg>
      )
    },
    gravats: {
      bg: 'from-amber-800 to-amber-950',
      text: '🧱 Gravats',
      svg: (
        <svg viewBox="0 0 60 40" className="w-full h-full opacity-80">
          <path d="M 10,34 L 25,12 L 40,22 L 54,34 Z" fill="#78350f" />
          <path d="M 22,34 L 35,18 L 48,34 Z" fill="#d97706" opacity="0.8" />
          <circle cx="15" cy="30" r="2.5" fill="#ca8a04" />
          <circle cx="43" cy="28" r="3" fill="#b45309" />
        </svg>
      )
    },
    pneus_vieux: {
      bg: 'from-slate-700 to-slate-900',
      text: '🛞 Pneus usagés',
      svg: (
        <svg viewBox="0 0 60 40" className="w-full h-full opacity-80">
          <circle cx="22" cy="22" r="10" fill="#0f172a" stroke="#475569" strokeWidth="3" />
          <circle cx="22" cy="22" r="4" fill="none" stroke="#475569" strokeWidth="1" />
          <circle cx="38" cy="24" r="11" fill="#020617" stroke="#334155" strokeWidth="3" />
          <circle cx="38" cy="24" r="4" fill="none" stroke="#334155" strokeWidth="1" />
        </svg>
      )
    }
  };

  const sel = styles[type] || styles.bac_vert;

  return (
    <div className={`w-28 h-18 rounded-lg bg-gradient-to-br ${sel.bg} border border-slate-750 shrink-0 relative overflow-hidden flex items-center justify-center`}>
      {sel.svg}
      <div className="absolute bottom-1 right-1.5 bg-black/75 px-1 py-0.5 rounded text-[8px] font-mono tracking-tight text-white/90">
        {sel.text}
      </div>
    </div>
  );
}

export default function AlertsManager({
  tickets,
  idleTrucks,
  onDispatchAssign,
  onSelectTicket,
  selectedTicket,
  compactMode = false
}: AlertsManagerProps) {
  const [showDispatchModalForId, setShowDispatchModalForId] = useState<string | null>(null);
  const [selectedTruckId, setSelectedTruckId] = useState<number | null>(null);

  const handleOpenAssign = (ticketId: string) => {
    setShowDispatchModalForId(ticketId);
    if (idleTrucks.length > 0) {
      setSelectedTruckId(idleTrucks[0].id);
    } else {
      setSelectedTruckId(null);
    }
  };

  const handleTriggerAssign = (ticketId: string) => {
    if (selectedTruckId) {
      onDispatchAssign(ticketId, selectedTruckId);
      setShowDispatchModalForId(null);
      setSelectedTruckId(null);
    }
  };

  // Switch display of tickets list based on filter
  const [ticketFilter, setTicketFilter] = useState<'all' | 'urgent' | 'resolu'>('urgent');

  const visibleTickets = tickets.filter(t => {
    if (ticketFilter === 'all') return true;
    return t.gravite === ticketFilter;
  });

  const getIconForType = (type: string) => {
    switch (type) {
      case 'Bac plein': return "🗑️";
      case 'Décharge sauvage': return "🚮";
      case 'Encombrants': return "🧱";
      case 'Dépôt sauvage': return "🛞";
      default: return "⚠️";
    }
  };

  return (
    <div id="alerts-dispatch-column" className="space-y-4">
      {/* List Header */}
      {!compactMode && (
        <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </span>
            <div>
              <h3 className="font-bold text-slate-800 text-sm md:text-base">Centre d'Administration des Alertes</h3>
              <p className="text-xs text-brand-muted">Registre de signalement citoyen & assignation rapide</p>
            </div>
          </div>
          <div className="flex gap-2">
            {(['urgent', 'all', 'resolu'] as const).map((kf) => (
              <button
                key={kf}
                onClick={() => setTicketFilter(kf)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition ${
                  ticketFilter === kf 
                    ? 'bg-rose-600 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {kf === 'urgent' ? 'Urgents' : kf === 'resolu' ? 'Résolus' : 'Voir Tous'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ticket listings */}
      <div className="space-y-4">
        {visibleTickets.length === 0 ? (
          <div className="bg-white rounded-xl shadow-xs p-8 text-center text-slate-400 border border-slate-100">
            <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <h4 className="font-bold text-slate-800 text-sm">Tous les signalements ont été traités !</h4>
            <p className="text-xs text-brand-muted mt-1">Aucune alerte urgente en attente d'assignation.</p>
          </div>
        ) : (
          visibleTickets.map((ticket) => {
            const isAssigned = !!ticket.assignedTruckId;
            const isDispatchOpen = showDispatchModalForId === ticket.id;

            return (
              <div 
                key={ticket.id}
                onClick={() => onSelectTicket && onSelectTicket(ticket)}
                className={`bg-white rounded-xl border p-4 transition-all duration-300 relative group cursor-pointer ${
                  selectedTicket?.id === ticket.id 
                    ? 'border-brand-green shadow-sm ring-1 ring-brand-green/30' 
                    : 'border-slate-100 hover:shadow-xs hover:border-slate-250'
                } ${ticket.gravite === 'urgent' && !isAssigned ? 'border-l-4 border-l-rose-500' : ''}`}
              >
                {/* Upper line: badge and timer */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                      ticket.gravite === 'urgent' 
                        ? 'bg-rose-100 text-rose-700 animate-pulse' 
                        : 'bg-emerald-100 text-emerald-850'
                    }`}>
                      {ticket.gravite === 'urgent' ? '🚨 URGENT' : 'SOLVED'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono font-medium">{ticket.id}</span>
                  </div>
                  <span className="text-slate-500 text-[11px] font-mono font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {ticket.tempsEcoule}
                  </span>
                </div>

                {/* Sub details */}
                <div className="flex gap-3 mt-3">
                  {/* Miniature Image representing reported dump */}
                  <TicketThumbnail type={ticket.photoType} />

                  <div className="overflow-hidden flex-1">
                    <h5 className="font-bold text-xs lg:text-[13px] text-slate-800 flex items-center gap-1">
                      <span>{getIconForType(ticket.type)}</span>
                      <span>{ticket.type}</span>
                    </h5>
                    
                    <p className="text-slate-500 text-[11px] font-medium leading-relaxed truncate group-hover:text-clip group-hover:whitespace-normal transition-all" title={ticket.description}>
                      {ticket.description}
                    </p>

                    <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-600 font-bold">
                      <MapPin className="w-3.5 h-3.5 text-brand-green/70 shrink-0" />
                      <span className="truncate">{ticket.localisation} ({ticket.commune})</span>
                    </div>

                    <div className="flex items-center gap-1 mt-1 text-[9px] text-slate-400 font-medium">
                      <User className="w-3 h-3 shrink-0" />
                      <span className="truncate">Par {ticket.signaleur}</span>
                    </div>
                  </div>
                </div>

                {/* Main Action Assignment */}
                {ticket.gravite === 'urgent' && (
                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                    {isAssigned ? (
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md w-full justify-center">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Pris en charge par Camion #{ticket.assignedTruckId}</span>
                      </div>
                    ) : (
                      <>
                        {!isDispatchOpen ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenAssign(ticket.id);
                            }}
                            className="w-full bg-brand-green hover:bg-emerald-700 text-white font-bold py-2 rounded-lg text-xs transition active:scale-95 text-center flex items-center justify-center gap-1.5 shadow-xs"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Assigner à un camion</span>
                          </button>
                        ) : (
                          <div 
                            onClick={(e) => e.stopPropagation()} 
                            className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col gap-2 w-full animate-fadeIn"
                          >
                            <label className="text-[10px] font-bold text-slate-655 uppercase tracking-wide">
                              Choisir véhicule disponible :
                            </label>
                            {idleTrucks.length === 0 ? (
                              <div className="text-[10px] text-brand-orange font-bold flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                <span>Aucute unité inactive. Tous les camions sont actifs ! Envoi à l'unité la plus proche...</span>
                              </div>
                            ) : null}

                            <div className="flex gap-2">
                              <select
                                id={`truck-dispatch-select-${ticket.id}`}
                                value={selectedTruckId || ''}
                                onChange={(e) => setSelectedTruckId(Number(e.target.value))}
                                className="flex-1 text-xs bg-white border border-slate-205 text-slate-705 px-2 py-1 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-green"
                              >
                                {idleTrucks.map((tc) => (
                                  <option key={tc.id} value={tc.id}>
                                    Camion #{tc.id} - {tc.nomChauffeur} ({tc.commune})
                                  </option>
                                ))}
                              </select>
                              <button
                                onClick={() => handleTriggerAssign(ticket.id)}
                                disabled={idleTrucks.length === 0}
                                className="bg-brand-green hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs font-bold px-3 py-1 rounded-md transition"
                              >
                                Envoyer
                              </button>
                              <button
                                onClick={() => setShowDispatchModalForId(null)}
                                className="bg-slate-200 hover:bg-slate-350 text-slate-600 text-xs font-bold px-3 py-1 rounded-md transition"
                              >
                                Annuler
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
