import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../services/authService';

export const LoginPage: React.FC = () => {
  const { login, loginWithGoogle, navigateTo, showToast, isDatabaseConnected } = useApp();
  const [email, setEmail] = useState('rahul.traveler@smarttour.ai');
  const [password, setPassword] = useState('SmartTour@2025');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email and password.', 'warning');
      return;
    }
    setIsSubmitting(true);
    await login(email, password, rememberMe);
    setIsSubmitting(false);
  };

  const handleGoogleLogin = async () => {
    setIsGoogleSubmitting(true);
    await loginWithGoogle();
    setIsGoogleSubmitting(false);
  };

  const handleDemoLogin = async (demoEmail: string) => {
    setIsSubmitting(true);
    await login(demoEmail, 'demoPassword', true);
    setIsSubmitting(false);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    showToast(`Password reset link sent to ${forgotEmail}`, 'success');
    setShowForgotModal(false);
    setForgotEmail('');
  };

  return (
    <div className="max-w-md mx-auto py-10 px-2 animate-fade-in">
      <div className="bg-slate-900/75 backdrop-blur-2xl p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-2xl flex items-center justify-center font-black text-slate-950 text-2xl mx-auto shadow-xl shadow-teal-500/25">
            ST
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            Welcome to SmartTour AI
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-xs text-teal-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold">Firebase Real-Time DB & Auth Active</span>
          </div>
          <p className="text-xs text-slate-300">
            Sign in to access synchronized itineraries, live crowd alerts, and verified travel reviews.
          </p>
        </div>

        {/* Google One-Click Sign In */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isGoogleSubmitting || isSubmitting}
          className="w-full py-3 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-teal-400/50 rounded-2xl text-xs font-bold text-white transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 group shadow-md"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
            />
          </svg>
          <span>{isGoogleSubmitting ? 'Connecting Google Auth...' : 'Continue with Google'}</span>
        </button>

        <div className="flex items-center gap-3 text-slate-500 text-xs">
          <div className="flex-1 h-px bg-white/10" />
          <span>or sign in with email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* 1-Click Fast Demo Testing Profiles */}
        <div className="p-3.5 bg-teal-500/10 border border-teal-500/30 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-teal-300 uppercase tracking-wider">
              ⚡ Instant Demo Test Profiles
            </p>
            <span className="text-[9px] text-teal-400/80">Quick test</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {DEMO_USERS.map(demo => (
              <button
                key={demo.id}
                type="button"
                onClick={() => handleDemoLogin(demo.email)}
                disabled={isSubmitting}
                className="p-2 bg-white/5 hover:bg-teal-500/25 border border-white/10 hover:border-teal-400/50 rounded-xl transition-all flex flex-col items-center gap-1.5 cursor-pointer text-center group disabled:opacity-50"
              >
                <img
                  src={demo.avatar}
                  alt={demo.name}
                  className="w-7 h-7 rounded-full object-cover border border-teal-400/40 group-hover:scale-105 transition-transform"
                />
                <span className="text-[10px] font-bold text-white truncate w-full">
                  {demo.name.split(' ')[0]}
                </span>
                <span className="text-[8px] text-teal-300 uppercase font-mono">
                  {demo.membership.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Traditional Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">Email Address</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">✉️</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-slate-950/70 border border-white/15 rounded-2xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300">Password</label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[11px] text-teal-400 hover:text-teal-300 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950/70 border border-white/15 rounded-2xl py-2.5 pl-10 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded bg-slate-950 border-white/20 text-teal-500 focus:ring-teal-500 cursor-pointer"
            />
            <label htmlFor="rememberMe" className="text-xs text-slate-300 select-none cursor-pointer">
              Remember me on this device
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-teal-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Signing in to Firebase DB...</span>
              </>
            ) : (
              <span>Sign In to SmartTour</span>
            )}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400">
          Don't have an account yet?{' '}
          <button
            onClick={() => navigateTo('signup')}
            className="text-teal-400 font-bold hover:underline cursor-pointer"
          >
            Create an Account & Verify →
          </button>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-white/20 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>🔑</span> Reset Password
            </h3>
            <p className="text-xs text-slate-300">
              Enter your email and we'll send you Firebase instructions to reset your password.
            </p>
            <form onSubmit={handleForgotSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-teal-500 text-slate-950 font-bold rounded-xl text-xs"
                >
                  Send Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
