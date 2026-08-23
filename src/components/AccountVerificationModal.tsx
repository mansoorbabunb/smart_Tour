import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { firebaseService } from '../services/firebaseService';

interface AccountVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountVerificationModal: React.FC<AccountVerificationModalProps> = ({
  isOpen,
  onClose
}) => {
  const { user, verifyAccount, resendVerificationCode, checkEmailVerification, showToast } = useApp();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Pre-fill digits with the code if available for frictionless demo testing
  useEffect(() => {
    if (user?.verificationCode && user.verificationCode.length === 6) {
      setDigits(user.verificationCode.split(''));
    }
  }, [user?.verificationCode]);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  if (!isOpen || !user) return null;

  const handleDigitChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const newDigits = [...digits];
    newDigits[index] = clean;
    setDigits(newDigits);

    // Auto-advance to next input
    if (clean && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      const newDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        newDigits[i] = pasted[i] || '';
      }
      setDigits(newDigits);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 6) {
      showToast('Please enter the complete 6-digit verification code.', 'warning');
      return;
    }

    setIsVerifying(true);
    const result = await verifyAccount(code);
    setIsVerifying(false);

    if (result.success) {
      onClose();
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setIsResending(true);
    await resendVerificationCode();
    setIsResending(false);
    setResendCooldown(30);
  };

  const handleCheckEmailLink = async () => {
    setIsCheckingEmail(true);
    const verified = await checkEmailVerification();
    setIsCheckingEmail(false);
    if (verified) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-md bg-slate-900 border border-teal-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Glow Header */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400" />

        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-2xl shadow">
              🛡️
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-teal-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                Backend Security & Verification
              </span>
              <h3 className="text-lg sm:text-xl font-black text-white">
                Verify Your Account
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Status Callout Box */}
        <div className="bg-slate-950/70 p-4 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Account:</span>
            <strong className="text-white font-mono">{user.email}</strong>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Status:</span>
            {user.isVerified ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span>✅</span> Verified Explorer
              </span>
            ) : (
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <span>⏳</span> Pending Email/Code Verification
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-300 pt-1 leading-relaxed">
            We sent a verification link to your email, along with a 6-digit backup code. Enter the code below or click the link in your inbox.
          </p>
        </div>

        {/* OTP Input Form */}
        <form onSubmit={handleVerifyCode} className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300">
                Enter 6-Digit Verification Code
              </label>
              {user.verificationCode && (
                <span className="text-[10px] text-teal-400 font-mono bg-teal-500/10 px-2 py-0.5 rounded-md border border-teal-500/30">
                  Backend OTP: <strong>{user.verificationCode}</strong>
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2" onPaste={handlePaste}>
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-input-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleDigitChange(idx, e.target.value)}
                  onKeyDown={e => handleKeyDown(idx, e)}
                  className="w-11 h-13 sm:w-12 sm:h-14 text-center font-mono text-xl font-black text-teal-300 bg-slate-950/90 border border-teal-500/40 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-300 transition-all shadow-inner"
                />
              ))}
            </div>
          </div>

          {/* Verification Actions */}
          <div className="space-y-2.5 pt-2">
            <button
              type="submit"
              disabled={isVerifying || digits.join('').length < 6}
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black rounded-2xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-teal-500/25 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <span>✅ Confirm & Verify Account</span>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCheckEmailLink}
                disabled={isCheckingEmail}
                className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-semibold text-teal-300 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{isCheckingEmail ? '⏳' : '📬'}</span>
                <span>I Clicked Email Link</span>
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || resendCooldown > 0}
                className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-semibold text-slate-300 disabled:opacity-50 transition-all cursor-pointer"
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : isResending ? 'Sending...' : 'Resend Code'}
              </button>
            </div>
          </div>
        </form>

        <div className="pt-2 border-t border-white/10 text-center">
          <p className="text-[10px] text-slate-400">
            Protected by SmartTour AI Real-Time Database Security Engine
          </p>
        </div>
      </div>
    </div>
  );
};
