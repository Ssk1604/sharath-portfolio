import { useEffect, useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { api } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

const EMPTY_EDU = {
  institution: '',
  degree: '',
  field_of_study: '',
  start_date: '',
  end_date: '',
  description: '',
  is_placeholder: false,
  display_order: 1,
  is_published: true,
};

export default function EducationManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setItems(await api.listEducation());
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
    try {
      if (editing.id) {
        const updated = await api.updateEducation(editing.id, editing);
        setItems((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
        setNotice({ type: 'success', message: 'Education updated.' });
      } else {
        const created = await api.createEducation(editing);
        setItems((prev) => [...prev, created]);
        setNotice({ type: 'success', message: 'Education added.' });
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
      await api.deleteEducation(deleteTarget.id);
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Education deleted.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Education Manager</h1>
          <p className="text-sm text-slate-600 mt-1">
            Add, edit, or replace placeholder education entries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_EDU, display_order: items.length + 1 })}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Education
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
              {editing.id ? 'Edit Education' : 'Add Education'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Institution *</label>
              <input
                type="text"
                required
                value={editing.institution}
                onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Degree *</label>
              <input
                type="text"
                required
                value={editing.degree}
                onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Field of Study</label>
              <input
                type="text"
                value={editing.field_of_study || ''}
                onChange={(e) => setEditing({ ...editing, field_of_study: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="text"
                  value={editing.start_date || ''}
                  onChange={(e) => setEditing({ ...editing, start_date: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>End Date</label>
                <input
                  type="text"
                  value={editing.end_date || ''}
                  onChange={(e) => setEditing({ ...editing, end_date: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              rows={3}
              value={editing.description || ''}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputClass}
            />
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
              {saving ? 'Saving...' : 'Save Education'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading education...</p>
      ) : (
        <div className="space-y-3">
          {items.map((edu) => (
            <div
              key={edu.id}
              className="p-4 bg-white border border-slate-200 rounded-md shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-base font-semibold text-slate-900">{edu.degree}</h3>
                <p className="text-xs text-slate-600">{edu.institution}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing({ ...edu })}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(edu)}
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
        title="Delete Education Entry"
        description={`Delete "${deleteTarget?.degree}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
