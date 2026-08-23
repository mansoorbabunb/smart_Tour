import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { evaluatePasswordStrength } from '../services/authService';

const TRAVEL_CATEGORIES = [
  'Temples',
  'Hills',
  'Beaches',
  'Historical Places',
  'Nature',
  'Adventure'
];

export const SignupPage: React.FC = () => {
  const { signUp, loginWithGoogle, navigateTo, showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Temples', 'Nature']);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const passwordStrength = evaluatePasswordStrength(password);

  const toggleCategory = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(prev => prev.filter(c => c !== cat));
    } else {
      setSelectedCategories(prev => [...prev, cat]);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleSubmitting(true);
    await loginWithGoogle();
    setIsGoogleSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Please enter your full name.', 'warning');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }

    if (password.length < 6) {
      showToast('Password must be at least 6 characters.', 'warning');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    if (!agreeTerms) {
      showToast('Please agree to terms and privacy policy.', 'warning');
      return;
    }

    setIsSubmitting(true);
    await signUp(name, email, password, selectedCategories);
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-md mx-auto py-10 px-2 animate-fade-in">
      <div className="bg-slate-900/75 backdrop-blur-2xl p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-2xl flex items-center justify-center font-black text-slate-950 text-2xl mx-auto shadow-xl shadow-teal-500/25">
            ST
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            Create Your Account
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-xs text-teal-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold">Firebase Real-Time DB & Backend Verification</span>
          </div>
          <p className="text-xs text-slate-300">
            Join SmartTour AI to discover crowd-free destinations, plan AI trips, and save hours of waiting.
          </p>
        </div>

        {/* Google One-Click Signup */}
        <button
          type="button"
          onClick={handleGoogleSignup}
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
          <span>{isGoogleSubmitting ? 'Connecting Google Account...' : 'Sign up with Google'}</span>
        </button>

        <div className="flex items-center gap-3 text-slate-500 text-xs">
          <div className="flex-1 h-px bg-white/10" />
          <span>or sign up with email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">Full Name</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">👤</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-slate-950/70 border border-white/15 rounded-2xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400"
              />
            </div>
          </div>

          {/* Email Address */}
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

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">Create Password</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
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

            {/* Password Strength Meter */}
            {password.length > 0 && (
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">Password Strength:</span>
                  <span
                    className={`font-bold ${
                      passwordStrength.score <= 1
                        ? 'text-rose-400'
                        : passwordStrength.score === 2
                        ? 'text-amber-400'
                        : passwordStrength.score === 3
                        ? 'text-teal-300'
                        : 'text-emerald-400'
                    }`}
                  >
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 h-1.5">
                  {[1, 2, 3, 4].map(idx => (
                    <div
                      key={idx}
                      className={`h-full rounded-full transition-all ${
                        idx <= passwordStrength.score
                          ? passwordStrength.score <= 1
                          : passwordStrength.score === 2
                          ? 'bg-amber-500'
                          : passwordStrength.score === 3
                          ? 'bg-teal-400'
                          : 'bg-emerald-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 block">Confirm Password</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full bg-slate-950/70 border border-white/15 rounded-2xl py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400"
              />
            </div>
          </div>

          {/* Travel Category Preferences */}
          <div className="space-y-2 pt-1">
            <label className="text-[11px] font-bold text-slate-300 block uppercase tracking-wider">
              Your Favorite Travel Styles
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TRAVEL_CATEGORIES.map(cat => {
                const isSelected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-teal-500/25 border-teal-400 text-teal-300'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="rounded bg-slate-950 border-white/20 text-teal-500 focus:ring-teal-500 cursor-pointer"
            />
            <label htmlFor="agreeTerms" className="text-xs text-slate-300 select-none cursor-pointer">
              I agree to the SmartTour AI{' '}
              <span className="text-teal-400 hover:underline">Terms of Service</span> &{' '}
              <span className="text-teal-400 hover:underline">Privacy Policy</span>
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
                <span>Registering on Firebase DB...</span>
              </>
            ) : (
              <span>Create Account & Verify</span>
            )}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400">
          Already have an account?{' '}
          <button
            onClick={() => navigateTo('login')}
            className="text-teal-400 font-bold hover:underline cursor-pointer"
          >
            Log In →
          </button>
        </div>
      </div>
    </div>
  );
};
