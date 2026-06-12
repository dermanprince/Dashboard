/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camion, TruckStatus } from '../types';
import { 
  Truck, 
  Search, 
  MapPin, 
  User, 
  Phone, 
  AlertTriangle, 
  CheckCircle, 
  Coffee, 
  Fuel, 
  Compass,
  CircleDot
} from 'lucide-react';

interface FleetManagerProps {
  camions: Camion[];
  onSelectCamion: (camion: Camion | null) => void;
  onUpdateTruckStatus: (id: number, status: TruckStatus) => void;
  onRefreshFuel: (id: number) => void;
}

export default function FleetManager({
  camions,
  onSelectCamion,
  onUpdateTruckStatus,
  onRefreshFuel
}: FleetManagerProps) {
  const [filter, setFilter] = useState<'all' | 'actif' | 'pause' | 'panne'>('all');
  const [search, setSearch] = useState<string>('');

  const filtered = camions.filter(c => {
    const matchesFilter = filter === 'all' || c.statut === filter;
    const matchesSearch = 
      c.matricule.toLowerCase().includes(search.toLowerCase()) || 
      c.nomChauffeur.toLowerCase().includes(search.toLowerCase()) ||
      c.commune.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters Strip */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="search"
            placeholder="Rechercher matricule, chauffeur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Statut :</span>
          {(['all', 'actif', 'pause', 'panne'] as const).map((stat) => (
            <button
              key={stat}
              onClick={() => setFilter(stat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap capitalize transition-all ${
                filter === stat 
                  ? 'bg-brand-green text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {stat === 'all' ? 'Tous' : stat === 'actif' ? 'En Service' : stat === 'pause' ? 'En Pause' : 'En Panne'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Vehicles */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((camion) => {
          return (
            <div 
              key={camion.id}
              className="bg-white rounded-xl shadow-xs border border-slate-100 hover:border-slate-350 transition-all p-5 flex flex-col justify-between"
            >
              {/* Card Title */}
              <div>
                <div className="flex justify-between items-center pb-3 mb-3 border-b border-slate-50">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-emerald-50 text-brand-green rounded-lg">
                      <Truck className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{camion.matricule}</h4>
                      <p className="text-[10px] text-brand-muted font-bold uppercase">Camion {camion.id} • {camion.capacite} Tonnes</p>
                    </div>
                  </div>

                  {/* Status selection pill */}
                  <select
                    id={`truck-status-select-${camion.id}`}
                    value={camion.statut}
                    onChange={(e) => onUpdateTruckStatus(camion.id, e.target.value as TruckStatus)}
                    className={`text-[10px] font-bold px-2 py-1 rounded-md border-0 uppercase focus:ring-1 cursor-pointer ${
                      camion.statut === 'actif' ? 'bg-emerald-100 text-emerald-850 focus:ring-brand-green' :
                      camion.statut === 'pause' ? 'bg-amber-100 text-amber-850 focus:ring-brand-yellow' :
                      'bg-rose-100 text-rose-850 focus:ring-brand-red'
                    }`}
                  >
                    <option value="actif">Service</option>
                    <option value="pause">Pause</option>
                    <option value="panne">Panne</option>
                  </select>
                </div>

                {/* Details layout */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-450 font-medium">Chauffeur :</span>
                    <span className="font-bold text-slate-755 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {camion.nomChauffeur}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-450 font-medium">Équipage :</span>
                    <span className="font-semibold text-slate-600">{camion.equipe}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-450 font-medium">Contact dispatch :</span>
                    <span className="font-mono text-slate-700 font-semibold">{camion.telephone}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-450 font-medium">Zone assignée :</span>
                    <span className="font-bold text-brand-green flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-green/70" />
                      {camion.commune}
                    </span>
                  </div>

                  {/* Waste load percent gauge */}
                  <div className="pt-2">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                      <span>Remplissage caisse :</span>
                      <span className={camion.niveauDechets > 80 ? 'text-brand-orange' : 'text-slate-700'}>
                        {camion.niveauDechets}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          camion.niveauDechets > 85 ? 'bg-brand-red' : 
                          camion.niveauDechets > 60 ? 'bg-brand-orange' : 
                          'bg-brand-green'
                        }`}
                        style={{ width: `${camion.niveauDechets}%` }}
                      />
                    </div>
                  </div>

                  {/* Fuel gauge percent */}
                  <div className="pt-1">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-650 mb-1">
                      <span className="flex items-center gap-1">
                        <Fuel className="w-3.5 h-3.5 text-slate-400" /> Réservoir :
                      </span>
                      <span className={camion.carburant < 30 ? 'text-brand-red font-black animate-pulse' : 'text-slate-700'}>
                        {camion.carburant}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          camion.carburant < 30 ? 'bg-brand-red' : 'bg-sky-505 bg-emerald-500'
                        }`}
                        style={{ width: `${camion.carburant}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Actions Footer */}
              <div className="mt-4 pt-3 border-t border-slate-50 flex gap-2">
                <button
                  onClick={() => onSelectCamion(camion)}
                  className="w-full bg-emerald-55 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-1.5 rounded-lg text-xs transition"
                >
                  Suivre sur carte
                </button>
                {camion.carburant < 50 && (
                  <button
                    onClick={() => onRefreshFuel(camion.id)}
                    title="Ravitailler le carburant"
                    className="bg-sky-50 hover:bg-sky-100 text-sky-700 px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center"
                  >
                    <CircleDot className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
