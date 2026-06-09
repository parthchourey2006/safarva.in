'use client';

import { useEffect, useState } from 'react';
import AdminShell from '../AdminShell';
import { adminFetch } from '../adminFetch';

interface SiteSettings {
  brandName: string;
  aboutText: string;
  copyrightText: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
}

const EMPTY: SiteSettings = {
  brandName: '',
  aboutText: '',
  copyrightText: '',
  contactPhone: '',
  contactEmail: '',
  contactAddress: '',
  facebookUrl: '',
  twitterUrl: '',
  instagramUrl: '',
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettings>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.settings) setForm({ ...EMPTY, ...data.settings });
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const res = await adminFetch('/settings', {
        method: 'PATCH',
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update settings');
      setForm({ ...EMPTY, ...data.settings });
      setMessage('Settings saved successfully. Public footer will refresh on next page load.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update settings');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 4000);
    }
  };

  const update = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <AdminShell>
      <div className="p-8" data-testid="admin-settings-page">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">General Settings</h1>
          <p className="text-gray-600 mt-1">
            Manage the public website footer — brand name, about text, contact details, and social links.
          </p>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-4 border-teal-600"></div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-8 max-w-3xl"
          >
            {/* Branding section */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Branding
              </h2>
              <Field
                label="Brand Name (shown in footer)"
                testid="setting-brandName"
                value={form.brandName}
                onChange={(v) => update('brandName', v)}
                placeholder="Safarva"
              />
              <Field
                label="About Text"
                testid="setting-aboutText"
                textarea
                rows={3}
                value={form.aboutText}
                onChange={(v) => update('aboutText', v)}
                placeholder="Your trusted travel partner..."
              />
              <Field
                label="Copyright Text"
                testid="setting-copyrightText"
                value={form.copyrightText}
                onChange={(v) => update('copyrightText', v)}
                placeholder="© 2025 Safarva. All rights reserved."
              />
            </section>

            {/* Contact section */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Contact Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Field
                  label="Phone"
                  testid="setting-contactPhone"
                  value={form.contactPhone}
                  onChange={(v) => update('contactPhone', v)}
                />
                <Field
                  label="Email"
                  testid="setting-contactEmail"
                  type="email"
                  value={form.contactEmail}
                  onChange={(v) => update('contactEmail', v)}
                />
              </div>
              <Field
                label="Address"
                testid="setting-contactAddress"
                value={form.contactAddress}
                onChange={(v) => update('contactAddress', v)}
              />
            </section>

            {/* Social section */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Social Media Links
              </h2>
              <p className="text-xs text-gray-500">Leave blank to hide a social icon from the footer.</p>
              <Field
                label="Facebook URL"
                testid="setting-facebookUrl"
                value={form.facebookUrl}
                onChange={(v) => update('facebookUrl', v)}
                placeholder="https://facebook.com/yourpage"
              />
              <Field
                label="Twitter / X URL"
                testid="setting-twitterUrl"
                value={form.twitterUrl}
                onChange={(v) => update('twitterUrl', v)}
                placeholder="https://twitter.com/yourhandle"
              />
              <Field
                label="Instagram URL"
                testid="setting-instagramUrl"
                value={form.instagramUrl}
                onChange={(v) => update('instagramUrl', v)}
                placeholder="https://instagram.com/yourhandle"
              />
            </section>

            {error && (
              <div
                data-testid="settings-error"
                className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm"
              >
                {error}
              </div>
            )}
            {message && (
              <div
                data-testid="settings-success"
                className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-sm"
              >
                {message}
              </div>
            )}

            <div className="pt-4 border-t border-gray-100">
              <button
                data-testid="settings-save-button"
                type="submit"
                disabled={saving}
                className="bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg shadow"
              >
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </form>
        )}
      </div>
    </AdminShell>
  );
}

interface FieldProps {
  label: string;
  testid: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  rows?: number;
}

function Field({ label, testid, value, onChange, placeholder, type = 'text', textarea, rows = 2 }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {textarea ? (
        <textarea
          data-testid={testid}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
        />
      ) : (
        <input
          data-testid={testid}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
        />
      )}
    </div>
  );
}
