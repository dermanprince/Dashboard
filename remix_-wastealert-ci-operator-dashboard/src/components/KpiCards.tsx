/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Truck, 
  CheckCircle2, 
  AlertTriangle, 
  Home, 
  ArrowUpRight 
} from 'lucide-react';

interface KpiCardsProps {
  activeTrucks: number;
  totalTrucks: number;
  completedRounds: number;
  totalRounds: number;
  urgentTicketsCount: number;
  householdsServed: number;
  onCardClick?: (type: string) => void;
  activeFilter?: string | null;
}

export default function KpiCards({
  activeTrucks,
  totalTrucks,
  completedRounds,
  totalRounds,
  urgentTicketsCount,
  householdsServed,
  onCardClick,
  activeFilter
}: KpiCardsProps) {
  
  // Calculate dynamic percentages
  const availabilityPercent = Math.round((activeTrucks / totalTrucks) * 100) || 80;
  const realizationPercent = Math.round((completedRounds / totalRounds) * 100) || 67;

  const cardStyle = "min-h-[140px] bg-white rounded-xl shadow-xs border border-slate-100 p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-md select-none";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* KPI Card 1: Camions Actifs */}
      <div 
        id="kpi-card-trucks"
        onClick={() => onCardClick && onCardClick('trucks')}
        className={`${cardStyle} ${activeFilter === 'trucks' ? 'ring-2 ring-emerald-600 bg-emerald-50/20' : ''}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Camions Actifs</span>
          <span className="p-2 bg-emerald-50 rounded-lg text-emerald-800">
            <Truck className="w-5 h-5" />
          </span>
        </div>
        <div className="mt-2">
          <p className="text-3xl font-black text-slate-800 tracking-tight">
            {activeTrucks}/{totalTrucks}
          </p>
          <span className="text-xs font-bold text-emerald-700 mt-1 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> ↑ {availabilityPercent}% disponibilité
          </span>
        </div>
      </div>

      {/* KPI Card 2: Tournées du Jour */}
      <div 
        id="kpi-card-rounds"
        onClick={() => onCardClick && onCardClick('rounds')}
        className={`${cardStyle} ${activeFilter === 'rounds' ? 'ring-2 ring-brand-yellow bg-orange-50/10' : ''}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tournées du Jour</span>
          <span className="p-2 bg-amber-50 rounded-lg text-brand-yellow">
            <CheckCircle2 className="w-5 h-5" />
          </span>
        </div>
        <div className="mt-2">
          <p className="text-3xl font-black text-slate-800 tracking-tight">
            {completedRounds}/{totalRounds}
          </p>
          <span className="text-xs font-bold text-brand-yellow mt-1 flex items-center gap-0.5">
            {realizationPercent}% réalisé
          </span>
        </div>
      </div>

      {/* KPI Card 3: Signalements Urgents (REDS) */}
      <div 
        id="kpi-card-urgents"
        onClick={() => onCardClick && onCardClick('urgents')}
        className={`${cardStyle} border-l-4 border-l-rose-600 bg-rose-50/10 ${
          activeFilter === 'urgents' ? 'ring-2 ring-rose-600 bg-rose-50/30' : 'hover:border-rose-300'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-rose-800 uppercase tracking-wider">Signalements Urgents</span>
          <span className="p-2 bg-rose-100 rounded-lg text-rose-750">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </span>
        </div>
        <div className="mt-2">
          <p className="text-3xl font-black text-rose-600 tracking-tight">
            {urgentTicketsCount}
          </p>
          <span className="text-xs font-bold text-rose-600 mt-1 uppercase tracking-wide flex items-center gap-1.5">
            <span className="w-2 h-2 bg-rose-600 rounded-full animate-ping" /> Action requise
          </span>
        </div>
      </div>

      {/* KPI Card 4: Ménages Servis */}
      <div 
        id="kpi-card-households"
        onClick={() => onCardClick && onCardClick('households')}
        className={`${cardStyle} ${activeFilter === 'households' ? 'ring-2 ring-sky-600 bg-sky-50/20' : ''}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ménages servis ce mois</span>
          <span className="p-2 bg-sky-50 rounded-lg text-sky-850">
            <Home className="w-5 h-5 text-sky-600" />
          </span>
        </div>
        <div className="mt-2">
          <p className="text-3xl font-black text-slate-800 tracking-tight">
            {householdsServed.toLocaleString()}
          </p>
          <span className="text-xs font-bold text-sky-700 mt-1">
            +234 nouveaux ce mois
          </span>
        </div>
      </div>

    </div>
  );
}
