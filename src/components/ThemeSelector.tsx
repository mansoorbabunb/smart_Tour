import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { THEME_PALETTES } from '../services/themeService';

interface ThemeSelectorProps {
  variant?: 'compact' | 'dropdown' | 'expanded';
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ variant = 'dropdown' }) => {
  const { currentTheme, setThemeId } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (variant === 'expanded') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {THEME_PALETTES.map((palette) => {
          const isSelected = currentTheme.id === palette.id;
          return (
            <button
              key={palette.id}
              onClick={() => setThemeId(palette.id)}
              className={`text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'border-teal-400 bg-white/10 shadow-lg shadow-teal-500/10 ring-2 ring-teal-400/30'
                  : 'border-white/10 bg-slate-900/40 hover:bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{palette.icon}</span>
                  <div>
                    <span className="text-sm font-bold text-white block">
                      {palette.name}
                    </span>
                    <span className="text-[11px] text-slate-400 block line-clamp-1">
                      {palette.tagline}
                    </span>
                  </div>
                </div>
                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center text-xs font-black">
                    ✓
                  </span>
                )}
              </div>

              {/* Color Swatches Bar */}
              <div className="flex items-center gap-1.5 pt-1">
                {palette.previewColors.map((color, idx) => (
                  <div
                    key={idx}
                    className="h-3.5 flex-1 rounded-full border border-white/20 shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Palette Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold backdrop-blur-md transition-all cursor-pointer shadow-sm hover:border-teal-400/40"
        title="Change UI Theme & Colors"
        aria-label="Theme Color Switcher"
      >
        <span className="text-sm">{currentTheme.icon}</span>
        <span className="hidden sm:inline-block max-w-[100px] truncate">{currentTheme.name}</span>
        <div className="flex items-center -space-x-1 ml-0.5">
          {currentTheme.previewColors.map((c, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full border border-slate-950 inline-block shadow-sm"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <svg
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Palette Popover Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 p-2.5 rounded-2xl bg-slate-900/95 backdrop-blur-2xl border border-white/15 shadow-2xl z-50 animate-fade-in divide-y divide-white/5">
          <div className="pb-2 px-2 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <span>🎨</span> Theme & Color Palette
            </span>
            <span className="text-[10px] text-teal-400 font-mono bg-teal-500/15 px-2 py-0.5 rounded-full border border-teal-400/20">
              {THEME_PALETTES.length} Styles
            </span>
          </div>

          <div className="pt-2 space-y-1 max-h-80 overflow-y-auto pr-1">
            {THEME_PALETTES.map((palette) => {
              const isSelected = currentTheme.id === palette.id;
              return (
                <button
                  key={palette.id}
                  onClick={() => {
                    setThemeId(palette.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-2 rounded-xl transition-all duration-150 text-left cursor-pointer group ${
                    isSelected
                      ? 'bg-teal-500/20 border border-teal-400/40 text-white'
                      : 'hover:bg-white/5 text-slate-300 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                      {palette.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-100 truncate">{palette.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{palette.tagline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <div className="flex items-center -space-x-1">
                      {palette.previewColors.map((color, idx) => (
                        <span
                          key={idx}
                          className="w-3 h-3 rounded-full border border-slate-900 shadow-sm inline-block"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    {isSelected && (
                      <span className="text-teal-400 text-xs font-black ml-1">✓</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
