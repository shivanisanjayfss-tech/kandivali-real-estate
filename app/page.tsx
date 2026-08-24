"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import CostCalculator from '@/components/CostCalculator';
import Footer from '@/components/Footer';
import LeadModal from '@/components/LeadModal';
import { KANDIVALI_PROJECTS } from '@/data/projects';
import { Building2, Award, PhoneCall, Sparkles, MapPin, CheckCircle } from 'lucide-react';

import ProjectAssetExplorer from '@/components/ProjectAssetExplorer';

export default function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedBhk, setSelectedBhk] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProjectTitle, setSelectedProjectTitle] = useState<string | undefined>(undefined);

  const openModal = (projectTitle?: string) => {
    setSelectedProjectTitle(projectTitle);
    setModalOpen(true);
  };

  // Filter projects
  const filteredProjects = KANDIVALI_PROJECTS.filter((proj) => {
    const projectMatch =
      selectedRegion === 'All' ||
      proj.region === selectedRegion ||
      proj.title.toLowerCase().includes(selectedRegion.toLowerCase()) ||
      proj.developer.toLowerCase().includes(selectedRegion.toLowerCase());
    const bhkMatch = selectedBhk === 'All' || proj.bhkOptions.some((bhk) => bhk.includes(selectedBhk));
    return projectMatch && bhkMatch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      {/* Header */}
      <Navbar onOpenLeadModal={openModal} />

      {/* Hero Banner */}
      <Hero
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        selectedBhk={selectedBhk}
        setSelectedBhk={setSelectedBhk}
        onOpenModal={() => openModal()}
      />

      {/* Featured Projects Section */}
      <section id="projects" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-slate-200 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Direct Developer Allocation</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Featured Kandivali Projects
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Handpicked new launches & luxury residences in Kandivali East & West.
            </p>
          </div>

          {/* Quick Project Filter Tabs */}
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {[
              { label: 'All Projects', value: 'All' },
              { label: 'Godrej Reserve', value: 'Godrej' },
              { label: 'Mahindra Vista', value: 'Mahindra' },
              { label: 'Shapoorji Pallonji', value: 'Shapoorji' },
              { label: 'UK Realty', value: 'UK Realty' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setSelectedRegion(tab.value)}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  selectedRegion === tab.value
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm font-bold'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={openModal}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
            <p className="text-slate-500 font-medium">No projects found matching your selected filters.</p>
            <button
              onClick={() => {
                setSelectedRegion('All');
                setSelectedBhk('All');
              }}
              className="text-xs text-amber-700 font-bold underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>

      {/* Why Choose Channel Partner Section */}
      <section id="about" className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Why Buy Through Authorized Channel Partner?
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We bridge home buyers directly with top developers in Kandivali with exclusive perks and zero hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">0% Brokerage</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Channel partners are remunerated directly by developers. Buyers pay strictly 0% brokerage fee.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-md">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">VIP Pre-Launch Pricing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Access developer inventory before public launch with early-bird discounts and flexi payment plans.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-md">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Free Site Visit Cab Pickup</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We arrange complimentary door-to-door cab pickup & drop for site visits across Mumbai.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-md">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">End-to-End Home Loan Assistance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Instant pre-approved loan processing through HDFC, SBI, ICICI, and Axis Bank at lowest interest rates.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Mumbai Cost Breakdown Calculator */}
      <CostCalculator />

      {/* Footer */}
      <Footer />

      {/* Lead Modal */}
      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProjectTitle={selectedProjectTitle}
      />

    </div>
  );
}
