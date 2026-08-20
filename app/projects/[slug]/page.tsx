"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import { KANDIVALI_PROJECTS, BROKER_INFO } from '@/data/projects';
import { MapPin, Building, Calendar, CheckCircle2, MessageSquare, Phone, ArrowLeft, ShieldCheck, Download } from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFloorPlan, setSelectedFloorPlan] = useState<string | null>(null);

  const project = KANDIVALI_PROJECTS.find((p) => p.slug === slug) || KANDIVALI_PROJECTS[0];

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I am viewing details of *${project.title}* on your website. Please share the complete price list and payment plan.`);
    window.open(`https://wa.me/${BROKER_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      <Navbar onOpenLeadModal={() => setModalOpen(true)} />

      {/* Breadcrumb & Navigation */}
      <div className="bg-slate-900 text-white py-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:underline">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Kandivali Projects</span>
          </Link>
          <span className="text-xs text-slate-400 font-mono">MahaRERA: {project.reraId}</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1 space-y-10">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                {project.region}
              </span>
              <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full">
                {project.developer}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {project.title}
            </h1>
            <div className="flex items-center gap-1.5 text-slate-600 text-sm mt-2 font-medium">
              <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>{project.location}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="text-right sm:text-left pr-4 border-r border-slate-200 hidden sm:block">
              <div className="text-xs text-slate-400 font-medium uppercase">Starting From</div>
              <div className="text-2xl font-extrabold text-amber-800">{project.startingPrice}</div>
            </div>
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Get Brochure on WhatsApp</span>
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center justify-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-bold px-5 py-3 rounded-xl text-sm shadow-md transition-opacity"
            >
              <Phone className="w-4 h-4" />
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>

        {/* Image Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="space-y-4 hidden md:block">
            {project.images.slice(0, 2).map((img, idx) => (
              <div key={idx} className="relative h-[200px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <Image
                  src={img}
                  alt={`${project.title} showcase ${idx}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Project Highlights & Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* Key Features */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Key Location & Project Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Floor Plans Grid */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Available Floor Plans & Layouts
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.floorPlans.map((fp, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50">
                    <div className="relative h-48 w-full rounded-lg bg-white overflow-hidden border border-slate-100">
                      <Image src={fp.image} alt={fp.bhk} fill className="object-cover" />
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-slate-900">{fp.bhk}</span>
                      <span className="text-slate-500 font-mono">{fp.area}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                      <span className="font-extrabold text-amber-800 text-sm">{fp.price}</span>
                      <button
                        onClick={() => setModalOpen(true)}
                        className="text-xs text-amber-700 font-bold hover:underline"
                      >
                        Request Exact Price Sheet →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Clubhouse & Lifestyle Amenities
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.amenities.map((amenity, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-lg border border-slate-200">
                    ✨ {amenity}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar CTA Card */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6 sticky top-24">
              <div>
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                  Exclusive CP Allocation
                </div>
                <h3 className="text-2xl font-bold text-white">Book VIP Site Tour</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Free door-to-door cab pickup + instant price sheet breakdown on WhatsApp.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-bold py-3.5 rounded-xl text-sm shadow-md transition-opacity"
                >
                  <Phone className="w-4 h-4" />
                  <span>Schedule Site Visit</span>
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Request PDF Brochure</span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>RERA Registered Project</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>0% Brokerage Charged to Buyer</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </main>

      <Footer />

      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProjectTitle={project.title}
      />

    </div>
  );
}
