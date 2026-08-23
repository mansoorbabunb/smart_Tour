import React from 'react';
import { CrowdLevel, HourlyCrowd } from '../types';

interface CrowdIndicatorProps {
  score: number; // 0 to 100
  level: CrowdLevel;
  hourlyData?: HourlyCrowd[];
  compact?: boolean;
}

export const CrowdIndicator: React.FC<CrowdIndicatorProps> = ({
  score,
  level,
  hourlyData,
  compact = false
}) => {
  const getGradient = () => {
    if (score >= 70) return 'from-amber-500 to-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.5)]';
    if (score >= 40) return 'from-teal-400 to-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.4)]';
    return 'from-emerald-400 to-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.4)]';
  };

  const getLabelColor = () => {
    if (score >= 70) return 'text-rose-400';
    if (score >= 40) return 'text-amber-400';
    return 'text-emerald-400';
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-300 font-medium flex items-center gap-1.5">
          <span className="text-teal-400">📊</span> Live Crowd Index
        </span>
        <span className={`font-mono font-bold ${getLabelColor()}`}>
          {score}% Capacity
        </span>
      </div>

      {/* Progress Bar with frosted track */}
      <div className="w-full h-2.5 bg-slate-950/40 rounded-full p-0.5 border border-white/10 overflow-hidden relative">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${getGradient()} transition-all duration-700 ease-out`}
          style={{ width: `${Math.min(100, Math.max(5, score))}%` }}
        />
      </div>

      {!compact && (
        <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
          <span className="flex items-center gap-1 text-emerald-400/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> 0-39% Low
          </span>
          <span className="flex items-center gap-1 text-amber-400/90">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" /> 40-69% Mod
          </span>
          <span className="flex items-center gap-1 text-rose-400/90">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 inline-block" /> 70-100% High
          </span>
        </div>
      )}

      {/* Hourly Histogram if provided */}
      {!compact && hourlyData && hourlyData.length > 0 && (
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
            <span>Hourly Footfall Curve</span>
            <span className="text-teal-400 text-[10px] font-semibold uppercase tracking-wider">Today's Prediction</span>
          </div>

          <div className="flex items-end justify-between gap-1.5 h-16 pt-2 px-1 bg-slate-950/30 rounded-xl border border-white/5">
            {hourlyData.map((h, idx) => {
              const barHeight = Math.max(12, (h.percentage / 100) * 48);
              const barColor =
                h.level === 'high'
                  ? 'bg-rose-500/80 hover:bg-rose-400'
                  : h.level === 'moderate'
                  ? 'bg-amber-400/80 hover:bg-amber-300'
                  : 'bg-teal-400/80 hover:bg-teal-300';

              return (
                <div
                  key={idx}
                  className="flex-1 flex flex-col items-center gap-1 group relative cursor-pointer"
                >
                  {/* Tooltip on hover */}
                  <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-slate-900 text-[9px] text-white font-mono px-1.5 py-0.5 rounded border border-white/20 whitespace-nowrap z-20 shadow-lg">
                    {h.percentage}% • {h.level.toUpperCase()}
                  </div>

                  <div
                    className={`w-full rounded-t transition-all duration-300 ${barColor}`}
                    style={{ height: `${barHeight}px` }}
                  />
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter">
                    {h.label.replace(' ', '')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
