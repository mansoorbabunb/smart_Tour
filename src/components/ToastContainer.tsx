import React from 'react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        const borderColors = {
          success: 'border-emerald-500/50 bg-slate-900/90 text-emerald-300 shadow-emerald-500/10',
          info: 'border-teal-500/50 bg-slate-900/90 text-teal-300 shadow-teal-500/10',
          warning: 'border-amber-500/50 bg-slate-900/90 text-amber-300 shadow-amber-500/10',
          error: 'border-rose-500/50 bg-slate-900/90 text-rose-300 shadow-rose-500/10'
        };

        const icons = {
          success: '✅',
          info: '💡',
          warning: '⚠️',
          error: '❌'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-2xl backdrop-blur-xl border shadow-2xl transition-all duration-300 ${borderColors[toast.type]}`}
          >
            <div className="flex items-center gap-2.5 text-xs">
              <span className="text-sm">{icons[toast.type]}</span>
              <span className="text-white font-medium">{toast.message}</span>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-400 hover:text-white text-xs p-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
};
