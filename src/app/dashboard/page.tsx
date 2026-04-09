"use client";

import { useEffect, useState } from "react";

interface Lead {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  property_interest: string | null;
  budget_range: string | null;
  preferred_location: string | null;
  source: string;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  nurturing: "bg-purple-100 text-purple-800",
  qualified: "bg-green-100 text-green-800",
  scheduled: "bg-indigo-100 text-indigo-800",
  converted: "bg-emerald-100 text-emerald-800",
  lost: "bg-red-100 text-red-800",
};

const STATUS_OPTIONS = ["new", "contacted", "nurturing", "qualified", "scheduled", "converted", "lost"];

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const fetchLeads = async () => {
    try {
      const url = filter ? `/api/leads?status=${filter}` : "/api/leads";
      const res = await fetch(url);
      const data = await res.json();
      setLeads(data.leads || []);
    } catch (err) {
      console.error("Failed to fetch leads:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
    }
  };

  const totalLeads = leads.length;
  const byStatus = STATUS_OPTIONS.reduce(
    (acc, s) => {
      acc[s] = leads.filter((l) => l.status === s).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">LeadFlow Dashboard</h1>
            <p className="text-sm text-gray-500">Real Estate Lead Pipeline</p>
          </div>
          <div className="flex gap-3">
            <a href="/" className="text-sm text-blue-600 hover:underline">
              ← Landing Page
            </a>
            <a href="/schedule" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
              + Book Appointment
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-3xl font-bold text-blue-600">{totalLeads}</p>
            <p className="text-sm text-gray-500">Total Leads</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-3xl font-bold text-yellow-600">{byStatus["new"] || 0}</p>
            <p className="text-sm text-gray-500">New</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-3xl font-bold text-purple-600">{byStatus["nurturing"] || 0}</p>
            <p className="text-sm text-gray-500">Nurturing</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-3xl font-bold text-green-600">{byStatus["converted"] || 0}</p>
            <p className="text-sm text-gray-500">Converted</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-4 flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter("")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              !filter ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All ({totalLeads})
          </button>
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === s ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {s} ({byStatus[s] || 0})
            </button>
          ))}
        </div>

        {/* Lead Table */}
        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading leads...</div>
        ) : leads.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No leads found. Share the landing page to start capturing!</div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Email</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Interest</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Location</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-medium">{lead.name || "—"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{lead.email}</td>
                    <td className="px-4 py-3 text-sm capitalize">{lead.property_interest || "—"}</td>
                    <td className="px-4 py-3 text-sm">{lead.preferred_location || "—"}</td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer ${
                          STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedLead(lead)}
                        className="text-blue-600 text-sm hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedLead(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold">{selectedLead.name || "Unnamed Lead"}</h3>
              <button onClick={() => setSelectedLead(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <p><span className="font-medium text-gray-500">Email:</span> {selectedLead.email}</p>
              <p><span className="font-medium text-gray-500">Phone:</span> {selectedLead.phone || "—"}</p>
              <p><span className="font-medium text-gray-500">Interest:</span> {selectedLead.property_interest || "—"}</p>
              <p><span className="font-medium text-gray-500">Budget:</span> {selectedLead.budget_range || "—"}</p>
              <p><span className="font-medium text-gray-500">Location:</span> {selectedLead.preferred_location || "—"}</p>
              <p><span className="font-medium text-gray-500">Source:</span> {selectedLead.source}</p>
              <p><span className="font-medium text-gray-500">Created:</span> {new Date(selectedLead.created_at).toLocaleDateString()}</p>
              <p><span className="font-medium text-gray-500">Status:</span> <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_COLORS[selectedLead.status]}`}>{selectedLead.status}</span></p>
              {selectedLead.notes && <p><span className="font-medium text-gray-500">Notes:</span> {selectedLead.notes}</p>}
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href={`/schedule?lead_id=${selectedLead.id}&name=${encodeURIComponent(selectedLead.name || "")}&email=${encodeURIComponent(selectedLead.email)}`}
                className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Schedule Consultation
              </a>
              <button
                onClick={() => { updateStatus(selectedLead.id, "lost"); setSelectedLead(null); }}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition"
              >
                Mark Lost
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}