import React from 'react';
import { CrowdLevel } from '../types';

interface CrowdBadgeProps {
  level: CrowdLevel;
  score?: number;
  showScore?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const CrowdBadge: React.FC<CrowdBadgeProps> = ({
  level,
  score,
  showScore = false,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3.5 py-1.5'
  };

  if (level === 'low') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-semibold rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 backdrop-blur-md ${sizeClasses[size]}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
        <span>Low Crowd</span>
        {showScore && score !== undefined && <span className="text-emerald-300/80 font-mono">({score}%)</span>}
      </span>
    );
  }

  if (level === 'moderate') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-semibold rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 backdrop-blur-md ${sizeClasses[size]}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
        <span>Moderate</span>
        {showScore && score !== undefined && <span className="text-amber-200/80 font-mono">({score}%)</span>}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 backdrop-blur-md ${sizeClasses[size]}`}
    >
      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 -ml-3.5 shadow-[0_0_8px_#f43f5e]" />
      <span>High Crowd</span>
      {showScore && score !== undefined && <span className="text-rose-200 font-mono font-bold">({score}%)</span>}
    </span>
  );
};
