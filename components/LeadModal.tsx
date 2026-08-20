"use client";

import React, { useState } from 'react';
import { X, Phone, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BROKER_INFO } from '@/data/projects';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProjectTitle?: string;
}

export default function LeadModal({ isOpen, onClose, defaultProjectTitle }: LeadModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bhk, setBhk] = useState('2 BHK');
  const [budget, setBudget] = useState('₹ 1 Cr - 1.5 Cr');
  const [locationPref, setLocationPref] = useState('Kandivali East');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const leadData = {
      name,
      phone,
      bhk,
      budget,
      locationPref,
      projectTitle: defaultProjectTitle || 'General Kandivali Inquiry',
      timestamp: new Date().toISOString(),
    };

    try {
      // Post to API
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });
    } catch (err) {
      console.error('Lead save error:', err);
    }

    setSubmitting(false);
    setSubmitted(true);

    // Deep link to WhatsApp with pre-filled structured lead format
    const waText = encodeURIComponent(
      `*NEW LEAD - KANDIVALI REAL ESTATE*\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `🏢 Interested Project: ${defaultProjectTitle || 'All Kandivali Projects'}\n` +
      `🛏️ BHK: ${bhk}\n` +
      `💰 Budget: ${budget}\n` +
      `📍 Preferred Region: ${locationPref}\n\n` +
      `Please contact me with site visit availability.`
    );

    setTimeout(() => {
      window.open(`https://wa.me/${BROKER_INFO.whatsappNumber}?text=${waText}`, '_blank');
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/50 hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized CP Instant Booking</span>
          </div>
          <h3 className="text-xl font-bold text-white">
            {defaultProjectTitle ? `Book Site Visit: ${defaultProjectTitle}` : 'Schedule a Free Site Visit'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Get instant price sheet, floor plans, and VIP cab pickup for project tours.
          </p>
        </div>

        {/* Content Body */}
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-white">Request Sent Successfully!</h4>
            <p className="text-sm text-slate-300">
              We are redirecting you to WhatsApp for immediate interaction with our Kandivali property specialist.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-lg"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp / Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g. 98200 12345"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            {/* BHK & Budget Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">BHK Requirement</label>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="3+ BHK Duplex">3+ BHK Duplex</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Approx Budget</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
                >
                  <option value="Under ₹ 1 Cr">Under ₹ 1 Cr</option>
                  <option value="₹ 1 Cr - 1.5 Cr">₹ 1 Cr - 1.5 Cr</option>
                  <option value="₹ 1.5 Cr - 2.5 Cr">₹ 1.5 Cr - 2.5 Cr</option>
                  <option value="₹ 2.5 Cr+">₹ 2.5 Cr+</option>
                </select>
              </div>
            </div>

            {/* Region Preference */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Micro-Location</label>
              <select
                value={locationPref}
                onChange={(e) => setLocationPref(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
              >
                <option value="Kandivali East">Kandivali East (Thakur Village / WEH)</option>
                <option value="Kandivali West">Kandivali West (Mahavir Nagar / Link Rd)</option>
                <option value="Flexible">Flexible / Open to Both</option>
              </select>
            </div>

            {/* Submit Buttons */}
            <div className="pt-3 space-y-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-bold py-3 rounded-lg text-sm shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{submitting ? 'Processing...' : 'Confirm Site Visit & Get WhatsApp Details'}</span>
              </button>

              <div className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1">
                <MessageSquare className="w-3 h-3 text-emerald-400" />
                <span>Redirects to WhatsApp instantly upon submission</span>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
