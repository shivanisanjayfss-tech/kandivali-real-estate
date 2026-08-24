"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Building, Calendar, CheckCircle, MessageSquare, Phone, ArrowRight } from 'lucide-react';
import { Project, BROKER_INFO } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  onOpenModal: (projectTitle: string) => void;
}

export default function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I am interested in ${project.title} (${project.location}). Please send me the brochure and price sheet.`);
    window.open(`https://wa.me/${BROKER_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
      
      {/* Image Container */}
      <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
        <Image
          src={decodeURIComponent(project.heroImage)}
          alt={project.title}
          fill
          unoptimized
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {project.isNewLaunch && (
            <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              New Launch
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur text-white text-xs font-medium px-2.5 py-1 rounded-md">
          RERA: {project.reraId}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Developer & Title */}
          <div className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
            {project.developer}
          </div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
            {project.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-slate-600 text-sm mt-1.5 font-medium">
            <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{project.location}</span>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100 mt-4 text-xs">
            <div>
              <div className="text-slate-400 font-medium">Configurations</div>
              <div className="font-bold text-slate-800 mt-0.5">{project.bhkOptions.join(', ')}</div>
            </div>
            <div>
              <div className="text-slate-400 font-medium">Carpet Area</div>
              <div className="font-bold text-slate-800 mt-0.5">{project.carpetArea}</div>
            </div>
            <div>
              <div className="text-slate-400 font-medium">Starting Price</div>
              <div className="font-extrabold text-amber-800 text-sm mt-0.5">{project.startingPrice}</div>
            </div>
            <div>
              <div className="text-slate-400 font-medium">Possession</div>
              <div className="font-bold text-slate-800 mt-0.5">{project.possessionDate}</div>
            </div>
          </div>

          {/* Key Bullet Highlights */}
          <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
            {project.highlights.slice(0, 3).map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          {/* Asset Count Badges */}
          <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-semibold text-slate-600">
            {project.images && project.images.length > 0 && (
              <span className="bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-md">
                📷 {project.images.length} Photos
              </span>
            )}
            {project.videos && project.videos.length > 0 && (
              <span className="bg-emerald-50 text-emerald-900 border border-emerald-200 px-2.5 py-1 rounded-md">
                🎥 {project.videos.length} Videos
              </span>
            )}
            {project.brochures && project.brochures.length > 0 && (
              <span className="bg-sky-50 text-sky-900 border border-sky-200 px-2.5 py-1 rounded-md">
                📄 {project.brochures.length} PDF Booklets
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <Link
            href={`/projects/${project.slug}`}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-sm"
          >
            <span>View All Photos, Videos & Full Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={handleWhatsApp}
              className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-3 rounded-lg text-xs transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
              <span>Brochure</span>
            </button>
            <button
              onClick={() => onOpenModal(project.title)}
              className="flex-1 flex items-center justify-center gap-1.5 gold-gradient hover:opacity-90 text-slate-950 font-bold py-2.5 px-3 rounded-lg text-xs transition-opacity shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Site Visit</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
