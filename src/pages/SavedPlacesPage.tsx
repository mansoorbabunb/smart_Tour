import React from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { DestinationCard } from '../components/DestinationCard';

export const SavedPlacesPage: React.FC = () => {
  const { savedDestinationIds, navigateTo } = useApp();

  const savedDestinations = DESTINATIONS_DATA.filter(d => savedDestinationIds.includes(d.id));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold mb-2">
            <span>📍</span> Wishlist & Bookmarks
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Saved Tourist Spots ({savedDestinations.length})
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Keep track of your favorite temples, hill stations, beaches, and hidden gems.
          </p>
        </div>

        {savedDestinations.length > 0 && (
          <button
            onClick={() => navigateTo('ai-planner', { prefillDestination: savedDestinations[0].name })}
            className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
          >
            🤖 Plan Trip with Saved Spots
          </button>
        )}
      </div>

      {savedDestinations.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-white/10 p-8 space-y-4 max-w-xl mx-auto">
          <div className="text-4xl">🤍</div>
          <h3 className="text-lg font-bold text-white">Your wishlist is empty</h3>
          <p className="text-xs text-slate-400">
            Browse our curated destinations and click the heart icon on any card to save it here.
          </p>
          <button
            onClick={() => navigateTo('explore')}
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
          >
            Explore Destinations →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedDestinations.map(dest => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
};
