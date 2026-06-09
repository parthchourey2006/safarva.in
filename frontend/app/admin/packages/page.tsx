'use client';

import { useCallback, useEffect, useState } from 'react';
import AdminShell from '../AdminShell';
import { adminFetch } from '../adminFetch';

interface Destination {
  _id: string;
  name: string;
  slug: string;
}

interface DayItinerary {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

interface PackageItem {
  _id: string;
  name: string;
  slug: string;
  destination: { name: string; slug: string } | string;
  description: string;
  duration: string;
  price: number;
  images: string[];
  itinerary: DayItinerary[];
  inclusions: string[];
  exclusions: string[];
  hotelDetails: string;
  transportation: string;
  termsAndConditions: string;
  isFeatured: boolean;
  isActive: boolean;
}

const emptyForm = {
  name: '',
  slug: '',
  destinationSlug: '',
  description: '',
  duration: '',
  price: '',
  images: '',
  inclusions: '',
  exclusions: '',
  hotelDetails: '',
  transportation: '',
  termsAndConditions: '',
  itinerary: '',
  isFeatured: false,
};

type FormState = typeof emptyForm;

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const [pkgRes, destRes] = await Promise.all([
      adminFetch('/packages/admin/all').then((r) => r.json()),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/destinations`).then((r) => r.json()),
    ]);
    setPackages(pkgRes.packages || []);
    setDestinations(destRes.destinations || []);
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

  const openEdit = (pkg: PackageItem) => {
    setEditingSlug(pkg.slug);
    setForm({
      name: pkg.name,
      slug: pkg.slug,
      destinationSlug:
        typeof pkg.destination === 'string' ? '' : pkg.destination?.slug || '',
      description: pkg.description,
      duration: pkg.duration,
      price: String(pkg.price),
      images: (pkg.images || []).join('\n'),
      inclusions: (pkg.inclusions || []).join('\n'),
      exclusions: (pkg.exclusions || []).join('\n'),
      hotelDetails: pkg.hotelDetails || '',
      transportation: pkg.transportation || '',
      termsAndConditions: pkg.termsAndConditions || '',
      itinerary: JSON.stringify(pkg.itinerary || [], null, 2),
      isFeatured: pkg.isFeatured,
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
      let itinerary: DayItinerary[] = [];
      if (form.itinerary.trim()) {
        try {
          itinerary = JSON.parse(form.itinerary);
          if (!Array.isArray(itinerary)) throw new Error('Itinerary must be an array');
        } catch (err) {
          throw new Error('Invalid itinerary JSON: ' + (err instanceof Error ? err.message : 'parse error'));
        }
      }

      const payload = {
        name: form.name,
        slug: form.slug,
        destinationSlug: form.destinationSlug,
        description: form.description,
        duration: form.duration,
        price: Number(form.price),
        images: form.images.split('\n').map((s) => s.trim()).filter(Boolean),
        inclusions: form.inclusions.split('\n').map((s) => s.trim()).filter(Boolean),
        exclusions: form.exclusions.split('\n').map((s) => s.trim()).filter(Boolean),
        hotelDetails: form.hotelDetails,
        transportation: form.transportation,
        termsAndConditions: form.termsAndConditions,
        itinerary,
        isFeatured: form.isFeatured,
      };

      const res = editingSlug
        ? await adminFetch(`/packages/${editingSlug}`, {
            method: 'PATCH',
            body: JSON.stringify(payload),
          })
        : await adminFetch('/packages', {
            method: 'POST',
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save package');

      closeForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save package');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('Delete this package?')) return;
    const res = await adminFetch(`/packages/${slug}`, { method: 'DELETE' });
    if (res.ok) await load();
  };

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-packages-page">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Packages</h1>
            <p className="text-gray-600 mt-1">{packages.length} package{packages.length === 1 ? '' : 's'}</p>
          </div>
          <button
            data-testid="new-package-button"
            onClick={openCreate}
            className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow"
          >
            + New Package
          </button>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-4 border-teal-600"></div>
          </div>
        ) : packages.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-500" data-testid="packages-empty">
            No packages yet. Click "+ New Package" to add your first one.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => {
              const destName = typeof pkg.destination === 'string' ? '—' : pkg.destination?.name || '—';
              return (
                <div
                  key={pkg._id}
                  data-testid={`package-card-${pkg.slug}`}
                  className={`bg-white rounded-xl shadow-sm border overflow-hidden ${
                    pkg.isActive ? 'border-gray-100' : 'border-red-200 opacity-70'
                  }`}
                >
                  {pkg.images?.[0] && (
                    <img src={pkg.images[0]} alt={pkg.name} className="w-full h-40 object-cover" />
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900 flex-1">{pkg.name}</h3>
                      {pkg.isFeatured && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full">★ Featured</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-3">📍 {destName} · {pkg.duration}</p>
                    <p className="text-sm text-gray-700 line-clamp-2 mb-4">{pkg.description}</p>
                    <p className="text-lg font-bold text-teal-600 mb-4">₹{pkg.price?.toLocaleString()}</p>
                    <div className="flex gap-2">
                      <button
                        data-testid={`edit-package-${pkg.slug}`}
                        onClick={() => openEdit(pkg)}
                        className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        data-testid={`delete-package-${pkg.slug}`}
                        onClick={() => handleDelete(pkg.slug)}
                        className="flex-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-medium rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Form modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" data-testid="package-form-modal">
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingSlug ? 'Edit Package' : 'New Package'}
                </h2>
                <button onClick={closeForm} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                  <div className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm" data-testid="package-form-error">
                    {error}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Name *" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid="pkg-name" />
                  <FormField
                    label="Slug *"
                    required
                    value={form.slug}
                    onChange={(v) => setForm({ ...form, slug: v.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    testid="pkg-slug"
                    disabled={!!editingSlug}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destination *</label>
                  <select
                    data-testid="pkg-destination"
                    required
                    value={form.destinationSlug}
                    onChange={(e) => setForm({ ...form, destinationSlug: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select a destination</option>
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    data-testid="pkg-description"
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Duration * (e.g. 5 Days / 4 Nights)" required value={form.duration} onChange={(v) => setForm({ ...form, duration: v })} testid="pkg-duration" />
                  <FormField label="Price * (₹)" required type="number" value={form.price} onChange={(v) => setForm({ ...form, price: v })} testid="pkg-price" />
                </div>

                <FormField label="Image URLs (one per line)" textarea rows={3} value={form.images} onChange={(v) => setForm({ ...form, images: v })} testid="pkg-images" />

                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Inclusions (one per line)" textarea rows={4} value={form.inclusions} onChange={(v) => setForm({ ...form, inclusions: v })} testid="pkg-inclusions" />
                  <FormField label="Exclusions (one per line)" textarea rows={4} value={form.exclusions} onChange={(v) => setForm({ ...form, exclusions: v })} testid="pkg-exclusions" />
                </div>

                <FormField label="Hotel Details" textarea rows={2} value={form.hotelDetails} onChange={(v) => setForm({ ...form, hotelDetails: v })} testid="pkg-hotels" />
                <FormField label="Transportation" textarea rows={2} value={form.transportation} onChange={(v) => setForm({ ...form, transportation: v })} testid="pkg-transport" />
                <FormField label="Terms & Conditions" textarea rows={2} value={form.termsAndConditions} onChange={(v) => setForm({ ...form, termsAndConditions: v })} testid="pkg-terms" />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Itinerary (JSON array of {`{day, title, description, activities[]}`})
                  </label>
                  <textarea
                    data-testid="pkg-itinerary"
                    rows={6}
                    value={form.itinerary}
                    onChange={(e) => setForm({ ...form, itinerary: e.target.value })}
                    placeholder='[{"day":1,"title":"Arrival","description":"...","activities":["Check-in"]}]'
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 font-mono text-xs"
                  />
                </div>

                <label className="flex items-center gap-2">
                  <input
                    data-testid="pkg-featured"
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">Mark as Featured</span>
                </label>

                <div className="flex gap-3 pt-4 border-t">
                  <button
                    data-testid="pkg-save-button"
                    type="submit"
                    disabled={saving}
                    className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg"
                  >
                    {saving ? 'Saving...' : editingSlug ? 'Update Package' : 'Create Package'}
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

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  testid: string;
  required?: boolean;
  type?: string;
  textarea?: boolean;
  rows?: number;
  disabled?: boolean;
}

function FormField({ label, value, onChange, testid, required, type = 'text', textarea, rows = 2, disabled }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {textarea ? (
        <textarea
          data-testid={testid}
          required={required}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
        />
      ) : (
        <input
          data-testid={testid}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 disabled:bg-gray-100"
        />
      )}
    </div>
  );
}
