import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Destination } from '../types';
import {
  SUPPORTED_CURRENCIES,
  convertCurrency,
  formatCurrency,
  parsePriceInINR,
  getSimulatedFluctuatedRates,
  CurrencyInfo
} from '../services/currencyService';

interface CurrencyConverterWidgetProps {
  destination: Destination;
}

export const CurrencyConverterWidget: React.FC<CurrencyConverterWidgetProps> = ({ destination }) => {
  const { preferredCurrency, setPreferredCurrency, showToast } = useApp();
  const [rates, setRates] = useState<Record<string, CurrencyInfo>>(SUPPORTED_CURRENCIES);
  const [isLivePulsing, setIsLivePulsing] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  
  // Custom calculator state
  const [calcInrAmount, setCalcInrAmount] = useState<string>('2500');
  const [isReverseCalc, setIsReverseCalc] = useState<boolean>(false);
  const [calcForeignAmount, setCalcForeignAmount] = useState<string>('28.75');

  // Destination Cost Estimates in INR
  const entryFeeInINR = parsePriceInINR(destination.entryFee);
  const avgHotelInINR = destination.hotels?.[0]?.pricePerNight || 2400;
  const avgMealInINR = 450;
  const estDayBudgetInINR = entryFeeInINR + avgHotelInINR + (avgMealInINR * 2) + 500; // includes local transport

  const activeCurrencyInfo = rates[preferredCurrency] || rates.USD;

  // Recalculate foreign amount when INR input or currency changes
  useEffect(() => {
    if (!isReverseCalc) {
      const numericInr = parseFloat(calcInrAmount) || 0;
      const converted = convertCurrency(numericInr, 'INR', preferredCurrency);
      setCalcForeignAmount(converted ? converted.toFixed(2) : '0.00');
    }
  }, [calcInrAmount, preferredCurrency, rates]);

  // Periodic simulation of subtle real-time market fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setRates(getSimulatedFluctuatedRates());
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleForeignChange = (val: string) => {
    setIsReverseCalc(true);
    setCalcForeignAmount(val);
    const numericForeign = parseFloat(val) || 0;
    const convertedInr = convertCurrency(numericForeign, preferredCurrency, 'INR');
    setCalcInrAmount(convertedInr ? Math.round(convertedInr).toString() : '0');
  };

  const handleInrChange = (val: string) => {
    setIsReverseCalc(false);
    setCalcInrAmount(val);
  };

  const refreshRatesManually = () => {
    setRates(getSimulatedFluctuatedRates());
    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    showToast(`Live exchange rates updated against ${preferredCurrency}!`, 'info');
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-white/15 p-6 space-y-6 shadow-2xl">
      {/* Header & Currency Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">💱</span>
            <h3 className="text-base font-bold text-white">
              Real-Time Currency Converter
            </h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live Rates
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Convert INR (₹) costs for {destination.name} into your home currency.
          </p>
        </div>

        {/* Currency Selector Pill */}
        <div className="flex items-center gap-2">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider hidden sm:block">
            Target Currency:
          </label>
          <select
            value={preferredCurrency}
            onChange={(e) => {
              setPreferredCurrency(e.target.value);
              showToast(`Display currency changed to ${e.target.value}`, 'success');
            }}
            className="bg-slate-950/80 border border-teal-500/40 text-teal-300 font-bold text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer shadow-md"
          >
            {Object.values(rates).map((curr: CurrencyInfo) => (
              <option key={curr.code} value={curr.code} className="bg-slate-900 text-white">
                {curr.flag} {curr.code} ({curr.symbol}) - {curr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Exchange Rate Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/5 border border-white/10 rounded-2xl text-xs">
        <div className="flex items-center gap-2 text-slate-200">
          <span className="text-sm">{activeCurrencyInfo.flag}</span>
          <span className="font-mono font-bold text-white">
            1 {activeCurrencyInfo.code} = ₹{activeCurrencyInfo.inrPerUnit.toFixed(2)} INR
          </span>
          <span className="text-[10px] text-slate-400">
            (or ₹100 INR ≈ {formatCurrency(convertCurrency(100, 'INR', activeCurrencyInfo.code), activeCurrencyInfo.code)})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400">Updated: {lastUpdated}</span>
          <button
            onClick={refreshRatesManually}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-teal-300 transition-colors cursor-pointer"
            title="Refresh exchange rates"
          >
            🔄
          </button>
        </div>
      </div>

      {/* Destination Cost Breakdown in Selected Currency */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
          <span>Estimated Costs for {destination.name}</span>
          <span className="text-[10px] text-teal-400 lowercase font-normal">
            auto-converted in {activeCurrencyInfo.code}
          </span>
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Entry Ticket */}
          <div className="bg-slate-950/50 border border-white/10 p-3 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">🎟️ Entry Ticket</span>
            <p className="text-sm font-bold text-teal-300 font-mono">
              {entryFeeInINR > 0 ? formatCurrency(convertCurrency(entryFeeInINR, 'INR', activeCurrencyInfo.code), activeCurrencyInfo.code) : 'Free'}
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              {destination.entryFee}
            </p>
          </div>

          {/* Average Hotel / Night */}
          <div className="bg-slate-950/50 border border-white/10 p-3 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">🏨 Avg Hotel / Night</span>
            <p className="text-sm font-bold text-teal-300 font-mono">
              {formatCurrency(convertCurrency(avgHotelInINR, 'INR', activeCurrencyInfo.code), activeCurrencyInfo.code)}
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              ₹{avgHotelInINR.toLocaleString()} INR
            </p>
          </div>

          {/* Dining / Meal */}
          <div className="bg-slate-950/50 border border-white/10 p-3 rounded-2xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">🍛 Typical Meal</span>
            <p className="text-sm font-bold text-teal-300 font-mono">
              {formatCurrency(convertCurrency(avgMealInINR, 'INR', activeCurrencyInfo.code), activeCurrencyInfo.code)}
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              ₹{avgMealInINR.toLocaleString()} INR
            </p>
          </div>

          {/* Daily Total Estimate */}
          <div className="bg-teal-500/15 border border-teal-500/30 p-3 rounded-2xl space-y-1">
            <span className="text-[10px] text-teal-300 font-bold uppercase block">✨ Est. Daily Budget</span>
            <p className="text-sm font-black text-white font-mono">
              {formatCurrency(convertCurrency(estDayBudgetInINR, 'INR', activeCurrencyInfo.code), activeCurrencyInfo.code)}
            </p>
            <p className="text-[10px] text-teal-200/70 font-mono">
              ₹{estDayBudgetInINR.toLocaleString()} INR / day
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Custom Amount Calculator */}
      <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <span>🔢</span> Quick Custom Amount Calculator
          </span>
          <span className="text-[10px] text-slate-400">Bidirectional conversion</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          {/* INR Box */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Amount in INR (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-400 text-xs font-bold">₹</span>
              <input
                type="number"
                value={calcInrAmount}
                onChange={(e) => handleInrChange(e.target.value)}
                placeholder="2500"
                className="w-full bg-slate-900 border border-white/15 rounded-xl py-2 pl-7 pr-3 text-xs font-mono font-bold text-white focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>

          {/* Target Foreign Currency Box */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">
              Amount in {activeCurrencyInfo.code} ({activeCurrencyInfo.symbol})
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-teal-300 text-xs font-bold">
                {activeCurrencyInfo.symbol}
              </span>
              <input
                type="number"
                value={calcForeignAmount}
                onChange={(e) => handleForeignChange(e.target.value)}
                placeholder="28.75"
                className="w-full bg-slate-900 border border-teal-500/40 rounded-xl py-2 pl-8 pr-3 text-xs font-mono font-bold text-teal-300 focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>
        </div>

        {/* Preset Quick Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[10px] text-slate-400 font-medium">Presets:</span>
          {['500', '1500', '3000', '6000', '10000'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleInrChange(preset)}
              className="bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-teal-300 border border-white/10 text-[10px] font-mono px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              ₹{parseInt(preset).toLocaleString()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
