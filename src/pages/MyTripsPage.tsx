import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';

export const MyTripsPage: React.FC = () => {
  const { savedItineraries, deleteItinerary, setActiveItinerary, navigateTo, showToast } = useApp();
  const [selectedTripId, setSelectedTripId] = useState<string | null>(
    savedItineraries.length > 0 ? savedItineraries[0].id : null
  );

  const selectedTrip = savedItineraries.find(t => t.id === selectedTripId) || savedItineraries[0];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-bold mb-2">
            <span>✈️</span> Travel Itinerary Manager
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            My Planned Trips & Itineraries
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Access your AI-generated schedules, crowd-optimized day plans, and budget forecasts.
          </p>
        </div>

        <button
          onClick={() => navigateTo('ai-planner')}
          className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-5 py-2.5 rounded-2xl text-xs sm:text-sm transition-all shadow-lg shadow-teal-500/20 self-start sm:self-auto cursor-pointer"
        >
          + Plan New Trip with AI
        </button>
      </div>

      {savedItineraries.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-white/10 p-8 space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-3xl mx-auto">
            🗺️
          </div>
          <h3 className="text-lg font-bold text-white">No saved trips yet</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Use our AI Trip Planner to create customized, crowd-free itineraries for Tirupati, Araku, Goa, Hyderabad, or any Indian destination.
          </p>
          <button
            onClick={() => navigateTo('ai-planner')}
            className="bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 font-bold px-6 py-3 rounded-2xl text-xs transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            Create Your First Smart Itinerary →
          </button>
        </div>
      ) : (
        /* Trips List and Selected Details */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 4 Cols: Trip Cards List */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
              Your Itineraries ({savedItineraries.length})
            </h3>

            {savedItineraries.map(trip => (
              <div
                key={trip.id}
                onClick={() => setSelectedTripId(trip.id)}
                className={`p-4 rounded-3xl border transition-all cursor-pointer space-y-3 ${
                  selectedTrip?.id === trip.id
                    ? 'bg-slate-900/90 border-teal-500 shadow-xl shadow-teal-500/10 scale-[1.02]'
                    : 'bg-slate-900/50 border-white/10 hover:bg-slate-900/80 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-teal-400 font-bold uppercase">{trip.travelDays} Days • {trip.budgetLevel}</span>
                    <h4 className="text-sm font-bold text-white mt-0.5 line-clamp-1">{trip.title}</h4>
                  </div>
                  <span className="text-xs text-teal-300 font-mono font-bold">₹{trip.totalEstimatedBudget.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
                  <span>📅 {trip.startDate}</span>
                  <span>👥 {trip.travelersCount} travelers</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right 8 Cols: Selected Trip Full Viewer */}
          {selectedTrip && (
            <div className="lg:col-span-8 bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/10">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">Active Viewing</span>
                  <h2 className="text-xl sm:text-2xl font-black text-white">{selectedTrip.title}</h2>
                  <p className="text-xs text-slate-300">
                    From <strong>{selectedTrip.startingLocation}</strong> to <strong>{selectedTrip.destination}</strong> • Transport: <strong>{selectedTrip.preferredTransport}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setActiveItinerary(selectedTrip);
                      navigateTo('ai-planner');
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold px-3.5 py-1.5 rounded-xl text-xs border border-white/15 cursor-pointer"
                  >
                    ✏️ Edit Plan
                  </button>
                  <button
                    onClick={() => deleteItinerary(selectedTrip.id)}
                    className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-semibold px-3.5 py-1.5 rounded-xl text-xs border border-rose-500/30 cursor-pointer"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>

              {/* Day Plans */}
              <div className="space-y-4">
                {selectedTrip.days.map((day) => (
                  <div key={day.dayNumber} className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-teal-300 uppercase">
                        Day {day.dayNumber}: {day.theme}
                      </h4>
                      <span className="text-xs font-mono text-white font-bold">~₹{day.dayBudget.toLocaleString()}</span>
                    </div>

                    <div className="space-y-2">
                      {day.activities.map(act => (
                        <div key={act.id} className="flex items-center justify-between gap-3 text-xs text-slate-300 py-1 border-b border-white/5 last:border-none">
                          <div className="flex items-center gap-2">
                            <span>{act.icon || '•'}</span>
                            <span className="text-slate-400 font-mono text-[11px]">{act.timeSlot.split('-')[0]}</span>
                            <strong className="text-white">{act.title}</strong>
                          </div>
                          <span className="text-slate-400 font-mono text-[11px]">₹{act.estimatedCost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
