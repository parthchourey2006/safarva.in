'use client';

import { useCallback, useEffect, useState } from 'react';
import AdminShell from '../AdminShell';
import { adminFetch } from '../adminFetch';

interface StateItem {
  name: string;
  slug: string;
  description: string;
  bannerImage: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const emptyForm = { name: '', slug: '', description: '', bannerImage: '' };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default function AdminStatesPage() {
  const [states, setStates] = useState<StateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/states`);
    const data = await res.json();
    setStates(data.states || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditingSlug(null);
    setForm(emptyForm);
    setError('');
    setShowForm(true);
  };

  const openEdit = (s: StateItem) => {
    setEditingSlug(s.slug);
    setForm({
      name: s.name,
      slug: s.slug,
      description: s.description,
      bannerImage: s.bannerImage || '',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      const res = editingSlug
        ? await adminFetch(`/states/${editingSlug}`, { method: 'PATCH', body: JSON.stringify(payload) })
        : await adminFetch('/states', { method: 'POST', body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save state');
      closeForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save state');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Delete state "${slug}"? It will be hidden from the public site.`)) return;
    const res = await adminFetch(`/states/${slug}`, { method: 'DELETE' });
    if (res.ok) await load();
  };

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-states-page">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">States</h1>
            <p className="text-gray-600 mt-1">{states.length} state{states.length === 1 ? '' : 's'}</p>
          </div>
          <button
            data-testid="new-state-button"
            onClick={openCreate}
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow"
          >
            + New State
          </button>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-4 border-teal-600"></div>
          </div>
        ) : states.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-500" data-testid="states-empty">
            No states yet. Click &quot;+ New State&quot; to add one.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {states.map((s) => (
              <div
                key={s.slug}
                data-testid={`state-card-${s.slug}`}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
              >
                {s.bannerImage && (
                  <img src={s.bannerImage} alt={s.name} className="w-full h-40 object-cover" />
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 text-lg">{s.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">/{s.slug}</p>
                  <p className="text-sm text-gray-700 line-clamp-3 mb-4">{s.description}</p>
                  <div className="flex gap-2">
                    <button
                      data-testid={`edit-state-${s.slug}`}
                      onClick={() => openEdit(s)}
                      className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg"
                    >
                      Edit
                    </button>
                    <button
                      data-testid={`delete-state-${s.slug}`}
                      onClick={() => handleDelete(s.slug)}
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
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              data-testid="state-form-modal"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingSlug ? 'Edit State' : 'New State'}
                </h2>
                <button onClick={closeForm} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                  <div className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm" data-testid="state-form-error">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input
                    data-testid="state-name"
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
                    data-testid="state-slug"
                    required
                    disabled={!!editingSlug}
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    data-testid="state-description"
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image URL</label>
                  <input
                    data-testid="state-banner"
                    value={form.bannerImage}
                    onChange={(e) => setForm({ ...form, bannerImage: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                  {form.bannerImage && (
                    <img src={form.bannerImage} alt="preview" className="mt-2 h-24 w-full object-cover rounded-lg" />
                  )}
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  <button
                    data-testid="state-save-button"
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg"
                  >
                    {saving ? 'Saving...' : editingSlug ? 'Update State' : 'Create State'}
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
