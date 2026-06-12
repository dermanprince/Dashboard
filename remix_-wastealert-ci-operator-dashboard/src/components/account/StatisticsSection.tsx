import React, { useState } from 'react';
import { BarChart3, Truck, CheckCircle, Lightbulb, Clock, ArrowUp, ArrowDown, HelpCircle } from 'lucide-react';
import SelectField from '../ui/SelectField';

interface UserStats {
  tournees: number;
  tickets: number;
  decisions: number;
  averageResponseTime: string;
  satisfaction: number;
}

interface StatisticsSectionProps {
  stats: UserStats;
}

interface DataPoint {
  month: string;
  count: number;
}

export default function StatisticsSection({ stats }: StatisticsSectionProps) {
  const [period, setPeriod] = useState('this_month');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 6 months activity data for dispatch tracking
  const chartData: DataPoint[] = [
    { month: 'Janv', count: 98 },
    { month: 'Févr', count: 112 },
    { month: 'Mars', count: 105 },
    { month: 'Avril', count: 121 },
    { month: 'Mai', count: 118 },
    { month: 'Juin', count: 127 }
  ];

  // SVG Chart calculation parameters
  const chartHeight = 120;
  const paddingLeft = 40;
  const paddingRight = 20;
  const widthStep = 60; // default step width per point
  
  const counts = chartData.map(d => d.count);
  const maxCount = Math.max(...counts) + 15;
  const minCount = Math.max(0, Math.min(...counts) - 20);
  const dataRange = maxCount - minCount;

  // Compute coordinate paths
  const points = chartData.map((d, index) => {
    const x = paddingLeft + index * widthStep;
    // Invert Y coordinate so 0 is at bottom
    const y = chartHeight - ((d.count - minCount) / dataRange) * chartHeight;
    return { x, y, month: d.month, count: d.count };
  });

  // SVG Path generator
  let pathD = '';
  points.forEach((p, i) => {
    if (i === 0) {
      pathD = `M ${p.x} ${p.y}`;
    } else {
      pathD += ` L ${p.x} ${p.y}`;
    }
  });

  // SVG Area path generator for a soft primary green ambient gradient under the trendline
  let areaD = '';
  if (points.length > 0) {
    areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;
  }

  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 space-y-6 text-xs text-slate-800"
      id="statistics-info-card"
    >
      {/* Block Header + Period dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 select-none">
        <div className="flex items-start gap-3.5 text-left">
          <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Mes performances
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Aperçu général de votre productivité et de l'impact des collectes d'Abidjan
            </p>
          </div>
        </div>

        <div className="w-48 self-end sm:self-auto shrink-0 z-10">
          <SelectField
            label=""
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            options={[
              { value: 'this_month', label: 'Ce mois' },
              { value: 'last_month', label: 'Mois dernier' },
              { value: '3_months', label: '3 derniers mois' },
              { value: 'this_year', label: 'Cette année' }
            ]}
          />
        </div>
      </div>

      {/* 4 elements Grid cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 select-none animate-fadeIn">
        
        {/* STAT CARD 1: Tournées */}
        <div className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col items-start gap-1 w-full text-left transition hover:border-[#2E7D32]/35 group">
          <div className="flex items-center justify-between w-full">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center font-bold">
              <Truck className="w-4.5 h-4.5" />
            </div>
            {/* Evolution indicators */}
            <span className="text-emerald-700 font-extrabold text-[10px] flex items-center gap-0.5">
              <ArrowUp className="w-3 h-3 stroke-[3px]" /> +12%
            </span>
          </div>

          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">
              {stats.tournees}
            </span>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              Tournées supervisées
            </p>
          </div>
          <span className="text-[10px] text-slate-400 font-bold mt-1.5 italic">vs mois dernier</span>
        </div>

        {/* STAT CARD 2: Tickets */}
        <div className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col items-start gap-1 w-full text-left transition hover:border-blue-500/25 group">
          <div className="flex items-center justify-between w-full">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
              <CheckCircle className="w-4.5 h-4.5" />
            </div>
            <span className="text-emerald-700 font-extrabold text-[10px] flex items-center gap-0.5">
              <ArrowUp className="w-3 h-3 stroke-[3px]" /> +8%
            </span>
          </div>

          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">
              {stats.tickets}
            </span>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              Tickets résolus
            </p>
          </div>
          <span className="text-[10px] text-slate-400 font-bold mt-1.5 italic">Efficacité terrain</span>
        </div>

        {/* STAT CARD 3: Decisions */}
        <div className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col items-start gap-1 w-full text-left transition hover:border-purple-500/25 group">
          <div className="flex items-center justify-between w-full">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
              <Lightbulb className="w-4.5 h-4.5" />
            </div>
            <span className="text-emerald-700 font-extrabold text-[10px] flex items-center gap-0.5">
              <ArrowUp className="w-3 h-3 stroke-[3px]" /> +15%
            </span>
          </div>

          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">
              {stats.decisions}
            </span>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              Actions de dispatch
            </p>
          </div>
          <span className="text-[10px] text-slate-400 font-bold mt-1.5 italic">Arbitrages logistiques</span>
        </div>

        {/* STAT CARD 4: Response Time */}
        <div className="bg-white border border-slate-150 p-5 rounded-2xl flex flex-col items-start gap-1 w-full text-left transition hover:border-amber-500/25 group">
          <div className="flex items-center justify-between w-full">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-[#F57C00] flex items-center justify-center font-bold">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <span className="text-emerald-700 font-extrabold text-[10px] flex items-center gap-0.5">
              <ArrowDown className="w-3 h-3 stroke-[3px]" /> -30m
            </span>
          </div>

          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">
              {stats.averageResponseTime}
            </span>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              Temps moyen de réponse
            </p>
          </div>
          <span className="text-[10px] text-[#2E7D32] font-semibold mt-1.5 italic">Rapide (Excellent)</span>
        </div>

      </div>

      {/* Bottom custom interactive visual Line Trend Chart */}
      <div className="border border-slate-100 rounded-2xl p-5 sm:p-6 bg-slate-50/50 mt-6 text-left relative" id="activities-custom-chart-wrapper">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Évolution hebdomadaire de votre activité</h4>
            <p className="text-[10px] text-slate-400 font-medium">Nombre de camions de collecte dépêchés par mois</p>
          </div>
          {/* Chart top Legend bar */}
          <div className="flex items-center gap-3 text-[10px] font-bold select-none text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-emerald-600 rounded-full inline-block" />
              <span>Nombre de tournées</span>
            </div>
          </div>
        </div>

        {/* Vector SVG canvas render */}
        <div className="w-full relative mt-2 pt-2 pb-1 bg-white border border-slate-100 rounded-xl px-4 py-3 select-none">
          <div className="overflow-x-auto">
            <div className="min-w-[420px] flex flex-col justify-end" style={{ height: `${chartHeight + 40}px` }}>
              <svg 
                className="w-full"
                height={chartHeight}
                viewBox={`0 0 380 ${chartHeight}`} 
                preserveAspectRatio="none"
              >
                {/* Embedded Linear gradient for soft background color under curve */}
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid guidelines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, gridIdx) => {
                  const y = chartHeight * ratio;
                  return (
                    <line 
                      key={gridIdx}
                      x1={paddingLeft} 
                      y1={y} 
                      x2={340} 
                      y2={y} 
                      stroke="#F0F0F0" 
                      strokeWidth="1" 
                    />
                  );
                })}

                {/* Render soft gradient area */}
                {areaD && (
                  <path 
                    d={areaD} 
                    fill="url(#chartGradient)" 
                  />
                )}

                {/* Main plot line */}
                {pathD && (
                  <path 
                    d={pathD} 
                    fill="none" 
                    stroke="#2E7D32" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                )}

                {/* Dot points with active hovering trigger hooks */}
                {points.map((p, idx) => {
                  const isHovered = hoveredIndex === idx;
                  return (
                    <g 
                      key={idx}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="cursor-pointer"
                    >
                      {/* Interactive click area radius */}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r="12" 
                        fill="transparent" 
                      />
                      {/* Double visual radius */}
                      {isHovered && (
                        <circle 
                          cx={p.x} 
                          cy={p.y} 
                          r="8" 
                          fill="#81C784" 
                          opacity="0.5" 
                        />
                      )}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r="4" 
                        fill="#1B5E20" 
                        stroke="#FFFFFF" 
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Bottom horizontal months text label indicator */}
              <div className="flex items-center justify-between text-[10px] text-slate-450 font-bold px-[25px] sm:px-[35px] pt-2 border-t border-slate-100 bg-slate-50/20 py-2">
                {chartData.map((d, index) => (
                  <div key={index} className="w-[60px] text-center select-none">
                    {d.month}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Absolute floating tooltip overlay based on points hover states */}
          {hoveredIndex !== null && (
            <div 
              className="absolute bg-slate-900 text-teal-30 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-xl border border-slate-800 pointer-events-none z-10 animate-scaleUp text-center"
              style={{
                left: `${points[hoveredIndex].x - 17}px`,
                top: `${points[hoveredIndex].y - 30}px`,
              }}
            >
              <p className="text-slate-300 font-medium text-[9px]">{points[hoveredIndex].month}</p>
              <p className="text-white text-xs">{points[hoveredIndex].count} tournées</p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
