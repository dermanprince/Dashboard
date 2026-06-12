/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Camion, Signalement } from '../types';
import { 
  Truck, 
  AlertTriangle, 
  Layers, 
  Tv, 
  MapPin, 
  Compass, 
  Maximize2, 
  Minimize2, 
  RotateCcw,
  CheckCircle2,
  Info
} from 'lucide-react';

interface MapAbidjanProps {
  camions: Camion[];
  signalements: Signalement[];
  onSelectCamion: (camion: Camion | null) => void;
  onSelectSignalement: (signalement: Signalement | null) => void;
  selectedCamion: Camion | null;
  selectedSignalement: Signalement | null;
  onQuickAssign?: (ticket: Signalement) => void;
}

export default function MapAbidjan({
  camions,
  signalements,
  onSelectCamion,
  onSelectSignalement,
  selectedCamion,
  selectedSignalement,
  onQuickAssign
}: MapAbidjanProps) {
  // Map settings
  const [showZones, setShowZones] = useState<boolean>(true);
  const [showTrucks, setShowTrucks] = useState<boolean>(true);
  const [showSignals, setShowSignals] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [zoomedCommune, setZoomedCommune] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'actif' | 'pause' | 'panne'>('all');

  // Communes boundaries with mock SVG path data for Abidjan
  const communesData = [
    {
      id: "abobo",
      nom: "Abobo",
      path: "M 200,40 L 500,40 L 460,140 L 260,130 Z",
      fill: "rgba(211, 47, 47, 0.08)",
      hoverFill: "rgba(211, 47, 47, 0.22)",
      stroke: "#D32F2F",
      center: { x: 340, y: 80 },
      desc: "Zone Nord - Flux élevé",
      perf: "43% Realisé"
    },
    {
      id: "cocody",
      nom: "Cocody",
      path: "M 460,140 L 780,150 L 740,260 L 510,240 Z",
      fill: "rgba(46, 125, 50, 0.08)",
      hoverFill: "rgba(46, 125, 50, 0.22)",
      stroke: "#2E7D32",
      center: { x: 610, y: 190 },
      desc: "Zone Est - Captage résidentiel",
      perf: "89% Realisé"
    },
    {
      id: "plateau",
      nom: "Plateau",
      path: "M 370,230 L 490,230 L 450,300 L 370,300 Z",
      fill: "rgba(71, 85, 105, 0.08)",
      hoverFill: "rgba(71, 85, 105, 0.22)",
      stroke: "#475569",
      center: { x: 420, y: 265 },
      desc: "Centre d'Affaires - Collecte nocturne",
      perf: "94% Realisé"
    },
    {
      id: "yopougon",
      nom: "Yopougon",
      path: "M 20,130 L 360,140 L 320,290 L 120,300 L 20,240 Z",
      fill: "rgba(245, 124, 0, 0.08)",
      hoverFill: "rgba(245, 124, 0, 0.22)",
      stroke: "#F57C00",
      center: { x: 170, y: 200 },
      desc: "Zone Ouest - Forte densité",
      perf: "58% Realisé"
    },
    {
      id: "treichville",
      nom: "Treichville",
      path: "M 320,330 L 460,320 L 430,420 L 330,420 Z",
      fill: "rgba(2, 132, 199, 0.08)",
      hoverFill: "rgba(2, 132, 199, 0.22)",
      stroke: "#0284c7",
      center: { x: 385, y: 360 },
      desc: "Port & Zone Industrielle",
      perf: "82% Realisé"
    },
    {
      id: "marcory",
      nom: "Marcory",
      path: "M 460,320 L 700,320 L 640,430 L 480,430 Z",
      fill: "rgba(245, 124, 0, 0.08)",
      hoverFill: "rgba(245, 124, 0, 0.22)",
      stroke: "#F57C00",
      center: { x: 550, y: 375 },
      desc: "Zone Sud - Secteur ECO Eburnie",
      perf: "75% Realisé"
    }
  ];

  const filteredCamions = camions.filter(c => {
    if (filterStatus === 'all') return true;
    return c.statut === filterStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'actif': return 'bg-brand-green border-white text-white';
      case 'pause': return 'bg-brand-yellow border-white text-white';
      case 'panne': return 'bg-brand-red border-white text-white';
      default: return 'bg-slate-400';
    }
  };

  const getPulsingClass = (status: string) => {
    switch (status) {
      case 'actif': return 'map-glow-green';
      case 'pause': return 'map-glow-yellow';
      case 'panne': return 'map-glow-red';
      default: return '';
    }
  };

  return (
    <div 
      id="abidjan-realtime-map-card"
      className={`bg-white rounded-xl shadow-xs border border-slate-100 transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 overflow-auto' : 'w-full'
      }`}
    >
      {/* Card Header */}
      <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-emerald-50 rounded-lg text-brand-green">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </span>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm md:text-base">Carte temps réel des camions</h3>
            <p className="text-xs text-brand-muted">Supervision de la flotte ECO Eburnie, Abidjan</p>
          </div>
        </div>

        {/* Action Widgets */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Layer controls */}
          <div className="flex items-center bg-slate-50 border border-slate-100 rounded-lg p-0.5 text-xs">
            <button 
              onClick={() => setShowZones(!showZones)} 
              title="Zones de communes"
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 ${
                showZones ? 'bg-white shadow-xs font-medium text-slate-800' : 'text-slate-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Zones</span>
            </button>
            <button 
              onClick={() => setShowTrucks(!showTrucks)}
              title="Camions de collecte"
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 ${
                showTrucks ? 'bg-white shadow-xs font-medium text-slate-800' : 'text-slate-400'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Flotte</span>
            </button>
            <button 
              onClick={() => setShowSignals(!showSignals)}
              title="Alertes urgentes" 
              className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 ${
                showSignals ? 'bg-white shadow-xs font-medium text-slate-800' : 'text-slate-400'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Alertes</span>
            </button>
          </div>

          {/* Filter Camion Statuses */}
          <select 
            id="map-truck-filter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-green"
          >
            <option value="all">Tous camions</option>
            <option value="actif">Actifs uniquement</option>
            <option value="pause">En pause</option>
            <option value="panne">En panne</option>
          </select>

          {/* Reset Map View */}
          <button 
            onClick={() => {
              setZoomedCommune(null);
              onSelectCamion(null);
              onSelectSignalement(null);
            }}
            title="Réinitialiser la vue"
            className="p-1.5 text-slate-500 hover:text-slate-850 hover:bg-slate-100 rounded-lg transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Toggle Fullscreen */}
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 text-slate-500 hover:text-slate-850 hover:bg-slate-100 rounded-lg transition"
            title={isFullscreen ? "Réduire" : "Plein écran"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Map Content Container */}
      <div className="relative bg-slate-50 border-b border-slate-100 overflow-hidden select-none" style={{ height: isFullscreen ? 'calc(100vh - 160px)' : '500px' }}>
        {/* Dynamic Watermark / Background grid */}
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        {/* Micro Map Coordinate HUD overlay */}
        <div className="absolute top-2 left-3 z-10 pointer-events-none bg-slate-900/90 backdrop-blur-xs text-[9px] text-white/80 font-mono px-2 py-1 rounded-sm shadow-xs hidden sm:block">
          SYS_WCI: COLD_INGRESS // LAT: 5.3453 // LON: -4.0244 // ECO_Eburnie
        </div>

        {/* Highlight notification when an entity is selected */}
        {(selectedCamion || selectedSignalement) && (
          <div className="absolute top-2 right-3 z-10 flex gap-2">
            <div className="bg-emerald-800 text-white text-xs px-2.5 py-1.5 rounded-lg shadow-md flex items-center gap-1.5 animate-fadeIn">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>
                {selectedCamion 
                  ? `Focus Camion: ${selectedCamion.matricule}` 
                  : `Focus Alerte: ${selectedSignalement?.id}`
                }
              </span>
              <button 
                onClick={() => {
                  onSelectCamion(null);
                  onSelectSignalement(null);
                }} 
                className="ml-1 hover:text-red-300 font-bold"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* SVG Live Map */}
        <svg 
          viewBox="0 0 800 500" 
          className="w-full h-full object-contain filter drop-shadow-sm transition-all duration-500"
          style={{ transform: zoomedCommune ? 'scale(1.25)' : 'scale(1)' }}
        >
          {/* Base lagoon / Lagune Ebrié Path */}
          <path 
            id="lagune-ebrie"
            d="M -20,380 
               C 100,380 140,290 200,290 
               C 280,290 320,350 380,350 
               C 440,350 480,250 520,250 
               C 560,250 600,290 640,290
               C 700,290 740,350 820,350 
               L 820,390 
               C 740,390 700,430 640,430 
               C 580,430 520,390 480,390 
               C 420,390 380,450 320,450 
               C 260,450 200,380 -20,380 Z" 
            fill="#dbeafe" 
            stroke="#93c5fd" 
            strokeWidth="2"
            opacity="0.95"
          />

          {/* Additional channels for accurate Abidjan lagoon shape */}
          <path
            id="baie-de-cocody"
            d="M 400,290 C 420,270 410,240 430,220 C 450,200 470,225 480,245 C 470,265 440,290 400,290 Z"
            fill="#dbeafe"
            stroke="#93c5fd"
            strokeWidth="1.5"
            opacity="0.9"
          />

          {/* bridges across the lagoon */}
          {/* Pont Houphouët-Boigny & Pont De Gaulle */}
          <g id="pont-houphouet-degaulle" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round">
            <line x1="390" y1="290" x2="380" y2="340" />
            <line x1="410" y1="290" x2="400" y2="340" />
            {/* Bridge labels */}
            <rect x="365" y="305" width="40" height="8" rx="2" fill="white" stroke="#94a3b8" strokeWidth="0.5" />
            <text x="385" y="311" fontFamily="sans-serif" fontSize="5" textAnchor="middle" fill="#475569" fontWeight="bold">Pt H-B / DG</text> 
          </g>

          {/* Pont Henri Konan Bédié */}
          <g id="pont-hkb" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round">
            <line x1="580" y1="285" x2="570" y2="325" />
            <rect x="555" y="295" width="30" height="8" rx="2" fill="white" stroke="#94a3b8" strokeWidth="0.5" />
            <text x="570" y="301" fontFamily="sans-serif" fontSize="5" textAnchor="middle" fill="#475569" fontWeight="bold">Pt HKB</text>
          </g>

          {/* Pont de Cocody / Alassane Ouattara */}
          <g id="pont-de-cocody" stroke="#475569" strokeWidth="3" strokeLinecap="round">
            <line x1="435" y1="240" x2="455" y2="280" />
            <rect x="428" y="250" width="34" height="8" rx="2" fill="white" stroke="#475569" strokeWidth="0.5" />
            <text x="445" y="256" fontFamily="sans-serif" fontSize="5" textAnchor="middle" fill="#0f172a" fontWeight="bold">Pt Cocody</text>
          </g>

          {/* Draw commune coverage polygons */}
          {showZones && communesData.map((commune) => {
            const isZoomed = zoomedCommune === commune.id;
            return (
              <g 
                key={commune.id} 
                onClick={() => setZoomedCommune(zoomedCommune === commune.id ? null : commune.id)}
                className="cursor-pointer group"
              >
                <path
                  d={commune.path}
                  fill={isZoomed ? commune.hoverFill : commune.fill}
                  stroke={commune.stroke}
                  strokeWidth={isZoomed ? "2.5" : "1.5"}
                  strokeDasharray={commune.id === 'plateau' ? '0' : '4,4'}
                  className="transition-all duration-300"
                />
                
                {/* Micro designation text for district */}
                <text
                  x={commune.center.x}
                  y={commune.center.y}
                  fontFamily="sans-serif"
                  fontSize="11"
                  fontWeight="bold"
                  fill="#1e293b"
                  textAnchor="middle"
                  className="transition-all duration-300 pointer-events-none drop-shadow-sm select-none"
                >
                  {commune.nom}
                </text>
                
                {/* Secondary detail showing performance index */}
                <text
                  x={commune.center.x}
                  y={commune.center.y + 13}
                  fontFamily="sans-serif"
                  fontSize="8.5"
                  fontWeight="600"
                  fill={commune.stroke}
                  textAnchor="middle"
                  className="hidden sm:inline transition-all duration-300 pointer-events-none select-none opacity-90"
                >
                  {commune.perf}
                </text>
              </g>
            );
          })}

          {/* Landmarks / Roads visualization lines */}
          <g id="roads-primary" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" pointerEvents="none">
            {/* Autoroute du Nord */}
            <path d="M 20,180 L 120,180 L 250,190 L 360,225 L 420,225" />
            {/* Boulevard Latrille */}
            <path d="M 460,100 Q 520,140 600,160 T 700,200" />
            {/* VGE (Boulevard Valéry Giscard d'Estaing) */}
            <path d="M 380,380 L 530,380 Q 640,380 730,410" />
          </g>

          {/* Renders active collection alert targets (circles) */}
          {showSignals && signalements.map((sig) => {
            const isSelected = selectedSignalement?.id === sig.id;
            return (
              <g 
                key={sig.id}
                onClick={() => onSelectSignalement(sig)}
                className="cursor-pointer group"
              >
                {/* Glowing alert outer circle */}
                <circle 
                  cx={sig.coordonnees.x} 
                  cy={sig.coordonnees.y} 
                  r={isSelected ? "18" : "11"} 
                  fill="rgba(211, 47, 47, 0.2)" 
                  className={sig.gravite === 'urgent' ? 'map-glow-red' : ''}
                />
                
                {/* Inner target circle */}
                <circle 
                  cx={sig.coordonnees.x} 
                  cy={sig.coordonnees.y} 
                  r="6" 
                  fill="#D32F2F" 
                  stroke="white" 
                  strokeWidth="1.5"
                  className="transition-all duration-200 group-hover:scale-125"
                />

                {/* Tiny type tag on hover or selection */}
                {(isSelected) && (
                  <g className="pointer-events-none">
                    <rect 
                      x={sig.coordonnees.x - 45} 
                      y={sig.coordonnees.y - 32} 
                      width="90" 
                      height="16" 
                      rx="4" 
                      fill="#1e293b" 
                    />
                    <text 
                      x={sig.coordonnees.x} 
                      y={sig.coordonnees.y - 21} 
                      fill="white" 
                      fontSize="7.5" 
                      fontWeight="bold" 
                      textAnchor="middle"
                    >
                      {sig.type} ⚠️
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Renders fleets of collection trucks */}
          {showTrucks && filteredCamions.map((truck) => {
            const isSelected = selectedCamion?.id === truck.id;
            return (
              <g 
                key={truck.id}
                id={`map-camion-${truck.id}`}
                onClick={() => onSelectCamion(truck)}
                className="cursor-pointer group"
              >
                {/* Pulsing state ring */}
                <circle
                  cx={truck.coordonnees.x}
                  cy={truck.coordonnees.y}
                  r={isSelected ? "15" : "11"}
                  fill={
                    truck.statut === 'actif' ? 'rgba(46, 125, 50, 0.15)' : 
                    truck.statut === 'pause' ? 'rgba(245, 124, 0, 0.15)' : 
                    'rgba(211, 47, 47, 0.15)'
                  }
                  className={getPulsingClass(truck.statut)}
                />

                {/* Truck marker base */}
                <circle 
                  cx={truck.coordonnees.x} 
                  cy={truck.coordonnees.y} 
                  r={isSelected ? "8" : "7"} 
                  fill={
                    truck.statut === 'actif' ? '#2E7D32' : 
                    truck.statut === 'pause' ? '#F57C00' : 
                    '#D32F2F'
                  }
                  stroke={isSelected ? '#ffffff' : '#f8fafc'}
                  strokeWidth="1.5"
                  className="transition-all duration-300"
                />

                {/* Little driver index to distinguish trucks */}
                <text
                  x={truck.coordonnees.x}
                  y={truck.coordonnees.y + 2.5}
                  fill="#ffffff"
                  fontSize="7"
                  fontFamily="monospace"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="pointer-events-none"
                >
                  {truck.id}
                </text>

                {/* Dynamic path arrow indicating displacement */}
                {truck.vitesse > 0 && truck.statut === 'actif' && (
                  <path
                    d={`M ${truck.coordonnees.x + 8},${truck.coordonnees.y - 8} L ${truck.coordonnees.x + 13},${truck.coordonnees.y - 8} L ${truck.coordonnees.x + 10},${truck.coordonnees.y - 12} Z`}
                    fill="#1b5e20"
                    transform={`rotate(${45}, ${truck.coordonnees.x}, ${truck.coordonnees.y})`}
                    className="animate-bounce"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Custom floating controls: detail panel for selected item inside the map frame */}
        {selectedCamion && (
          <div className="absolute bottom-4 left-4 z-20 bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-xl shadow-xl w-72 border border-slate-700/50 animate-fadeIn text-xs">
            <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-sm tracking-tight">{selectedCamion.matricule}</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase ${
                selectedCamion.statut === 'actif' ? 'bg-emerald-500/20 text-emerald-300' :
                selectedCamion.statut === 'pause' ? 'bg-orange-500/20 text-orange-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                Camion {selectedCamion.id} • {selectedCamion.statut}
              </span>
            </div>

            <div className="space-y-1.5 font-sans">
              <div className="flex justify-between">
                <span className="text-slate-400">Chauffeur:</span>
                <span className="font-semibold text-slate-100">{selectedCamion.nomChauffeur}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Équipiers:</span>
                <span className="font-semibold text-slate-100">{selectedCamion.equipe}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Contact:</span>
                <span className="font-semibold text-slate-100 font-mono">{selectedCamion.telephone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Secteur:</span>
                <span className="font-semibold text-slate-100">{selectedCamion.commune}</span>
              </div>
              
              {/* Charge gauge */}
              <div className="pt-1.5">
                <div className="flex justify-between text-[10px] text-slate-300 mb-0.5">
                  <span className="flex items-center gap-1">Déchets collectés:</span>
                  <span className="font-bold">{selectedCamion.niveauDechets}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      selectedCamion.niveauDechets > 85 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${selectedCamion.niveauDechets}%` }}
                  />
                </div>
              </div>

              {/* Fuel gauge */}
              <div>
                <div className="flex justify-between text-[10px] text-slate-300 mb-0.5">
                  <span>Niveau Carburant:</span>
                  <span className="font-bold">{selectedCamion.carburant}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      selectedCamion.carburant < 25 ? 'bg-red-500 animate-pulse' : 'bg-sky-500'
                    }`}
                    style={{ width: `${selectedCamion.carburant}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between pt-1 text-[10px] text-slate-400 font-mono">
                <span>Vitesse: {selectedCamion.vitesse} km/h</span>
                <span>Capacité: {selectedCamion.capacite} tonnes</span>
              </div>
            </div>

            <div className="mt-3 flex gap-2">
              <button 
                onClick={() => onSelectCamion(null)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-1 rounded transition text-center"
              >
                Fermer
              </button>
            </div>
          </div>
        )}

        {selectedSignalement && (
          <div className="absolute bottom-4 right-4 z-20 bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-xl shadow-xl w-72 border border-slate-700/50 animate-fadeIn text-xs">
            <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">
              <span className="font-bold text-red-400">{selectedSignalement.type}</span>
              <span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full text-[9px] uppercase font-bold">
                {selectedSignalement.id}
              </span>
            </div>

            <div className="space-y-1 bg-slate-800/40 p-2 rounded-lg mb-2">
              <p className="text-slate-300 text-[11px] italic">"{selectedSignalement.description}"</p>
            </div>

            <div className="space-y-1 mb-3">
              <div className="flex justify-between">
                <span className="text-slate-400">Quartier:</span>
                <span className="font-semibold text-slate-200">{selectedSignalement.commune}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Adresse:</span>
                <span className="font-semibold text-slate-200 truncate max-w-[150px]" title={selectedSignalement.localisation}>
                  {selectedSignalement.localisation}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Signalé par:</span>
                <span className="font-semibold text-slate-200">{selectedSignalement.signaleur}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Temps écoulé:</span>
                <span className="font-semibold text-amber-400 font-mono">{selectedSignalement.tempsEcoule}</span>
              </div>
            </div>

            <div className="flex gap-2">
              {onQuickAssign && selectedSignalement.gravite !== 'resolu' && (
                <button
                  onClick={() => onQuickAssign(selectedSignalement)}
                  className="w-full bg-brand-green hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg transition"
                >
                  📍 Assigner un camion
                </button>
              )}
              <button 
                onClick={() => onSelectSignalement(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-3 py-1.5 rounded-lg transition text-center"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Map Legend Footer */}
      <div className="p-3 bg-slate-50 rounded-b-xl border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between text-xs text-slate-500">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-brand-green border border-white shadow-xs" />
            <span>Camion Actif ({camions.filter(c => c.statut === 'actif').length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-brand-yellow border border-white shadow-xs" />
            <span>Camion en Pause ({camions.filter(c => c.statut === 'pause').length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-brand-red border border-white shadow-xs" />
            <span>Camion en Panne ({camions.filter(c => c.statut === 'panne').length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/20 border border-brand-red flex items-center justify-center p-0.5 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
            </span>
            <span>Signalement Urgent ({signalements.filter(s => s.gravite === 'urgent').length})</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate-405 font-mono text-[10px]">
          <Layers className="w-3.5 h-3.5 text-slate-400" />
          <span>Interactive : Double-cliquez pour recentrer la vue</span>
        </div>
      </div>
    </div>
  );
}
