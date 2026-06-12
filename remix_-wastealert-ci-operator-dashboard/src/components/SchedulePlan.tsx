/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Clock3, 
  Plus, 
  UserCheck, 
  Compass,
  Briefcase
} from 'lucide-react';
import { Camion } from '../types';

interface SchedulePlanProps {
  camions: Camion[];
}

interface ShiftBlock {
  id: string;
  camionId: number;
  camionMatricule: string;
  chauffeur: string;
  commune: string;
  shiftType: 'Matin' | 'Après-midi' | 'Nuit';
  timeSlot: string;
  status: 'Confirmé' | 'En attente' | 'Terminé';
}

export default function SchedulePlan({ camions }: SchedulePlanProps) {
  const [shifts, setShifts] = useState<ShiftBlock[]>([
    { id: '1', camionId: 1, camionMatricule: "CC-1025-CI", chauffeur: "Koffi Mensah", commune: "Cocody", shiftType: 'Matin', timeSlot: '06:00 - 14:00', status: 'Confirmé' },
    { id: '2', camionId: 4, camionMatricule: "MC-2045-CI", chauffeur: "Amadou Touré", commune: "Marcory", shiftType: 'Après-midi', timeSlot: '14:00 - 22:00', status: 'Confirmé' },
    { id: '3', camionId: 7, camionMatricule: "YP-3058-CI", chauffeur: "Kassim Sylla", commune: "Yopougon", shiftType: 'Matin', timeSlot: '06:00 - 14:00', status: 'Confirmé' },
    { id: '4', camionId: 11, camionMatricule: "AB-4029-CI", chauffeur: "Sékou Sangaré", commune: "Abobo", shiftType: 'Nuit', timeSlot: '22:00 - 06:00', status: 'Confirmé' },
    { id: '5', camionId: 14, camionMatricule: "PL-5012-CI", chauffeur: "Mathieu Gbon", commune: "Plateau", shiftType: 'Matin', timeSlot: '06:00 - 14:00', status: 'Confirmé' },
    { id: '6', camionId: 15, camionMatricule: "TR-6022-CI", chauffeur: "Ismaël Diallo", commune: "Treichville", shiftType: 'Après-midi', timeSlot: '14:00 - 22:00', status: 'En attente' }
  ]);

  const [filterShift, setFilterShift] = useState<'Tous' | 'Matin' | 'Après-midi' | 'Nuit'>('Tous');

  const filteredShifts = shifts.filter(s => {
    if (filterShift === 'Tous') return true;
    return s.shiftType === filterShift;
  });

  const getShiftBadgeStyle = (type: string) => {
    switch (type) {
      case 'Matin': return 'bg-amber-100 text-amber-850';
      case 'Après-midi': return 'bg-sky-100 text-sky-850';
      default: return 'bg-indigo-100 text-indigo-850';
    }
  };

  return (
    <div className="space-y-6">
      {/* Schedule Header and Shift filters */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-emerald-50 text-brand-green rounded-lg">
            <Calendar className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Planification des Équipes</h3>
            <p className="text-xs text-brand-muted">Grille des quarts horaires de collecte de la flotte ECO Eburnie</p>
          </div>
        </div>

        <div className="flex gap-2">
          {(['Tous', 'Matin', 'Après-midi', 'Nuit'] as const).map((sf) => (
            <button
              key={sf}
              onClick={() => setFilterShift(sf)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                filterShift === sf 
                  ? 'bg-brand-green text-white' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {sf}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Columns - Shift Grid list */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-xs border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-50 flex items-center justify-between">
              <span className="font-bold text-xs text-slate-800 uppercase tracking-wide">Quarts de travail planifiés</span>
              <span className="text-xs text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Ronde active de 24 Heures</span>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredShifts.map((shift) => (
                <div key={shift.id} className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/55 transition">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${getShiftBadgeStyle(shift.shiftType)}`}>
                      {shift.shiftType}
                    </span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-850 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {shift.chauffeur}
                      </h4>
                      <p className="text-[10px] text-brand-muted font-bold tracking-tight mt-0.5">
                        Camion {shift.camionId} • {shift.camionMatricule}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-semibold text-slate-800 flex items-center gap-1 justify-end">
                        <Clock3 className="w-3.5 h-3.5 text-slate-400" />
                        {shift.timeSlot}
                      </p>
                      <span className="text-[10px] text-brand-green font-bold flex items-center gap-0.5 justify-end mt-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        {shift.commune}
                      </span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                      shift.status === 'Confirmé' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {shift.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Team roster cards list */}
        <div className="space-y-4">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-850">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5 mb-3.5">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-xs uppercase tracking-wider text-slate-100">Disponibilité Équipes</span>
            </div>

            <p className="text-[11px] text-slate-405 leading-relaxed font-medium mb-3">
              Liste des chauffeurs certifiés ECO Eburnie disponibles pour combler les signalements spontanés :
            </p>

            <div className="space-y-3">
              {camions.slice(0, 6).map((truck) => (
                <div key={truck.id} className="p-3 bg-slate-800/40 hover:bg-slate-800/80 rounded-lg border border-slate-800 flex items-center justify-between text-xs transition">
                  <div className="overflow-hidden pr-2">
                    <p className="font-bold text-slate-205 truncate">{truck.nomChauffeur}</p>
                    <span className="text-[10px] text-slate-501 text-slate-400 block mt-0.5 truncate">
                      {truck.equipe} • {truck.commune}
                    </span>
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                    truck.statut === 'actif' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-orange-500/10 text-orange-400'
                  }`}>
                    {truck.statut === 'actif' ? 'En Route' : 'Libre / Pause'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
