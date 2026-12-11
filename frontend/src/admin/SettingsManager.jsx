import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { api } from '../services/api';
import { StatusBanner, inputClass, labelClass } from '../components/admin/AdminUI';

export default function SettingsManager() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setSettings(await api.getAdminSettings());
      } catch (err) {
        setNotice({ type: 'error', message: err.message });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const updated = await api.updateAdminSettings(settings);
      setSettings(updated);
      setNotice({ type: 'success', message: 'Website settings saved.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const updateNavLabel = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      nav_labels: {
        ...(prev.nav_labels || {}),
        [key]: value,
      },
    }));
  };

  if (loading || !settings) {
    return <p className="text-sm font-mono text-slate-500">Loading website settings...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Website &amp; SEO Settings</h1>
        <p className="text-sm text-slate-600 mt-1">
          Configure navigation labels, contact copy, footer, copyright, and SEO metadata.
        </p>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      <form
        onSubmit={handleSave}
        className="p-6 bg-white border border-slate-200 rounded-md shadow-xs space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Brand Name (Navbar)</label>
            <input
              type="text"
              required
              value={settings.brand_name}
              onChange={(e) => setSettings({ ...settings, brand_name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Contact Section Heading</label>
            <input
              type="text"
              required
              value={settings.contact_heading}
              onChange={(e) => setSettings({ ...settings, contact_heading: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Copyright Name</label>
            <input
              type="text"
              required
              value={settings.copyright_name}
              onChange={(e) => setSettings({ ...settings, copyright_name: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Contact Subheading</label>
          <textarea
            rows={2}
            value={settings.contact_subheading}
            onChange={(e) => setSettings({ ...settings, contact_subheading: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Footer Text</label>
          <input
            type="text"
            value={settings.footer_text}
            onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })}
            className={inputClass}
          />
        </div>

        {/* Navigation Labels */}
        <div className="pt-4 border-t border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Navigation Labels</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {['about', 'experience', 'skills', 'projects', 'resume', 'contact'].map(
              (key) => (
                <div key={key}>
                  <label className={labelClass}>{key}</label>
                  <input
                    type="text"
                    value={settings.nav_labels?.[key] || ''}
                    onChange={(e) => updateNavLabel(key, e.target.value)}
                    className={inputClass}
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* SEO */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">SEO &amp; Browser Tab</h2>
          <div>
            <label className={labelClass}>SEO Title</label>
            <input
              type="text"
              required
              value={settings.seo_title}
              onChange={(e) => setSettings({ ...settings, seo_title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>SEO Meta Description</label>
            <textarea
              rows={2}
              required
              value={settings.seo_description}
              onChange={(e) => setSettings({ ...settings, seo_description: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
