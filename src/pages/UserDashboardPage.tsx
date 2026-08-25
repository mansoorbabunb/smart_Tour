import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { SUPPORTED_CURRENCIES } from '../services/currencyService';
import { ThemeSelector } from '../components/ThemeSelector';

const AVAILABLE_CATEGORIES = [
  'Temples',
  'Hills',
  'Beaches',
  'Historical Places',
  'Nature',
  'Adventure'
];

export const UserDashboardPage: React.FC = () => {
  const {
    user,
    savedDestinationIds,
    savedItineraries,
    navigateTo,
    logout,
    updateUserProfile,
    preferredCurrency,
    setPreferredCurrency,
    setIsChatOpen,
    showToast,
    setIsVerificationModalOpen
  } = useApp();

  const [isEditingPreferences, setIsEditingPreferences] = useState(false);
  const [selectedCats, setSelectedCats] = useState<string[]>(user?.preferredCategories || ['Temples', 'Nature']);

  if (!user) {
    return (
      <div className="text-center py-20 bg-slate-900/60 rounded-3xl border border-white/10 p-8 space-y-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold text-white">Sign In Required</h2>
        <p className="text-xs text-slate-400">
          Sign in to access your customized travel dashboard, real-time database sync, and saved itineraries.
        </p>
        <button
          onClick={() => navigateTo('login')}
          className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  const handleSavePreferences = () => {
    updateUserProfile({ preferredCategories: selectedCats });
    setIsEditingPreferences(false);
    showToast('Travel preferences saved to Real-Time Database!', 'success');
  };

  const toggleCategory = (cat: string) => {
    if (selectedCats.includes(cat)) {
      setSelectedCats(prev => prev.filter(c => c !== cat));
    } else {
      setSelectedCats(prev => [...prev, cat]);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Real-Time Database Connection & Verification Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 backdrop-blur-xl px-5 py-3 rounded-2xl border border-teal-500/30 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono text-teal-300 font-bold">Firebase Real-Time DB:</span>
          <span className="text-white font-semibold">Live Firestore Synchronization</span>
        </div>

        <div className="flex items-center gap-2">
          {user.isVerified ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm">
              <span>✅</span>
              <span>Verified Account</span>
              {user.verifiedAt && (
                <span className="text-emerald-400/80 font-normal">
                  ({new Date(user.verifiedAt).toLocaleDateString()})
                </span>
              )}
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                <span>⚠️</span>
                <span>Verification Pending</span>
              </span>
              <button
                onClick={() => setIsVerificationModalOpen(true)}
                className="px-3 py-1 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md cursor-pointer"
              >
                Verify Now (OTP/Email) →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Banner Card */}
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-3xl object-cover border-2 border-teal-400/50 shadow-xl"
            />
            {user.isVerified && (
              <span
                className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-emerald-500 border-2 border-slate-900 rounded-full flex items-center justify-center text-xs text-white shadow-lg"
                title="Verified Account"
              >
                ✓
              </span>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-black text-white">{user.name}</h1>
              <span className="bg-teal-500/20 text-teal-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-teal-500/40">
                {user.membership}
              </span>
              {user.isVerified ? (
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                  ✓ Verified Explorer
                </span>
              ) : (
                <button
                  onClick={() => setIsVerificationModalOpen(true)}
                  className="bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-500/40 cursor-pointer"
                >
                  ⚠️ Unverified (Click to verify)
                </button>
              )}
            </div>
            <p className="text-xs text-slate-300 font-mono">{user.email}</p>
            <p className="text-[11px] text-teal-400/90 font-medium">
              Member of SmartTour AI Real-Time Explorer Program
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsChatOpen(true)}
            className="bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 font-bold px-4 py-2.5 rounded-2xl text-xs transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span>🤖 Ask AI Concierge</span>
          </button>
          <button
            onClick={() => navigateTo('ai-planner')}
            className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-5 py-2.5 rounded-2xl text-xs transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            + New Trip
          </button>
          <button
            onClick={logout}
            className="bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-4 py-2.5 rounded-2xl text-xs border border-white/10 transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* 4 Core Statistics Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-5 rounded-3xl space-y-1 shadow-lg">
          <span className="text-2xl">⏳</span>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Crowd Hours Saved</p>
          <p className="text-2xl font-black text-teal-400 font-mono">{user.crowdHoursSaved} hrs</p>
          <p className="text-[10px] text-emerald-400">Via AI Smart Routing</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-5 rounded-3xl space-y-1 shadow-lg">
          <span className="text-2xl">✈️</span>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Itineraries</p>
          <p className="text-2xl font-black text-white font-mono">{savedItineraries.length + (user.totalTripsCount || 0)}</p>
          <p className="text-[10px] text-teal-300">Synced to Firestore</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-5 rounded-3xl space-y-1 shadow-lg">
          <span className="text-2xl">📍</span>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Saved Places</p>
          <p className="text-2xl font-black text-rose-400 font-mono">{savedDestinationIds.length}</p>
          <p className="text-[10px] text-rose-300">Live Wishlist</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-5 rounded-3xl space-y-1 shadow-lg">
          <span className="text-2xl">🌱</span>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Carbon Offset</p>
          <p className="text-2xl font-black text-emerald-400 font-mono">{user.carbonSavedKg} kg</p>
          <p className="text-[10px] text-emerald-300">Eco-route efficiency</p>
        </div>
      </div>

      {/* Grid: Upcoming Trips & App Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Cols: Active & Upcoming Trips */}
        <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 space-y-5 shadow-2xl">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>🗺️</span> Real-Time Saved Trips & Schedules
            </h3>
            <button onClick={() => navigateTo('my-trips')} className="text-xs text-teal-400 font-semibold hover:underline cursor-pointer">
              View All ({savedItineraries.length}) →
            </button>
          </div>

          {savedItineraries.length > 0 ? (
            <div className="space-y-3">
              {savedItineraries.slice(0, 3).map(trip => (
                <div
                  key={trip.id}
                  onClick={() => navigateTo('my-trips')}
                  className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-teal-500/40 transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div>
                    <span className="text-[10px] text-teal-300 font-bold uppercase">{trip.travelDays} Days</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors">{trip.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Budget: ₹{trip.totalEstimatedBudget.toLocaleString()} • Real-Time Synced</p>
                  </div>
                  <span className="text-teal-400 group-hover:translate-x-1 transition-transform">➔</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 bg-slate-950/40 rounded-2xl border border-white/5 text-center space-y-2">
              <p className="text-xs text-slate-400">No scheduled trips in your real-time database yet.</p>
              <button
                onClick={() => navigateTo('ai-planner')}
                className="text-xs font-bold text-teal-400 hover:text-teal-300 cursor-pointer"
              >
                Plan your first itinerary with AI →
              </button>
            </div>
          )}
        </div>

        {/* Right 5 Cols: Preferences & Currency Settings */}
        <div className="lg:col-span-5 space-y-6">
          {/* UI Color Scheme & Theme Customization */}
          <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <span>🎨</span> UI Appearance & Colors
              </h3>
              <span className="text-[10px] text-teal-400 font-mono bg-teal-500/10 px-2 py-0.5 rounded-full border border-teal-500/20">
                Live Preview
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Customize the look and feel of SmartTour AI with vibrant gradient themes and contrast modes.
            </p>
            <ThemeSelector variant="expanded" />
          </div>

          {/* User Preferences Card */}
          <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <span>⚙️</span> Travel Preferences
              </h3>
              <button
                onClick={() => setIsEditingPreferences(!isEditingPreferences)}
                className="text-xs text-teal-400 font-semibold hover:underline cursor-pointer"
              >
                {isEditingPreferences ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {/* Preferred Currency Selector */}
            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-slate-300 block">
                Default Currency for App:
              </label>
              <select
                value={preferredCurrency}
                onChange={(e) => {
                  setPreferredCurrency(e.target.value);
                  showToast(`Default currency updated to ${e.target.value}`, 'success');
                }}
                className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-teal-300 font-bold focus:outline-none focus:border-teal-400 cursor-pointer"
              >
                {Object.values(SUPPORTED_CURRENCIES).map(c => (
                  <option key={c.code} value={c.code} className="bg-slate-900 text-white">
                    {c.flag} {c.code} ({c.symbol}) - {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Travel Style Categories */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <label className="text-xs font-bold text-slate-300 block">
                Interested Categories:
              </label>
              {isEditingPreferences ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {AVAILABLE_CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                          selectedCats.includes(cat)
                            ? 'bg-teal-500/25 border-teal-400 text-teal-300'
                            : 'bg-white/5 border-white/10 text-slate-400'
                        }`}
                      >
                        {selectedCats.includes(cat) ? '✓ ' : '+ '} {cat}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleSavePreferences}
                    className="w-full py-2 bg-teal-500 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Save Preferences to DB
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {(user.preferredCategories || []).map((cat, idx) => (
                    <span
                      key={idx}
                      className="bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs px-3 py-1 rounded-full font-medium"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Account Verification Status Box */}
          <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 space-y-3 shadow-xl">
            <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>🛡️</span> Security & Verification Status
            </h4>
            <div className="text-xs text-slate-300 space-y-2">
              <div className="flex items-center justify-between">
                <span>Identity Status:</span>
                {user.isVerified ? (
                  <span className="text-emerald-400 font-bold">✅ Verified</span>
                ) : (
                  <span className="text-amber-400 font-bold">⏳ Verification Pending</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span>Database Sync:</span>
                <span className="text-teal-300 font-mono">Real-Time Firestore</span>
              </div>
              {!user.isVerified && (
                <button
                  onClick={() => setIsVerificationModalOpen(true)}
                  className="w-full mt-2 py-2 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-500/40 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Open Verification Window →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
