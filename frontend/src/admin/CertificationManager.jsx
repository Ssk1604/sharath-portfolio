import { useEffect, useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { api } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

const EMPTY_CERT = {
  name: '',
  issuing_organization: '',
  issue_date: '',
  credential_url: '',
  is_placeholder: false,
  display_order: 1,
  is_published: true,
};

export default function CertificationManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setItems(await api.listCertifications());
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
    const payload = {
      ...editing,
      credential_url: editing.credential_url?.trim() || null,
    };
    try {
      if (editing.id) {
        const updated = await api.updateCertification(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
        setNotice({ type: 'success', message: 'Certification updated.' });
      } else {
        const created = await api.createCertification(payload);
        setItems((prev) => [...prev, created]);
        setNotice({ type: 'success', message: 'Certification added.' });
      }
      setEditing(null);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.deleteCertification(deleteTarget.id);
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Certification deleted.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Certifications Manager</h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage verified credentials and certifications.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_CERT, display_order: items.length + 1 })}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Certification
        </button>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      {editing && (
        <form
          onSubmit={handleSave}
          className="p-6 bg-white border border-blue-300 rounded-md shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">
              {editing.id ? 'Edit Certification' : 'Add Certification'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Certification Name *</label>
              <input
                type="text"
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Issuing Organization *</label>
              <input
                type="text"
                required
                value={editing.issuing_organization}
                onChange={(e) => setEditing({ ...editing, issuing_organization: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Issue Date</label>
              <input
                type="text"
                value={editing.issue_date || ''}
                onChange={(e) => setEditing({ ...editing, issue_date: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Credential URL</label>
              <input
                type="url"
                value={editing.credential_url || ''}
                onChange={(e) => setEditing({ ...editing, credential_url: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_published}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                className="accent-blue-600"
              />
              Published
            </label>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 text-xs bg-white text-slate-700 border border-slate-300 rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Certification'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading certifications...</p>
      ) : (
        <div className="space-y-3">
          {items.map((cert) => (
            <div
              key={cert.id}
              className="p-4 bg-white border border-slate-200 rounded-md shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900">{cert.name}</h3>
                <p className="text-xs text-slate-600">{cert.issuing_organization}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing({ ...cert })}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(cert)}
                  className="p-2 text-red-600 hover:bg-red-50 border border-slate-200 rounded-md cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Certification"
        description={`Delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
