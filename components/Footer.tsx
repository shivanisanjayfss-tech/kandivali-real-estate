import React from 'react';
import Link from 'next/link';
import { Building2, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BROKER_INFO } from '@/data/projects';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & RERA */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center text-slate-900 font-bold">
                <Building2 className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-white text-base">{BROKER_INFO.name}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your trusted authorized channel partner for top real estate developers in Kandivali East & West. Zero brokerage for buyers.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>MahaRERA: {BROKER_INFO.reraNumber}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-3">Popular Locations</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="#projects" className="hover:text-amber-400">Flats in Thakur Village</Link></li>
              <li><Link href="#projects" className="hover:text-amber-400">Projects in Mahavir Nagar</Link></li>
              <li><Link href="#projects" className="hover:text-amber-400">Apartments near WEH Highway</Link></li>
              <li><Link href="#projects" className="hover:text-amber-400">Under-construction in Link Road</Link></li>
            </ul>
          </div>

          {/* Configurations */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-3">BHK Configurations</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="#projects" className="hover:text-amber-400">1 BHK Flats in Kandivali</Link></li>
              <li><Link href="#projects" className="hover:text-amber-400">2 BHK Luxury Apartments</Link></li>
              <li><Link href="#projects" className="hover:text-amber-400">3 BHK Sky Residences</Link></li>
              <li><Link href="#cost-calculator" className="hover:text-amber-400">Mumbai Stamp Duty Calculator</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-3">Kandivali Office</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{BROKER_INFO.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{BROKER_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{BROKER_INFO.email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-slate-500 text-[11px] leading-relaxed space-y-2">
          <p>
            <strong>Disclaimer:</strong> This website is maintained by {BROKER_INFO.name}, an authorized real estate channel partner (MahaRERA Reg No: {BROKER_INFO.reraNumber}). All project information, layouts, images, and prices mentioned are indicative and subject to change by developers.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-2">
            <span>© {new Date().getFullYear()} {BROKER_INFO.name}. All rights reserved.</span>
            <div className="flex gap-4 text-xs">
              <Link href="#" className="hover:underline">Privacy Policy</Link>
              <Link href="#" className="hover:underline">Terms of Service</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
