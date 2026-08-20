"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Building2, Phone, MessageSquare, Menu, X, ShieldCheck } from 'lucide-react';
import { BROKER_INFO } from '@/data/projects';

interface NavbarProps {
  onOpenLeadModal?: (projectTitle?: string) => void;
}

export default function Navbar({ onOpenLeadModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I am looking for flats in Kandivali. Please send me details of available projects.`);
    window.open(`https://wa.me/${BROKER_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center text-slate-900 shadow-md">
              <Building2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-bold text-lg leading-tight tracking-wide text-white">
                {BROKER_INFO.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>RERA: {BROKER_INFO.reraNumber}</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <Link href="#projects" className="hover:text-amber-400 transition-colors">Projects</Link>
            <Link href="#cost-calculator" className="hover:text-amber-400 transition-colors">Cost Calculator</Link>
            <Link href="#about" className="hover:text-amber-400 transition-colors">Why Choose Us</Link>
            <Link href="/admin" className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-full border border-slate-700 text-amber-300 transition-colors">
              Broker Portal
            </Link>
          </nav>

          {/* Contact Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-2.5 rounded-lg shadow-md transition-all duration-200 text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp Us</span>
            </button>
            <button
              onClick={() => onOpenLeadModal?.()}
              className="flex items-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-bold px-4 py-2.5 rounded-lg shadow-md transition-all duration-200 text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-4">
          <div className="flex flex-col gap-3 font-medium text-slate-300">
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link href="#projects" onClick={() => setMobileMenuOpen(false)}>Featured Projects</Link>
            <Link href="#cost-calculator" onClick={() => setMobileMenuOpen(false)}>Cost Calculator</Link>
            <Link href="/admin" className="text-amber-400 font-semibold" onClick={() => setMobileMenuOpen(false)}>Broker Portal / CRM</Link>
          </div>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white font-medium py-3 rounded-lg text-sm"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLeadModal?.();
              }}
              className="w-full flex items-center justify-center gap-2 gold-gradient text-slate-950 font-bold py-3 rounded-lg text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
