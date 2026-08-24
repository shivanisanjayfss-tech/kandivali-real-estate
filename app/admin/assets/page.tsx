"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Building2, Image as ImageIcon, Video as VideoIcon, FileText, 
  Search, Filter, RefreshCw, ArrowLeft, Eye, ShieldCheck, 
  HardDrive, Layers, Copy, Check, FileCheck, Info, X
} from 'lucide-react';
import { AssetMetadata } from '@/lib/assetScanner';

export default function AssetLibraryPage() {
  const [assets, setAssets] = useState<AssetMetadata[]>([]);
  const [projectsList, setProjectsList] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [scanning, setScanning] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [hideDuplicates, setHideDuplicates] = useState<boolean>(false);
  const [activeAsset, setActiveAsset] = useState<AssetMetadata | null>(null);
  const [copiedPath, setCopiedPath] = useState<boolean>(false);
  const [scannedAt, setScannedAt] = useState<string>('');
  const [duplicatesCount, setDuplicatesCount] = useState<number>(0);

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        project: selectedProject,
        type: selectedType,
        search: searchTerm,
        hideDuplicates: hideDuplicates.toString(),
      });
      const res = await fetch(`/api/assets?${query.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setAssets(data.assets || []);
        setProjectsList(data.projectsList || []);
        setScannedAt(data.scannedAt || '');
        setDuplicatesCount(data.duplicatesCount || 0);
      }
    } catch (err) {
      console.error('Failed to fetch assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleScan = async () => {
    setScanning(true);
    try {
      const res = await fetch('/api/assets/scan', { method: 'POST' });
      if (res.ok) {
        await fetchAssets();
      }
    } catch (err) {
      console.error('Failed to scan assets:', err);
    } finally {
      setScanning(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, [selectedProject, selectedType, searchTerm, hideDuplicates]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 2000);
  };

  // Metrics
  const totalImages = assets.filter((a) => a.fileType === 'image').length;
  const totalVideos = assets.filter((a) => a.fileType === 'video').length;
  const totalDocs = assets.filter((a) => a.fileType === 'document').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Navbar Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-slate-950 font-bold">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-white text-base leading-tight">Property Asset Library</h1>
              <div className="text-xs text-amber-400 font-mono">Recursive Media Scanner & Manager</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleScan}
              disabled={scanning}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-md transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
              <span>{scanning ? 'Scanning property-assets...' : 'Scan / Sync Assets'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Total Assets</span>
              <Layers className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-white mt-1.5">{assets.length}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Scanned recursively</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Images</span>
              <ImageIcon className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-400 mt-1.5">{totalImages}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">JPG, PNG, WebP, SVG</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Videos</span>
              <VideoIcon className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-extrabold text-purple-400 mt-1.5">{totalVideos}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">MP4, MOV, AVI</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Documents</span>
              <FileText className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-extrabold text-blue-400 mt-1.5">{totalDocs}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">PDF, DOCX</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Duplicates Detected</span>
              <ShieldCheck className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-amber-400 mt-1.5">{duplicatesCount}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Safe checksum hashes</div>
          </div>

        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
          
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search by filename or project..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Project Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Project:</span>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-none"
              >
                <option value="All">All Projects</option>
                {projectsList.map((proj) => (
                  <option key={proj} value={proj}>{proj}</option>
                ))}
              </select>
            </div>

            {/* Type Tabs */}
            <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
              {[
                { label: 'All', value: 'all' },
                { label: 'Images', value: 'image' },
                { label: 'Videos', value: 'video' },
                { label: 'Docs', value: 'document' },
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => setSelectedType(t.value)}
                  className={`px-3 py-1.5 rounded-lg transition-colors ${
                    selectedType === t.value
                      ? 'bg-slate-800 text-amber-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Hide Duplicates Checkbox */}
            <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={hideDuplicates}
                onChange={(e) => setHideDuplicates(e.target.checked)}
                className="rounded border-slate-800 text-amber-500 focus:ring-amber-500 bg-slate-950"
              />
              <span>Hide Duplicates</span>
            </label>
          </div>

        </div>

        {/* Asset Grid */}
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-sm">Scanning & loading assets library...</div>
        ) : assets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {assets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setActiveAsset(asset)}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-slate-700 transition-all cursor-pointer group flex flex-col justify-between"
              >
                {/* Media Preview Box */}
                <div className="relative h-44 bg-slate-950 flex items-center justify-center overflow-hidden border-b border-slate-800">
                  {asset.fileType === 'image' ? (
                    <img
                      src={`/api/assets/file?path=${encodeURIComponent(asset.relativePath)}`}
                      alt={asset.filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : asset.fileType === 'video' ? (
                    <div className="flex flex-col items-center gap-2 text-purple-400">
                      <VideoIcon className="w-10 h-10" />
                      <span className="text-[10px] bg-purple-950/80 border border-purple-800 px-2 py-0.5 rounded font-mono">
                        {asset.filename}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-blue-400">
                      <FileText className="w-10 h-10" />
                      <span className="text-[10px] bg-blue-950/80 border border-blue-800 px-2 py-0.5 rounded font-mono">
                        {asset.filename}
                      </span>
                    </div>
                  )}

                  {/* Project Tag */}
                  <span className="absolute top-2.5 left-2.5 bg-slate-950/90 backdrop-blur text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                    {asset.projectName}
                  </span>

                  {asset.isDuplicate && (
                    <span className="absolute top-2.5 right-2.5 bg-amber-500 text-slate-950 text-[9px] font-extrabold px-2 py-0.5 rounded">
                      Duplicate
                    </span>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-4 space-y-2">
                  <div className="font-bold text-white text-xs truncate" title={asset.filename}>
                    {asset.filename}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>{asset.fileSizeFormatted}</span>
                    <span>{asset.dimensions || asset.fileType}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 p-16 text-center rounded-2xl space-y-3">
            <p className="text-slate-400 text-sm">No assets found matching your selected filters.</p>
            <button
              onClick={() => {
                setSelectedProject('All');
                setSelectedType('all');
                setSearchTerm('');
              }}
              className="text-xs text-amber-400 font-bold underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>

      {/* Asset Details Modal Drawer */}
      {activeAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            
            <button
              onClick={() => setActiveAsset(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-amber-500/10 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded border border-amber-500/30">
                  {activeAsset.projectName}
                </span>
                <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-2 py-0.5 rounded uppercase">
                  {activeAsset.fileType}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white truncate">{activeAsset.filename}</h3>
            </div>

            {/* Modal Media Preview & Metadata */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              
              {/* Preview Box */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-center min-h-48">
                {activeAsset.fileType === 'image' ? (
                  <img
                    src={`/api/assets/file?path=${encodeURIComponent(activeAsset.relativePath)}`}
                    alt={activeAsset.filename}
                    className="max-h-64 object-contain rounded-lg"
                  />
                ) : activeAsset.fileType === 'video' ? (
                  <video
                    controls
                    src={`/api/assets/file?path=${encodeURIComponent(activeAsset.relativePath)}`}
                    className="max-h-64 rounded-lg w-full"
                  />
                ) : (
                  <div className="text-center space-y-2 py-8">
                    <FileText className="w-12 h-12 text-blue-400 mx-auto" />
                    <p className="text-xs text-slate-400">Document File</p>
                  </div>
                )}
              </div>

              {/* Metadata Details Table */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Project Associated:</span>
                  <span className="font-bold text-amber-400">{activeAsset.projectName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">File Size:</span>
                  <span className="font-mono text-white">{activeAsset.fileSizeFormatted} ({activeAsset.fileSizeBytes.toLocaleString()} bytes)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Dimensions / Spec:</span>
                  <span className="font-mono text-white">{activeAsset.dimensions || 'N/A'}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">MD5 Checksum Hash:</span>
                  <span className="font-mono text-slate-400 truncate max-w-xs">{activeAsset.fileHash}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                  <span className="text-slate-400">Relative Path:</span>
                  <span className="font-mono text-slate-300 truncate max-w-xs">{activeAsset.relativePath}</span>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(activeAsset.relativePath)}
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 rounded-lg text-xs transition-colors"
              >
                {copiedPath ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedPath ? 'Copied Path!' : 'Copy Relative File Path'}</span>
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
