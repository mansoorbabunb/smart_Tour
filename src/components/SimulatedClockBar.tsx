import React from 'react';
import { useApp } from '../context/AppContext';

export const SimulatedClockBar: React.FC = () => {
  const { simulatedHour, setSimulatedHour, isLiveSimulationActive, setIsLiveSimulationActive, showToast } = useApp();

  const timeSlots = [
    { hour: 6, label: '6:00 AM', desc: 'Early Dawn' },
    { hour: 9, label: '9:00 AM', desc: 'Morning Opening' },
    { hour: 14, label: '2:00 PM', desc: 'Peak Rush' },
    { hour: 18, label: '6:00 PM', desc: 'Sunset Peak' },
    { hour: 22, label: '10:00 PM', desc: 'Night Calm' }
  ];

  const handleTimeChange = (hour: number) => {
    setSimulatedHour(hour);
    const slot = timeSlots.find(s => s.hour === hour);
    showToast(`Simulation Clock set to ${slot?.label || `${hour}:00`} (${slot?.desc || ''})`, 'info');
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-200 z-30 sticky top-0 shadow-lg">
      <div className="flex items-center gap-2">
        <span className="flex h-2.5 w-2.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
        </span>
        <span className="font-semibold text-white tracking-wide flex items-center gap-1.5">
          <span>AI Footfall Radar</span>
          <span className="text-[10px] uppercase font-bold bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30">
            Live Simulation
          </span>
        </span>
      </div>

      {/* Interactive Time Selector */}
      <div className="flex items-center gap-1.5 bg-slate-950/60 p-1 rounded-xl border border-white/10">
        <span className="text-[11px] text-slate-400 px-2 font-medium hidden sm:inline">
          Simulate Time:
        </span>
        {timeSlots.map(slot => (
          <button
            key={slot.hour}
            onClick={() => handleTimeChange(slot.hour)}
            className={`px-2.5 py-1 rounded-lg font-medium text-xs transition-all cursor-pointer ${
              simulatedHour === slot.hour
                ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {slot.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-slate-400 text-[11px] hidden md:inline">
          Status: <strong className="text-white">Active Crowd Engine v2.4</strong>
        </span>
      </div>
    </div>
  );
};
