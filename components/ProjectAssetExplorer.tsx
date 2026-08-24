"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Search, Filter, FileText, Image as ImageIcon, Video, Download, Eye, CheckCircle2, Sparkles, Folder } from 'lucide-react';

interface Asset {
  id: string;
  projectName: string;
  type: 'image' | 'video' | 'document';
  filename: string;
  relativePath: string;
  streamUrl: string;
  sizeFormatted: string;
  dimensions?: string;
  duration?: string;
  isDuplicate?: boolean;
}

export default function ProjectAssetExplorer() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState('All');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMedia, setActiveMedia] = useState<Asset | null>(null);

  useEffect(() => {
    async function fetchAssets() {
      try {
        setLoading(true);
        const res = await fetch('/api/assets');
        if (res.ok) {
          const data = await res.json();
          setAssets(data.assets || []);
        }
      } catch (err) {
        console.error('Failed to load assets:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAssets();
  }, []);

  const projectsList = ['All', 'Godrej Reserve', 'Mahindra Vista', 'Shapoorji Pallonji', 'UK Realty'];

  const filteredAssets = assets.filter((asset) => {
    const projectMatch = selectedProject === 'All' || asset.projectName.toLowerCase().includes(selectedProject.toLowerCase().replace('_', ' '));
    const typeMatch = selectedType === 'all' || asset.type === selectedType || (selectedType === 'document' && asset.type === 'document');
    const searchMatch = !searchQuery || asset.filename.toLowerCase().includes(searchQuery.toLowerCase()) || asset.projectName.toLowerCase().includes(searchQuery.toLowerCase());
    return projectMatch && typeMatch && searchMatch;
  });

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-8 my-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Media Library</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Project Assets, Videos & PDF Booklets
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Explore all official site photos, video walkthroughs, and brochure PDFs for Kandivali projects.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Project Selector */}
          <div className="relative">
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-amber-300 text-xs font-bold rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            >
              {projectsList.map((proj) => (
                <option key={proj} value={proj}>
                  {proj === 'All' ? '📁 All Projects' : `🏢 ${proj}`}
                </option>
              ))}
            </select>
          </div>

          {/* Type Tabs */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            {[
              { label: 'All', value: 'all' },
              { label: '📷 Images', value: 'image' },
              { label: '🎥 Videos', value: 'video' },
              { label: '📄 PDFs', value: 'document' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setSelectedType(tab.value)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedType === tab.value
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
        <input
          type="text"
          placeholder="Search files by name (e.g. Booklet, Titan, Tower 1)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
        />
      </div>

      {/* Assets Grid */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 text-sm animate-pulse">
          Loading project assets and documents...
        </div>
      ) : filteredAssets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/80 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              
              {/* Media Preview Area */}
              <div className="relative h-44 w-full bg-slate-900 flex items-center justify-center overflow-hidden">
                
                <span className="absolute top-2 left-2 z-10 text-[10px] font-bold bg-slate-900/90 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                  {asset.projectName}
                </span>

                {asset.type === 'image' ? (
                  <Image
                    src={asset.streamUrl}
                    alt={asset.filename}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : asset.type === 'video' ? (
                  <div className="relative w-full h-full bg-black flex items-center justify-center">
                    <video
                      src={asset.streamUrl}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                        <Video className="w-5 h-5 fill-white" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <span className="text-xs text-slate-300 font-mono line-clamp-1">
                      {asset.filename}
                    </span>
                  </div>
                )}
              </div>

              {/* Info & Footer */}
              <div className="p-4 space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-white line-clamp-1 hover:text-amber-400 transition-colors">
                    {asset.filename}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1 font-mono">
                    <span className="uppercase">{asset.type}</span>
                    <span>{asset.sizeFormatted}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2">
                  {asset.type === 'document' ? (
                    <a
                      href={asset.streamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 px-3 rounded-lg text-xs transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => setActiveMedia(asset)}
                      className="w-full flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-3 rounded-lg text-xs transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>{asset.type === 'video' ? 'Play Video' : 'View Full Image'}</span>
                    </button>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center text-slate-400 text-sm">
          No assets found matching your filter criteria.
        </div>
      )}

      {/* Lightbox / Video Modal */}
      {activeMedia && (
        <div
          onClick={() => setActiveMedia(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            {activeMedia.type === 'video' ? (
              <video
                controls
                autoPlay
                className="max-w-full max-h-full rounded-2xl border border-slate-700 shadow-2xl"
                src={activeMedia.streamUrl}
              />
            ) : (
              <Image
                src={activeMedia.streamUrl}
                alt={activeMedia.filename}
                fill
                className="object-contain"
              />
            )}
          </div>
        </div>
      )}

    </div>
  );
}
