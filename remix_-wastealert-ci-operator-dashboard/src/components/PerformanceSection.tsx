/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { CommunePerformance } from '../types';
import { BarChart3, HelpCircle, ArrowUpRight, ArrowDownRight, Compass } from 'lucide-react';

interface PerformanceSectionProps {
  communes: CommunePerformance[];
  onSelectCommune?: (communeNom: string | null) => void;
  selectedCommune?: string | null;
}

export default function PerformanceSection({
  communes,
  onSelectCommune,
  selectedCommune
}: PerformanceSectionProps) {
  
  // Decide badge icon based on success
  const getSuccessIndicator = (realise: number) => {
    if (realise >= 80) return "🟢";
    if (realise >= 60) return "🟡";
    if (realise >= 40) return "🟠";
    return "🔴";
  };

  // Get color hex specifically requested
  const getBarColorClassByValue = (val: number) => {
    if (val >= 80) return "bg-brand-green";      // Vert #2E7D32
    if (val >= 60) return "bg-brand-yellow";     // Jaune/Or #F57C00
    if (val >= 40) return "bg-brand-orange";     // Orange #FF9800
    return "bg-brand-red";                       // Rouge #D32F2F
  };

  // Construct a retro-ascii progress bar for a highly detailed Operator Look
  const makeAsciiProgressBar = (percent: number) => {
    const totalBlocks = 20;
    const filledBlocks = Math.round((percent / 100) * totalBlocks);
    const emptyBlocks = totalBlocks - filledBlocks;
    
    let barStr = "";
    for (let i = 0; i < filledBlocks; i++) barStr += "█";
    for (let i = 0; i < emptyBlocks; i++) barStr += "░";
    return `[${barStr}]`;
  };

  return (
    <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-emerald-50 rounded-lg text-brand-green">
            <BarChart3 className="w-5 h-5" />
          </span>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm md:text-base">Performance de la semaine</h3>
            <p className="text-xs text-brand-muted">Taux d'achèvement et couverture des ordures ménagères par commune</p>
          </div>
        </div>
        <div className="text-xs text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1">
          <Compass className="w-3.5 h-3.5" />
          <span>Mise à jour directe</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Modern Interactive Progress Bars */}
        <div className="space-y-4">
          {communes.map((commune) => {
            const isFocused = selectedCommune === commune.nom;
            const trendIsPositive = commune.tendance > 0;
            const barBgColor = getBarColorClassByValue(commune.realise);
            const indicator = getSuccessIndicator(commune.realise);

            return (
              <div 
                key={commune.nom}
                onClick={() => onSelectCommune && onSelectCommune(isFocused ? null : commune.nom)}
                className={`p-3 rounded-xl border border-slate-50 hover:border-slate-200 transition-all cursor-pointer group select-none ${
                  isFocused ? 'bg-slate-50 ring-1 ring-emerald-500/30' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-800 lg:text-sm">{commune.nom}</span>
                    <span className="text-xs">{indicator}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-800">{commune.realise}%</span>
                    <span className={`text-[10px] font-black font-mono flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                      trendIsPositive ? 'text-emerald-700 bg-emerald-50' : 'text-rose-600 bg-rose-50'
                    }`}>
                      {trendIsPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {trendIsPositive ? `+${commune.tendance}%` : `${commune.tendance}%`}
                    </span>
                  </div>
                </div>

                {/* Progress bar line */}
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${barBgColor}`}
                    style={{ width: `${commune.realise}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Operator ASCII Telemetry & Explainer */}
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl font-mono text-xs flex flex-col justify-between border border-slate-800">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5 uppercase text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Détail Télémétrie Communes
              </span>
              <span className="text-[10px] text-slate-500 font-mono">ECO-EBURNIE v1.9</span>
            </div>

            <div className="space-y-2 text-slate-350">
              {communes.map((c) => (
                <div key={c.nom} className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-slate-200 w-16">{c.nom}</span>
                  <span className="text-slate-500 font-mono hidden md:inline">
                    {makeAsciiProgressBar(c.realise)}
                  </span>
                  <span className={`font-bold ${
                    c.realise >= 80 ? 'text-emerald-400' :
                    c.realise >= 60 ? 'text-amber-400' :
                    c.realise >= 40 ? 'text-orange-400' :
                    'text-rose-400'
                  }`}>
                    {c.realise}% {getSuccessIndicator(c.realise)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-450 leading-relaxed font-sans">
            <span className="font-bold block text-slate-400 mb-1">Seuils opérationnels :</span>
            Vert (&gt;=80%) : Service optimal. Orange (40-59%) / Rouge (&lt;40%) : Nécessite une redirection prioritaire de la flotte vacante pour satisfaire les engagements contractuels de collecte.
          </div>
        </div>
      </div>
    </div>
  );
}
