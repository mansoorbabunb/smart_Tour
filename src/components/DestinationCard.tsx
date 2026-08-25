import React from 'react';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { CrowdBadge } from './CrowdBadge';

interface DestinationCardProps {
  destination: Destination;
  variant?: 'grid' | 'compact' | 'featured';
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  variant = 'grid'
}) => {
  const { navigateTo, toggleSaveDestination, isSaved, showToast } = useApp();
  const saved = isSaved(destination.id);

  if (variant === 'compact') {
    return (
      <div
        onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
        className="w-48 flex-shrink-0 bg-slate-900/60 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-teal-500/50 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-teal-500/10 hover:-translate-y-1"
      >
        <div className="h-28 relative overflow-hidden bg-slate-800">
          <img
            src={destination.heroImage}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-2 right-2">
            <CrowdBadge level={destination.currentCrowdLevel} size="sm" />
          </div>
        </div>
        <div className="p-3">
          <h4 className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors truncate">
            {destination.name}
          </h4>
          <p className="text-[10px] text-slate-400 truncate mt-0.5">
            {destination.flagEmoji ? `${destination.flagEmoji} ` : ''}{destination.city}, {destination.country || destination.state}
          </p>
          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="text-amber-300 font-bold">⭐ {destination.rating}</span>
            <span className="text-teal-400 font-medium">{destination.category}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-teal-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 flex flex-col group hover:-translate-y-1.5">
      {/* Card Hero Image */}
      <div className="h-52 relative overflow-hidden bg-slate-800">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
          <span className="bg-slate-950/70 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-teal-300 border border-teal-500/30">
            {destination.category}
          </span>
          <div className="flex items-center gap-2">
            <CrowdBadge
              level={destination.currentCrowdLevel}
              score={destination.currentCrowdScore}
              showScore
              size="sm"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveDestination(destination.id);
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
                saved
                  ? 'bg-rose-500/30 border-rose-500/50 text-rose-400 scale-110 shadow-lg shadow-rose-500/30'
                  : 'bg-slate-900/70 border-white/20 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title={saved ? 'Remove from Saved' : 'Save to Wishlist'}
            >
              {saved ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {/* Bottom Hero Info inside Image */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-1 font-medium">
              {destination.flagEmoji || '📍'} {destination.city}, {destination.country || destination.state}
            </span>
            <span className="bg-amber-400/20 backdrop-blur-md text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-bold text-[11px] flex items-center gap-1">
              ⭐ {destination.rating} <span className="text-[9px] text-amber-200/70 font-normal">({(destination.reviewsCount / 1000).toFixed(0)}k)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3
            onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
            className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors cursor-pointer line-clamp-1"
          >
            {destination.name}
          </h3>
          <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-white/10 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="text-teal-400">⏱️</span>
              <span className="truncate">Dur: {destination.estimatedVisitDuration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-amber-400">🎟️</span>
              <span className="truncate">{destination.entryFee.split('/')[0]}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2 border-t border-white/10 flex items-center gap-2">
          <button
            onClick={() => navigateTo('crowd-escape', { destinationId: destination.id })}
            className="flex-1 bg-teal-500 hover:bg-teal-400 text-slate-950 py-2 px-2.5 rounded-xl font-bold text-xs transition-all shadow-md shadow-teal-500/20 flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>🛡️</span>
            <span>Check Crowd</span>
          </button>

          <button
            onClick={() => {
              navigateTo('ai-planner', { prefillDestination: destination.name });
              showToast(`Preloaded "${destination.name}" into AI Trip Planner!`, 'success');
            }}
            className="bg-white/10 hover:bg-white/20 text-white py-2 px-3 rounded-xl font-semibold text-xs border border-white/15 transition-all flex items-center gap-1 cursor-pointer"
            title="Plan Trip with AI"
          >
            <span>🤖 Plan</span>
          </button>

          <button
            onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
            className="bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white py-2 px-2.5 rounded-xl text-xs border border-white/10 transition-colors cursor-pointer"
            title="View Full Details"
          >
            Details →
          </button>
        </div>
      </div>
    </div>
  );
};
