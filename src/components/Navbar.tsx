import React, { useState } from 'react';
import { useApp, PageId } from '../context/AppContext';
import { SUPPORTED_CURRENCIES } from '../services/currencyService';
import { ThemeSelector } from './ThemeSelector';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    searchQuery,
    setSearchQuery,
    user,
    logout,
    preferredCurrency,
    setPreferredCurrency,
    setIsChatOpen,
    setIsVerificationModalOpen
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('explore');
    }
  };

  const navLinks: { id: PageId; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'explore', label: 'Explore', icon: '🗺️' },
    { id: 'ai-planner', label: 'AI Planner', icon: '🤖' },
    { id: 'crowd-escape', label: 'Crowd Escape', icon: '🛡️' },
    { id: 'my-trips', label: 'My Trips', icon: '✈️' },
    { id: 'saved', label: 'Saved', icon: '📍' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' }
  ];

  return (
    <header className="sticky top-0 z-30 bg-slate-900/70 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3 flex items-center justify-between gap-4">
      {/* Mobile Brand & Hamburger */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-white cursor-pointer"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
        <div
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center font-bold text-slate-950 text-sm shadow-md">
            ST
          </div>
          <span className="font-extrabold text-white text-base">SmartTour</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-lg hidden sm:block">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search destinations, temples, hill stations, beaches..."
          className="w-full bg-slate-950/40 border border-white/15 rounded-full py-2 pl-10 pr-4 text-xs md:text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 backdrop-blur-md transition-all shadow-inner"
        />
        <span className="absolute left-3.5 top-2.5 text-slate-400 text-sm pointer-events-none">
          🔍
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs cursor-pointer"
          >
            ✕
          </button>
        )}
      </form>

      {/* Action Header Items */}
      <div className="flex items-center gap-2 md:gap-2.5">
        {/* Theme Palette Switcher */}
        <ThemeSelector />

        {/* Currency Switcher Dropdown */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2.5 py-1.5 text-xs">
          <span className="text-sm">💱</span>
          <select
            value={preferredCurrency}
            onChange={(e) => setPreferredCurrency(e.target.value)}
            className="bg-transparent text-teal-300 font-bold text-xs focus:outline-none cursor-pointer pr-1"
            title="Choose default currency"
          >
            {Object.keys(SUPPORTED_CURRENCIES).map(code => (
              <option key={code} value={code} className="bg-slate-900 text-white">
                {code} ({SUPPORTED_CURRENCIES[code].symbol})
              </option>
            ))}
          </select>
        </div>

        {/* Ask AI Concierge Header Button */}
        <button
          onClick={() => setIsChatOpen(true)}
          className="flex items-center gap-1.5 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 text-teal-300 font-bold px-3.5 py-1.5 rounded-full text-xs transition-all shadow-sm cursor-pointer"
          title="Open AI Travel Concierge"
        >
          <span>🤖</span>
          <span className="hidden md:inline">AI Concierge</span>
        </button>

        {/* Quick Launch Trip Planner Button */}
        <button
          onClick={() => navigateTo('ai-planner')}
          className="hidden xl:flex items-center gap-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-full text-xs transition-all shadow-lg shadow-teal-500/20 transform hover:scale-103 cursor-pointer"
        >
          <span>✨ Plan Trip</span>
        </button>

        {/* User Pill / Login state */}
        {user ? (
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full pl-2.5 pr-1 py-1 backdrop-blur-md">
            <div className="text-right hidden sm:block max-w-[120px]">
              <div className="flex items-center gap-1 justify-end">
                <p className="text-xs font-bold text-white leading-tight truncate">{user.name}</p>
                {user.isVerified ? (
                  <span className="text-[10px] text-emerald-400 font-bold" title="Verified Account">✓</span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Verification Pending" />
                )}
              </div>
              <p className="text-[8px] text-teal-400 uppercase tracking-wider font-semibold truncate">
                {user.membership.split(' ')[0]}
              </p>
            </div>

            {/* Unverified verification trigger button if unverified */}
            {!user.isVerified && (
              <button
                onClick={() => setIsVerificationModalOpen(true)}
                className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold hover:bg-amber-500/30 transition-colors cursor-pointer"
                title="Verify Account"
              >
                <span>⚠️</span> Verify
              </button>
            )}

            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                onClick={() => navigateTo('dashboard')}
                className="w-7 h-7 rounded-full object-cover border border-teal-400/50 cursor-pointer"
                title="Open Dashboard"
              />
              {user.isVerified && (
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border border-slate-900 rounded-full flex items-center justify-center text-[7px] text-white" />
              )}
            </div>
            
            <button
              onClick={logout}
              className="p-1 text-slate-400 hover:text-rose-400 transition-colors text-xs cursor-pointer"
              title="Logout"
            >
              🚪
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => navigateTo('login')}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-slate-200 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => navigateTo('signup')}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-slate-950 bg-teal-500 hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20 cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-2xl border-b border-white/15 p-4 shadow-2xl space-y-3 animate-fade-in z-50">
          <form onSubmit={handleSearchSubmit} className="relative w-full mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="w-full bg-slate-950/60 border border-white/20 rounded-xl py-2 pl-10 pr-4 text-xs text-white"
            />
            <span className="absolute left-3.5 top-2 text-slate-400 text-xs">🔍</span>
          </form>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  navigateTo(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  currentPage === link.id
                    ? 'bg-teal-500/20 border-teal-500/40 text-teal-300'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => {
                setIsChatOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex-1 mr-2 py-2 bg-teal-500 text-slate-950 font-bold rounded-xl text-xs text-center cursor-pointer"
            >
              🤖 Open AI Concierge
            </button>
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="py-2 px-4 bg-white/10 text-rose-300 font-bold rounded-xl text-xs cursor-pointer"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigateTo('login');
                  setMobileMenuOpen(false);
                }}
                className="py-2 px-4 bg-white/10 text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
