"use client";

import React from 'react';
import { MapPin, Search, Sparkles, Building, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  selectedBhk: string;
  setSelectedBhk: (bhk: string) => void;
  onOpenModal: () => void;
}

export default function Hero({
  selectedRegion,
  setSelectedRegion,
  selectedBhk,
  setSelectedBhk,
  onOpenModal,
}: HeroProps) {
  return (
    <div className="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
      {/* Background Graphic Accent */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-amber-500/30 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-amber-300 shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Kandivali Authorized Channel Partner</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Find Your Dream Home in <br className="hidden sm:inline" />
            <span className="gold-text">Kandivali East & West</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Exclusive deals on 1, 2 & 3 BHK luxury flats from Mumbai&apos;s top developers (Godrej, Kalpataru, Ruparel, Dosti & more). Zero brokerage fees for buyers.
          </p>

          {/* Key Trust Highlights */}
          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-slate-300 pt-2 font-medium">
            <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 0% Brokerage
            </span>
            <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Site Visit Cab
            </span>
            <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-md">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> RERA Registered Projects
            </span>
          </div>

          {/* Search Filter Card */}
          <div className="mt-8 bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              
              {/* Project Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Select Project
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-amber-400" />
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option value="All">All 4 Projects</option>
                    <option value="Godrej">Godrej Reserve</option>
                    <option value="Mahindra">Mahindra Vista</option>
                    <option value="Shapoorji">Shapoorji Pallonji</option>
                    <option value="UK Realty">UK Realty</option>
                  </select>
                </div>
              </div>

              {/* BHK Filter */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  BHK Configuration
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3 top-3 text-amber-400" />
                  <select
                    value={selectedBhk}
                    onChange={(e) => setSelectedBhk(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    <option value="All">All BHK Options</option>
                    <option value="1 BHK">1 BHK</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="#projects"
                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg border border-slate-700 transition-colors text-sm"
              >
                <Search className="w-4 h-4 text-amber-400" />
                <span>Explore Projects</span>
              </a>
              <button
                onClick={onOpenModal}
                className="flex-1 flex items-center justify-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-bold py-3 rounded-lg shadow-lg transition-all text-sm"
              >
                <span>Request Callback / Offer Price</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
