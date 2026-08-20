"use client";

import React, { useState } from 'react';
import { Calculator, Info, Check } from 'lucide-react';

export default function CostCalculator() {
  const [agreementValueLakhs, setAgreementValueLakhs] = useState<number>(150); // Default 1.5 Cr
  const [possessionType, setPossessionType] = useState<'under_construction' | 'ready'>(
    'under_construction'
  );

  // Calculations (Mumbai/Maharashtra standard rules)
  const agreementAmount = agreementValueLakhs * 100000;
  
  // Stamp Duty (5%)
  const stampDutyRate = 0.05;
  const stampDuty = agreementAmount * stampDutyRate;

  // Registration Fee (1% capped at ₹ 30,000 in MH)
  const rawRegistration = agreementAmount * 0.01;
  const registrationFee = Math.min(rawRegistration, 30000);

  // GST (5% for Under Construction residential, 0% for Ready Possession OC received)
  const gstRate = possessionType === 'under_construction' ? 0.05 : 0;
  const gstAmount = agreementAmount * gstRate;

  // Estimated Legal & Development/Clubhouse charges (~ ₹ 1.5 Lakhs)
  const estimatedLegalDev = 150000;

  // Total Cost
  const totalCost = agreementAmount + stampDuty + registrationFee + gstAmount + estimatedLegalDev;

  const formatRupees = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="cost-calculator" className="py-16 bg-slate-900 text-white border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Mumbai Property Calculator</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Kandivali Flat Cost & Stamp Duty Estimator
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Calculate exact on-road property price breakdown including Maharashtra Stamp Duty (5%), Registration & GST.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form */}
          <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6 shadow-xl">
            
            {/* Agreement Price Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-300">
                  Agreement Value / Flat Base Price
                </label>
                <span className="text-xl font-bold text-amber-400">
                  ₹ {(agreementValueLakhs / 100).toFixed(2)} Crore ({agreementValueLakhs} Lakhs)
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={5}
                value={agreementValueLakhs}
                onChange={(e) => setAgreementValueLakhs(Number(e.target.value))}
                aria-label="Agreement Value / Flat Base Price slider"
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>₹ 50 Lakhs</span>
                <span>₹ 2.5 Crore</span>
                <span>₹ 5 Crore</span>
              </div>
            </div>

            {/* Property Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Property Construction Status
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPossessionType('under_construction')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-left flex items-center justify-between ${
                    possessionType === 'under_construction'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div>Under Construction</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">5% GST Applicable</div>
                  </div>
                  {possessionType === 'under_construction' && <Check className="w-4 h-4 text-amber-400" />}
                </button>

                <button
                  type="button"
                  onClick={() => setPossessionType('ready')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all text-left flex items-center justify-between ${
                    possessionType === 'ready'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div>Ready to Move (OC Received)</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">0% GST</div>
                  </div>
                  {possessionType === 'ready' && <Check className="w-4 h-4 text-amber-400" />}
                </button>
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>
                Note: Rates are based on standard Maharashtra Real Estate regulations. Special CP discounts or developer waiver schemes (e.g. 0 Stamp Duty offers) can further lower this cost.
              </span>
            </div>

          </div>

          {/* Breakdown Card */}
          <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-3">
                Complete Price Breakdown
              </h3>

              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between items-center text-slate-300">
                  <span>Base Agreement Value:</span>
                  <span className="font-semibold text-white">{formatRupees(agreementAmount)}</span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-1">
                    Stamp Duty (5% MH Govt):
                  </span>
                  <span className="font-semibold text-amber-400">{formatRupees(stampDuty)}</span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span>Registration Charges (1% max ₹30k):</span>
                  <span className="font-semibold text-white">{formatRupees(registrationFee)}</span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span>GST ({gstRate * 100}%):</span>
                  <span className={`font-semibold ${gstAmount === 0 ? 'text-emerald-400' : 'text-white'}`}>
                    {gstAmount === 0 ? '₹ 0 (EXEMPTED)' : formatRupees(gstAmount)}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span>Est. Legal & Development Charges:</span>
                  <span className="font-semibold text-white">{formatRupees(estimatedLegalDev)}</span>
                </div>
              </div>
            </div>

            {/* Total On-Road Cost */}
            <div className="pt-6 border-t border-slate-800">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Estimated On-Road Cost
              </div>
              <div className="text-3xl font-extrabold text-amber-400 mt-1">
                {formatRupees(totalCost)}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Approx. {((totalCost / agreementAmount - 1) * 100).toFixed(1)}% extra over base agreement price.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
