"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building2, Users, Phone, MessageSquare, Download, Filter, Search, ArrowLeft, RefreshCw, CheckCircle2, Clock, Sparkles, Video, Copy, Check, Share2, FileText, Play } from 'lucide-react';
import { BROKER_INFO, KANDIVALI_PROJECTS } from '@/data/projects';

interface Lead {
  id: string;
  name: string;
  phone: string;
  bhk: string;
  budget: string;
  locationPref: string;
  projectTitle: string;
  timestamp: string;
  status: 'New' | 'Contacted' | 'Site Visit Fixed' | 'Booked';
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'crm' | 'ai-generator'>('crm');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // AI Script Generator State
  const [selectedProjectId, setSelectedProjectId] = useState<string>(KANDIVALI_PROJECTS[0]?.id || '');
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customLocation, setCustomLocation] = useState<string>('');
  const [customPricing, setCustomPricing] = useState<string>('');
  const [customBHK, setCustomBHK] = useState<string>('');
  const [customHighlights, setCustomHighlights] = useState<string>('');
  
  const [generating, setGenerating] = useState<boolean>(false);
  const [aiOutput, setAiOutput] = useState<any>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status: newStatus as Lead['status'] } : l))
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Phone', 'BHK', 'Budget', 'Location Pref', 'Project', 'Status', 'Date'];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name}"`,
      `"${l.phone}"`,
      `"${l.bhk}"`,
      `"${l.budget}"`,
      `"${l.locationPref}"`,
      `"${l.projectTitle}"`,
      `"${l.status}"`,
      `"${new Date(l.timestamp).toLocaleString()}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Kandivali_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerateScript = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/ai-script-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: selectedProjectId,
          customTitle,
          customLocation,
          customPricing,
          customBHK,
          customHighlights
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAiOutput(data);
      }
    } catch (err) {
      console.error('AI Generation Failed:', err);
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = (text: string, sectionKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  const filteredLeads = leads.filter((l) => {
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchSearch =
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone.includes(searchTerm) ||
      l.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Admin Navbar */}
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-slate-950 font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-white text-base leading-tight">Broker Command Center</h1>
              <div className="text-xs text-amber-400 font-mono">{BROKER_INFO.name}</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('crm')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'crm'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Customer Leads CRM ({leads.length})</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('ai-generator');
                if (!aiOutput) handleGenerateScript();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'ai-generator'
                  ? 'gold-gradient text-slate-950 shadow-md'
                  : 'text-amber-400 hover:text-amber-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>✨ AI Video & Ad Script Generator</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
        
        {activeTab === 'crm' ? (
          /* TAB 1: CUSTOMER LEADS CRM */
          <div className="space-y-6">
            
            {/* Stats Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div className="text-xs text-slate-400 font-medium">Total Inquiries</div>
                <div className="text-2xl font-extrabold text-white mt-1">{leads.length}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div className="text-xs text-amber-400 font-medium">New Leads</div>
                <div className="text-2xl font-extrabold text-amber-400 mt-1">
                  {leads.filter((l) => l.status === 'New').length}
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div className="text-xs text-emerald-400 font-medium">Site Visits Fixed</div>
                <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                  {leads.filter((l) => l.status === 'Site Visit Fixed').length}
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div className="text-xs text-blue-400 font-medium">Booked Deals</div>
                <div className="text-2xl font-extrabold text-blue-400 mt-1">
                  {leads.filter((l) => l.status === 'Booked').length}
                </div>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search lead by name, phone or project..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
                  <Filter className="w-3.5 h-3.5 text-amber-500" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-transparent text-white focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Site Visit Fixed">Site Visit Fixed</option>
                    <option value="Booked">Booked</option>
                  </select>
                </div>

                <button
                  onClick={exportCSV}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>
            </div>

            {/* Leads Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              {loading ? (
                <div className="p-12 text-center text-slate-400 flex items-center justify-center gap-2">
                  <RefreshCw className="w-5 h-5 animate-spin text-amber-500" />
                  <span>Loading fresh inquiries...</span>
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="p-12 text-center text-slate-500 text-sm">
                  No inquiries found matching your filters.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                      <tr>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Phone</th>
                        <th className="p-4">Project</th>
                        <th className="p-4">BHK & Budget</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Quick Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-4 font-bold text-white text-sm">{lead.name}</td>
                          <td className="p-4 text-slate-300 font-mono">{lead.phone}</td>
                          <td className="p-4 text-amber-300 font-semibold">{lead.projectTitle}</td>
                          <td className="p-4 text-slate-300">
                            <div>{lead.bhk}</div>
                            <div className="text-[11px] text-slate-500">{lead.budget}</div>
                          </td>
                          <td className="p-4 text-slate-400 text-[11px]">
                            {new Date(lead.timestamp).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                          <td className="p-4">
                            <select
                              value={lead.status}
                              onChange={(e) => updateStatus(lead.id, e.target.value)}
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-md border focus:outline-none cursor-pointer ${
                                lead.status === 'New'
                                  ? 'bg-amber-950 text-amber-300 border-amber-800'
                                  : lead.status === 'Site Visit Fixed'
                                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                                  : lead.status === 'Booked'
                                  ? 'bg-blue-950 text-blue-300 border-blue-800'
                                  : 'bg-slate-800 text-slate-300 border-slate-700'
                              }`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Site Visit Fixed">Site Visit Fixed</option>
                              <option value="Booked">Booked</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <a
                                href={`https://wa.me/91${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                                  `Namaste ${lead.name}! Thank you for inquiring about ${lead.projectTitle} with Vinay Pal Real Estate. We offer Free Door-to-Door Cab Pickup for site visits. When are you free for a sample flat visit?`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] transition-colors"
                              >
                                <MessageSquare className="w-3 h-3 fill-white" /> WhatsApp
                              </a>
                              <a
                                href={`tel:${lead.phone}`}
                                className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] transition-colors"
                              >
                                <Phone className="w-3 h-3" /> Call
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* TAB 2: AI VIDEO REEL & AD SCRIPT GENERATOR */
          <div className="space-y-6">
            
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 p-6 rounded-2xl border border-amber-900/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-slate-950 font-bold shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-white">AI Video Reels & Meta Ad Script Engine</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Generate high-converting 30-sec Instagram Reel scripts, watch sample flat video walkthroughs & copy ad text in 1 click!
                  </p>
                </div>
              </div>
            </div>

            {/* Input Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Project Selection & Custom Specs */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 border-b border-slate-800 pb-3">
                  <Building2 className="w-4 h-4" /> 1. Select Project or Custom Property
                </h3>

                <div>
                  <label className="text-xs text-slate-400 font-medium block mb-1.5">Choose Featured Project:</label>
                  <select
                    value={selectedProjectId}
                    onChange={(e) => {
                      setSelectedProjectId(e.target.value);
                      setCustomTitle('');
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    <option value="">-- Custom Property (Type Below) --</option>
                    {KANDIVALI_PROJECTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.region})
                      </option>
                    ))}
                  </select>
                </div>

                {!selectedProjectId && (
                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Custom Property Title:</label>
                      <input
                        type="text"
                        placeholder="e.g. Ruparel Palacio"
                        value={customTitle}
                        onChange={(e) => setCustomTitle(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Location:</label>
                      <input
                        type="text"
                        placeholder="e.g. Mahavir Nagar, Kandivali West"
                        value={customLocation}
                        onChange={(e) => setCustomLocation(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">Price:</label>
                        <input
                          type="text"
                          placeholder="₹ 1.85 Cr*"
                          value={customPricing}
                          onChange={(e) => setCustomPricing(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">BHK:</label>
                        <input
                          type="text"
                          placeholder="2 BHK"
                          value={customBHK}
                          onChange={(e) => setCustomBHK(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleGenerateScript}
                  disabled={generating}
                  className="w-full flex items-center justify-center gap-2 gold-gradient hover:opacity-90 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />
                  <span>{generating ? 'AI Generating Script...' : '✨ Generate AI Reel & Ad Scripts'}</span>
                </button>
              </div>

              {/* AI Output Display */}
              <div className="md:col-span-2 space-y-6">
                {aiOutput ? (
                  <div className="space-y-6">
                    
                    {/* SECTION 0: OFFICIAL MP4 VIDEO WALKTHROUGHS */}
                    {aiOutput.reelScript.videos && aiOutput.reelScript.videos.length > 0 && (
                      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                          <Video className="w-5 h-5 text-emerald-400" />
                          <h3 className="font-bold text-white text-sm">
                            📹 Official Sample Flat Video Walkthroughs ({aiOutput.reelScript.videos.length})
                          </h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {aiOutput.reelScript.videos.map((vid: string, idx: number) => (
                            <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                              <video
                                src={vid}
                                controls
                                className="w-full aspect-video rounded-lg object-cover bg-black"
                              />
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-200">Clip {idx + 1} Walkthrough</span>
                                <a
                                  href={vid}
                                  download
                                  className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors"
                                >
                                  <Download className="w-3 h-3" /> Download MP4
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SECTION 1: 30-SEC REEL PLAYBOOK */}
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2">
                          <Video className="w-5 h-5 text-amber-500" />
                          <h3 className="font-bold text-white text-sm">{aiOutput.reelScript.title}</h3>
                        </div>
                        <span className="text-[11px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full">
                          {aiOutput.reelScript.duration}
                        </span>
                      </div>

                      <div className="text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                        <span className="font-bold text-slate-200">🎵 Music Suggestion:</span> {aiOutput.reelScript.musicSuggestion}
                      </div>

                      <div className="space-y-3">
                        {aiOutput.reelScript.scenes.map((scene: any, idx: number) => (
                          <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/60 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between font-bold text-amber-400">
                              <span>Scene {idx + 1} ({scene.timing})</span>
                            </div>
                            <div className="text-slate-300"><span className="text-slate-500 font-medium">Visual Shot:</span> {scene.visual}</div>
                            <div className="text-emerald-400 font-mono"><span className="text-slate-500 font-medium">Text Overlay:</span> {scene.textOverlay.replace(/\n/g, ' | ')}</div>
                            <div className="text-slate-200 italic"><span className="text-slate-500 font-medium not-italic">Voiceover (Hinglish):</span> &quot;{scene.voiceover}&quot;</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION 2: META PAID AD COPY & TARGETING */}
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2">
                          <Share2 className="w-5 h-5 text-blue-400" />
                          <h3 className="font-bold text-white text-sm">{aiOutput.metaAdCopy.title}</h3>
                        </div>
                        <button
                          onClick={() => copyToClipboard(aiOutput.metaAdCopy.primaryText, 'meta')}
                          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          {copiedSection === 'meta' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedSection === 'meta' ? 'Copied Ad Copy!' : 'Copy Ad Text'}</span>
                        </button>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {aiOutput.metaAdCopy.primaryText}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                          <div className="text-slate-500 font-medium mb-1">Ad Headline:</div>
                          <div className="font-bold text-white">{aiOutput.metaAdCopy.headline}</div>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                          <div className="text-slate-500 font-medium mb-1">Target Demographics:</div>
                          <div className="text-slate-300">{aiOutput.metaAdCopy.targetAudience}</div>
                        </div>
                      </div>
                    </div>

                    {/* SECTION 3: WHATSAPP BROADCAST & PINNED COMMENT */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                            <MessageSquare className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                            <span>WhatsApp Broadcast</span>
                          </div>
                          <button
                            onClick={() => copyToClipboard(aiOutput.whatsappBroadcast.text, 'wa')}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-[11px] cursor-pointer"
                          >
                            {copiedSection === 'wa' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                          {aiOutput.whatsappBroadcast.text}
                        </div>
                      </div>

                      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                            <FileText className="w-4 h-4" />
                            <span>Pinned Reel Comment</span>
                          </div>
                          <button
                            onClick={() => copyToClipboard(aiOutput.pinnedComment.text, 'pin')}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-[11px] cursor-pointer"
                          >
                            {copiedSection === 'pin' ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                          {aiOutput.pinnedComment.text}
                        </div>
                      </div>

                    </div>

                  </div>
                ) : (
                  <div className="bg-slate-900 border border-slate-800 p-12 rounded-2xl text-center text-slate-500 text-sm flex flex-col items-center justify-center gap-3">
                    <Sparkles className="w-8 h-8 text-amber-500/60" />
                    <div>Click <strong>&quot;Generate AI Reel & Ad Scripts&quot;</strong> to create instant video scripts & ad copies for your properties.</div>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
}
