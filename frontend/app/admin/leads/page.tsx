'use client';

import { useCallback, useEffect, useState } from 'react';
import AdminShell from '../AdminShell';
import { adminFetch } from '../adminFetch';

interface TripRequest {
  _id: string;
  name: string;
  mobile: string;
  email: string;
  destinations: string[];
  travelDates: string;
  numberOfTravelers: string;
  budget: string;
  tripType: string;
  hotelPreference: string;
  transportation: string;
  meal: string;
  specialRequirements: string;
  status: 'new' | 'contacted' | 'in_progress' | 'closed';
  adminNotes: string;
  createdAt: string;
}

const STATUSES: Array<{ value: TripRequest['status']; label: string; pill: string }> = [
  { value: 'new', label: 'New', pill: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 'contacted', label: 'Contacted', pill: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'in_progress', label: 'In Progress', pill: 'bg-amber-100 text-amber-700 border-amber-200' },
  { value: 'closed', label: 'Closed', pill: 'bg-gray-100 text-gray-700 border-gray-200' },
];

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<TripRequest[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<TripRequest | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const url = filterStatus ? `/trip-requests?status=${filterStatus}` : '/trip-requests';
    const res = await adminFetch(url);
    const data = await res.json();
    setLeads(data.tripRequests || []);
    setLoading(false);
  }, [filterStatus]);

  useEffect(() => {
    load();
  }, [load]);

  const updateLead = async (id: string, updates: Partial<TripRequest>) => {
    const res = await adminFetch(`/trip-requests/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l._id === id ? data.tripRequest : l)));
      if (selected && selected._id === id) setSelected(data.tripRequest);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm('Delete this lead permanently?')) return;
    const res = await adminFetch(`/trip-requests/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l._id !== id));
      if (selected && selected._id === id) setSelected(null);
    }
  };

  const statusPill = (status: TripRequest['status']) => {
    const s = STATUSES.find((x) => x.value === status);
    return s ? s.pill : 'bg-gray-100 text-gray-700';
  };

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-leads-page">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Trip Request Leads</h1>
            <p className="text-gray-600 mt-1">{leads.length} submission{leads.length === 1 ? '' : 's'}</p>
          </div>
          <select
            data-testid="leads-status-filter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
          >
            <option value="">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-4 border-teal-600"></div>
          </div>
        ) : leads.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-500" data-testid="leads-empty">
            No leads found.
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Destinations</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Travel Dates</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Travelers</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Budget</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-gray-50" data-testid={`lead-row-${lead._id}`}>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-xs text-gray-500">{new Date(lead.createdAt).toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>{lead.email}</div>
                      <div className="text-gray-500">{lead.mobile}</div>
                    </td>
                    <td className="px-6 py-4 text-sm max-w-xs">{lead.destinations.join(', ')}</td>
                    <td className="px-6 py-4 text-sm">{lead.travelDates}</td>
                    <td className="px-6 py-4 text-sm">{lead.numberOfTravelers}</td>
                    <td className="px-6 py-4 text-sm">{lead.budget}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-2.5 py-1 text-xs font-medium border rounded-full ${statusPill(lead.status)}`}
                      >
                        {STATUSES.find((s) => s.value === lead.status)?.label || lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2 whitespace-nowrap">
                      <button
                        data-testid={`view-lead-${lead._id}`}
                        onClick={() => setSelected(lead)}
                        className="text-teal-600 hover:text-teal-700 font-medium"
                      >
                        View
                      </button>
                      <button
                        data-testid={`delete-lead-${lead._id}`}
                        onClick={() => deleteLead(lead._id)}
                        className="text-red-600 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Detail Modal */}
        {selected && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            data-testid="lead-detail-modal"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">{selected.name}</h2>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                  data-testid="close-lead-modal"
                >
                  ×
                </button>
              </div>
              <div className="p-6 space-y-5 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Email" value={selected.email} />
                  <Field label="Mobile" value={selected.mobile} />
                  <Field label="Travel Dates" value={selected.travelDates} />
                  <Field label="Travelers" value={selected.numberOfTravelers} />
                  <Field label="Budget" value={selected.budget} />
                  <Field label="Trip Type" value={selected.tripType} />
                  <Field label="Hotel" value={selected.hotelPreference} />
                  <Field label="Transportation" value={selected.transportation} />
                  <Field label="Meal" value={selected.meal} />
                </div>
                <Field label="Destinations" value={selected.destinations.join(', ')} />
                {selected.specialRequirements && (
                  <Field label="Special Requirements" value={selected.specialRequirements} />
                )}

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Status</label>
                  <select
                    data-testid="lead-status-select"
                    value={selected.status}
                    onChange={(e) =>
                      updateLead(selected._id, { status: e.target.value as TripRequest['status'] })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Admin Notes</label>
                  <textarea
                    data-testid="lead-notes-textarea"
                    rows={4}
                    value={selected.adminNotes || ''}
                    onChange={(e) => setSelected({ ...selected, adminNotes: e.target.value })}
                    onBlur={() => updateLead(selected._id, { adminNotes: selected.adminNotes })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    placeholder="Internal notes for this lead..."
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase">{label}</p>
      <p className="text-gray-900 mt-1">{value}</p>
    </div>
  );
}
