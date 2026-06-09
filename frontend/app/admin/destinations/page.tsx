'use client';

import { useCallback, useEffect, useState } from 'react';
import AdminShell from '../AdminShell';
import { adminFetch } from '../adminFetch';

interface StateRef {
  name: string;
  slug: string;
}

interface DestinationItem {
  name: string;
  slug: string;
  state: StateRef | null;
  description: string;
  images: string[];
  bestTimeToVisit: string;
  activities: string[];
  attractions: string[];
  travelTips: string;
  categories: string[];
  isActive: boolean;
}

const CATEGORY_OPTIONS = [
  'Popular',
  'Trending',
  'Family',
  'Adventure',
  'Honeymoon',
  'Spiritual',
  'Underrated',
];

const emptyForm = {
  name: '',
  slug: '',
  stateSlug: '',
  description: '',
  images: '',
  bestTimeToVisit: '',
  activities: '',
  attractions: '',
  travelTips: '',
  categories: [] as string[],
};

type FormState = typeof emptyForm;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function AdminDestinationsPage() {
  const [destinations, setDestinations] = useState<DestinationItem[]>([]);
  const [states, setStates] = useState<StateRef[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [stateFilter, setStateFilter] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const [destRes, stateRes] = await Promise.all([
      fetch(`${apiUrl}/destinations${stateFilter ? `?state=${stateFilter}` : ''}`).then((r) => r.json()),
      fetch(`${apiUrl}/states`).then((r) => r.json()),
    ]);
    setDestinations(destRes.destinations || []);
    setStates(stateRes.states || []);
    setLoading(false);
  }, [stateFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditingSlug(null);
    setForm(emptyForm);
    setError('');
    setShowForm(true);
  };

  const openEdit = (d: DestinationItem) => {
    setEditingSlug(d.slug);
    setForm({
      name: d.name,
      slug: d.slug,
      stateSlug: d.state?.slug || '',
      description: d.description,
      images: (d.images || []).join('\n'),
      bestTimeToVisit: d.bestTimeToVisit || '',
      activities: (d.activities || []).join('\n'),
      attractions: (d.attractions || []).join('\n'),
      travelTips: d.travelTips || '',
      categories: d.categories || [],
    });
    setError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingSlug(null);
    setForm(emptyForm);
    setError('');
  };

  const toggleCategory = (cat: string) => {
    setForm((prev) => {
      const has = prev.categories.includes(cat);
      return {
        ...prev,
        categories: has ? prev.categories.filter((c) => c !== cat) : [...prev.categories, cat],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        stateSlug: form.stateSlug,
        description: form.description,
        images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
        bestTimeToVisit: form.bestTimeToVisit,
        activities: form.activities.split('\n').map((s) => s.trim()).filter(Boolean),
        attractions: form.attractions.split('\n').map((s) => s.trim()).filter(Boolean),
        travelTips: form.travelTips,
        categories: form.categories,
      };

      const res = editingSlug
        ? await adminFetch(`/destinations/${editingSlug}`, { method: 'PATCH', body: JSON.stringify(payload) })
        : await adminFetch('/destinations', { method: 'POST', body: JSON.stringify(payload) });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save destination');
      closeForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save destination');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Delete destination "${slug}"? It will be hidden from the public site.`)) return;
    const res = await adminFetch(`/destinations/${slug}`, { method: 'DELETE' });
    if (res.ok) await load();
  };

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-destinations-page">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Destinations</h1>
            <p className="text-gray-600 mt-1">
              {destinations.length} destination{destinations.length === 1 ? '' : 's'}
            </p>
          </div>
          <div className="flex gap-3">
            <select
              data-testid="destinations-state-filter"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
            >
              <option value="">All states</option>
              {states.map((s) => (
                <option key={s.slug} value={s.slug}>{s.name}</option>
              ))}
            </select>
            <button
              data-testid="new-destination-button"
              onClick={openCreate}
              className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow"
            >
              + New Destination
            </button>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-4 border-teal-600"></div>
          </div>
        ) : destinations.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-500" data-testid="destinations-empty">
            No destinations match the current filter.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((d) => (
              <div
                key={d.slug}
                data-testid={`destination-card-${d.slug}`}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {d.images?.[0] && (
                  <img src={d.images[0]} alt={d.name} className="w-full h-40 object-cover" />
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 text-lg">{d.name}</h3>
                  <p className="text-xs text-gray-500">📍 {d.state?.name || '—'} · /{d.slug}</p>
                  <div className="flex flex-wrap gap-1 my-3">
                    {(d.categories || []).slice(0, 4).map((c) => (
                      <span key={c} className="text-xs px-2 py-0.5 bg-teal-50 text-teal-700 rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2 mb-4">{d.description}</p>
                  <div className="flex gap-2">
                    <button
                      data-testid={`edit-destination-${d.slug}`}
                      onClick={() => openEdit(d)}
                      className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg"
                    >
                      Edit
                    </button>
                    <button
                      data-testid={`delete-destination-${d.slug}`}
                      onClick={() => handleDelete(d.slug)}
                      className="flex-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              data-testid="destination-form-modal"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingSlug ? 'Edit Destination' : 'New Destination'}
                </h2>
                <button onClick={closeForm} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                  <div
                    className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm"
                    data-testid="destination-form-error"
                  >
                    {error}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                      data-testid="dest-name"
                      required
                      value={form.name}
                      onChange={(e) => {
                        const name = e.target.value;
                        setForm({
                          ...form,
                          name,
                          slug: editingSlug ? form.slug : slugify(name),
                        });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                    <input
                      data-testid="dest-slug"
                      required
                      disabled={!!editingSlug}
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                  <select
                    data-testid="dest-state"
                    required
                    value={form.stateSlug}
                    onChange={(e) => setForm({ ...form, stateSlug: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select a state</option>
                    {states.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    data-testid="dest-description"
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Images (one URL per line)</label>
                  <textarea
                    data-testid="dest-images"
                    rows={3}
                    value={form.images}
                    onChange={(e) => setForm({ ...form, images: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Best Time to Visit</label>
                    <input
                      data-testid="dest-besttime"
                      value={form.bestTimeToVisit}
                      onChange={(e) => setForm({ ...form, bestTimeToVisit: e.target.value })}
                      placeholder="Oct – Mar"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Travel Tips</label>
                    <input
                      data-testid="dest-tips"
                      value={form.travelTips}
                      onChange={(e) => setForm({ ...form, travelTips: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Activities (one per line)</label>
                    <textarea
                      data-testid="dest-activities"
                      rows={3}
                      value={form.activities}
                      onChange={(e) => setForm({ ...form, activities: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Attractions (one per line)</label>
                    <textarea
                      data-testid="dest-attractions"
                      rows={3}
                      value={form.attractions}
                      onChange={(e) => setForm({ ...form, attractions: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_OPTIONS.map((c) => {
                      const active = form.categories.includes(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          data-testid={`dest-cat-${c.toLowerCase()}`}
                          onClick={() => toggleCategory(c)}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                            active
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-teal-500'
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <button
                    data-testid="dest-save-button"
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg"
                  >
                    {saving ? 'Saving...' : editingSlug ? 'Update Destination' : 'Create Destination'}
                  </button>
                  <button
                    type="button"
                    onClick={closeForm}
                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
