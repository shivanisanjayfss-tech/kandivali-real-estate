"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building2, Users, Phone, MessageSquare, Download, Filter, Search, ArrowLeft, RefreshCw, CheckCircle2, Clock } from 'lucide-react';
import { BROKER_INFO } from '@/data/projects';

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
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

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
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-slate-950 font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-white text-base leading-tight">Broker Lead CRM Dashboard</h1>
              <div className="text-xs text-amber-400 font-mono">{BROKER_INFO.name}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/assets"
              className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Asset Library</span>
            </Link>
            <button
              onClick={fetchLeads}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={exportCSV}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Total Inquiries</span>
              <Users className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold text-white mt-2">{leads.length}</div>
            <div className="text-[11px] text-slate-500 mt-1">All captured lead submissions</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>New / Uncontacted</span>
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-3xl font-extrabold text-blue-400 mt-2">
              {leads.filter((l) => l.status === 'New').length}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Requires immediate callback</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Site Visits Fixed</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-400 mt-2">
              {leads.filter((l) => l.status === 'Site Visit Fixed').length}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Scheduled for upcoming weekend</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>Deals Booked</span>
              <Building2 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold text-amber-400 mt-2">
              {leads.filter((l) => l.status === 'Booked').length}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Confirmed token & registration</div>
          </div>

        </div>

        {/* Filter & Search Bar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name, phone, project..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400 font-medium">Status Filter:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="New">New Only</option>
              <option value="Contacted">Contacted</option>
              <option value="Site Visit Fixed">Site Visit Fixed</option>
              <option value="Booked">Booked</option>
            </select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-slate-400 text-sm">Loading lead data...</div>
          ) : filteredLeads.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                  <tr>
                    <th className="py-3.5 px-4">Client Name & Phone</th>
                    <th className="py-3.5 px-4">Project</th>
                    <th className="py-3.5 px-4">Req. & Budget</th>
                    <th className="py-3.5 px-4">Region</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-800/50 transition-colors">
                      
                      {/* Name & Phone */}
                      <td className="py-4 px-4">
                        <div className="font-bold text-white text-sm">{lead.name}</div>
                        <div className="text-slate-400 font-mono mt-0.5">{lead.phone}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {new Date(lead.timestamp).toLocaleDateString()} at {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>

                      {/* Project Title */}
                      <td className="py-4 px-4 font-semibold text-slate-200">
                        {lead.projectTitle}
                      </td>

                      {/* BHK & Budget */}
                      <td className="py-4 px-4">
                        <span className="bg-slate-800 text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded">
                          {lead.bhk}
                        </span>
                        <div className="text-slate-400 text-[11px] mt-1">{lead.budget}</div>
                      </td>

                      {/* Region */}
                      <td className="py-4 px-4 text-slate-400">
                        {lead.locationPref}
                      </td>

                      {/* Status Selector */}
                      <td className="py-4 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer ${
                            lead.status === 'New'
                              ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                              : lead.status === 'Contacted'
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                              : lead.status === 'Site Visit Fixed'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                          }`}
                        >
                          <option value="New" className="bg-slate-900 text-white">New</option>
                          <option value="Contacted" className="bg-slate-900 text-white">Contacted</option>
                          <option value="Site Visit Fixed" className="bg-slate-900 text-white">Site Visit Fixed</option>
                          <option value="Booked" className="bg-slate-900 text-white">Booked</option>
                        </select>
                      </td>

                      {/* Direct Actions */}
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`tel:${lead.phone}`}
                            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                            title="Call Lead"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={`https://wa.me/91${lead.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${lead.name}, regarding your inquiry for ${lead.projectTitle} in Kandivali...`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-lg transition-colors"
                            title="WhatsApp Lead"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 text-xs">
              No leads match your criteria.
            </div>
          )}
        </div>

      </main>

    </div>
  );
}
