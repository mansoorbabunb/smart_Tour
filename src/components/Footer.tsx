import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <footer className="mt-16 border-t border-white/10 bg-slate-950/60 backdrop-blur-xl text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-teal-500 rounded-xl flex items-center justify-center font-bold text-slate-950">
              ST
            </div>
            <span className="text-lg font-black text-white tracking-tight">SmartTour AI</span>
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            Revolutionizing travel through AI-driven personalization and real-time crowd escape intelligence. Built for smart, sustainable, and peaceful journeys.
          </p>
          <div className="flex items-center gap-3 pt-2 text-base">
            <span className="cursor-pointer hover:text-teal-400 transition-colors">🐦</span>
            <span className="cursor-pointer hover:text-teal-400 transition-colors">📸</span>
            <span className="cursor-pointer hover:text-teal-400 transition-colors">💼</span>
            <span className="cursor-pointer hover:text-teal-400 transition-colors">🌐</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2.5">
          <h5 className="text-white font-bold text-xs uppercase tracking-wider">Features</h5>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => navigateTo('ai-planner')} className="hover:text-teal-400 transition-colors cursor-pointer">
                AI Trip Planner
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('crowd-escape')} className="hover:text-teal-400 transition-colors cursor-pointer">
                Crowd Escape Radar
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('explore')} className="hover:text-teal-400 transition-colors cursor-pointer">
                Destination Explorer
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('my-trips')} className="hover:text-teal-400 transition-colors cursor-pointer">
                Smart Itineraries
              </button>
            </li>
          </ul>
        </div>

        {/* Popular Hubs */}
        <div className="space-y-2.5">
          <h5 className="text-white font-bold text-xs uppercase tracking-wider">Spotlight Hubs</h5>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => navigateTo('destination-details', { destinationId: 'tirumala-temple' })} className="hover:text-teal-400 transition-colors cursor-pointer">
                Tirupati & Tirumala Darshan
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('destination-details', { destinationId: 'araku-valley' })} className="hover:text-teal-400 transition-colors cursor-pointer">
                Araku Valley Coffee Tours
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('destination-details', { destinationId: 'rishikonda-beach' })} className="hover:text-teal-400 transition-colors cursor-pointer">
                Visakhapatnam Blue Flag Coast
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('destination-details', { destinationId: 'charminar-hyderabad' })} className="hover:text-teal-400 transition-colors cursor-pointer">
                Hyderabad Heritage & Palaces
              </button>
            </li>
          </ul>
        </div>

        {/* SIH Hackathon & Tech Badge */}
        <div className="space-y-3">
          <h5 className="text-white font-bold text-xs uppercase tracking-wider">Smart Tourism Solution</h5>
          <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-2xl space-y-1.5">
            <p className="text-[10px] font-bold text-teal-300 uppercase">Designed for Smart India Hackathon</p>
            <p className="text-[10px] text-slate-300">
              Combines edge crowd prediction, dynamic routing, and carbon-conscious travel planning.
            </p>
          </div>
          <p className="text-[10px] text-slate-400">
            © 2026 SmartTour AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
