import { useEffect, useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { api } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

const EMPTY_EXP = {
  company: '',
  position: '',
  employment_type: 'Full-time',
  location: '',
  start_date: '',
  end_date: '',
  is_current: false,
  description: '',
  responsibilities: [],
  technologies: [],
  display_order: 1,
  is_published: true,
};

export default function ExperienceManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [respText, setRespText] = useState('');
  const [techText, setTechText] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setItems(await api.listExperience());
      } catch (err) {
        setNotice({ type: 'error', message: err.message });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const openNew = () => {
    setEditing({ ...EMPTY_EXP, display_order: items.length + 1 });
    setRespText('');
    setTechText('');
  };

  const openEdit = (item) => {
    setEditing({ ...item });
    setRespText((item.responsibilities || []).join('\n'));
    setTechText((item.technologies || []).join(', '));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const payload = {
      ...editing,
      responsibilities: respText.split('\n').map((s) => s.trim()).filter(Boolean),
      technologies: techText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editing.id) {
        const updated = await api.updateExperience(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
        setNotice({ type: 'success', message: 'Experience updated.' });
      } else {
        const created = await api.createExperience(payload);
        setItems((prev) => [...prev, created]);
        setNotice({ type: 'success', message: 'Experience added.' });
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
      await api.deleteExperience(deleteTarget.id);
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Experience deleted.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Experience Manager</h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage work history, responsibilities, and timeline order.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Experience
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
              {editing.id ? `Edit: ${editing.company}` : 'Add Experience'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Company *</label>
              <input
                type="text"
                required
                value={editing.company}
                onChange={(e) => setEditing({ ...editing, company: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Position *</label>
              <input
                type="text"
                required
                value={editing.position}
                onChange={(e) => setEditing({ ...editing, position: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Employment Type</label>
              <input
                type="text"
                value={editing.employment_type || ''}
                onChange={(e) => setEditing({ ...editing, employment_type: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                type="text"
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="text"
                required
                value={editing.start_date}
                onChange={(e) => setEditing({ ...editing, start_date: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>End Date</label>
              <input
                type="text"
                disabled={editing.is_current}
                value={editing.is_current ? 'Present' : editing.end_date || ''}
                onChange={(e) => setEditing({ ...editing, end_date: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_current}
                onChange={(e) => setEditing({ ...editing, is_current: e.target.checked })}
                className="accent-blue-600"
              />
              Current Role
            </label>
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

          <div>
            <label className={labelClass}>Summary Description *</label>
            <textarea
              rows={3}
              required
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Responsibilities (one per line)</label>
            <textarea
              rows={4}
              value={respText}
              onChange={(e) => setRespText(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Technologies (comma-separated)</label>
              <input
                type="text"
                value={techText}
                onChange={(e) => setTechText(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Display Order</label>
              <input
                type="number"
                value={editing.display_order}
                onChange={(e) =>
                  setEditing({ ...editing, display_order: parseInt(e.target.value, 10) || 0 })
                }
                className={inputClass}
              />
            </div>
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
              {saving ? 'Saving...' : 'Save Experience'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading experience...</p>
      ) : (
        <div className="space-y-3">
          {items.map((exp) => (
            <div
              key={exp.id}
              className="p-4 bg-white border border-slate-200 rounded-md shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {exp.position} · <span className="text-blue-600">{exp.company}</span>
                </h3>
                <p className="text-xs font-mono text-slate-500 mt-0.5">
                  {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(exp)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(exp)}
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
        title="Delete Experience"
        description={`Delete "${deleteTarget?.company} — ${deleteTarget?.position}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
