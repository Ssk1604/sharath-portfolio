import { useEffect, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Save, Search, Trash2, Upload, X } from 'lucide-react';
import { api, resolveAssetUrl } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  short_description: '',
  problem_statement: '',
  technical_approach: '',
  contribution: '',
  implementation_concepts: [],
  screenshots: [],
  thumbnail_url: '',
  github_url: '',
  live_demo_url: '',
  visualization_type: '',
  is_featured: false,
  is_published: true,
  display_order: 0,
  technologies: [],
};

export default function ProjectManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [notice, setNotice] = useState(null);

  const [editing, setEditing] = useState(null);
  const [techText, setTechText] = useState('');
  const [conceptsText, setConceptsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await api.listAdminProjects();
      setProjects(res);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openNew = () => {
    setEditing({ ...EMPTY_PROJECT, display_order: projects.length + 1 });
    setTechText('');
    setConceptsText('');
  };

  const openEdit = (p) => {
    setEditing({ ...p });
    setTechText((p.technologies || []).join(', '));
    setConceptsText((p.implementation_concepts || []).join('\n'));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const payload = {
      ...editing,
      slug: editing.slug?.trim() || null,
      thumbnail_url: editing.thumbnail_url?.trim() || null,
      github_url: editing.github_url?.trim() || null,
      live_demo_url: editing.live_demo_url?.trim() || null,
      visualization_type: editing.visualization_type || null,
      technologies: techText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      implementation_concepts: conceptsText
        .split('\n')
        .map((c) => c.trim())
        .filter(Boolean),
    };

    try {
      if (editing.id) {
        const updated = await api.updateProject(editing.id, payload);
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        setNotice({ type: 'success', message: `Project "${updated.title}" updated.` });
      } else {
        const created = await api.createProject(payload);
        setProjects((prev) => [...prev, created]);
        setNotice({ type: 'success', message: `Project "${created.title}" created.` });
      }
      setEditing(null);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (p) => {
    try {
      const updated = await api.togglePublishProject(p.id);
      setProjects((prev) => prev.map((item) => (item.id === p.id ? updated : item)));
      setNotice({
        type: 'success',
        message: `"${updated.title}" is now ${updated.is_published ? 'Published' : 'Draft'}.`,
      });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.deleteProject(deleteTarget.id);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setNotice({ type: 'success', message: `Deleted "${deleteTarget.title}".` });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleUploadThumbnail = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const asset = await api.uploadImage(file, editing.title || 'Project thumbnail');
      setEditing((prev) => ({ ...prev, thumbnail_url: asset.file_url }));
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleUploadScreenshot = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const asset = await api.uploadImage(file, editing.title || 'Project screenshot');
      setEditing((prev) => ({
        ...prev,
        screenshots: [...(prev.screenshots || []), asset.file_url],
      }));
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.short_description.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (filter === 'published') return p.is_published;
    if (filter === 'draft') return !p.is_published;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Project Manager</h1>
          <p className="text-sm text-slate-600 mt-1">
            Create, edit, publish, and reorder portfolio projects.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className={`${inputClass} pl-9`}
          />
        </div>
        <div className="flex items-center gap-1.5">
          {['all', 'published', 'draft'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-2 text-xs font-mono capitalize rounded-md border cursor-pointer ${
                filter === f
                  ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                  : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Editor Panel */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="p-6 bg-white border border-blue-300 rounded-md shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">
              {editing.id ? `Edit: ${editing.title}` : 'Create New Project'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className={labelClass}>Project Title *</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub Repository URL</label>
              <input
                type="url"
                value={editing.github_url || ''}
                onChange={(e) => setEditing({ ...editing, github_url: e.target.value })}
                placeholder="https://github.com/..."
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Live Demo URL</label>
              <input
                type="url"
                value={editing.live_demo_url || ''}
                onChange={(e) => setEditing({ ...editing, live_demo_url: e.target.value })}
                placeholder="https://..."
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

          <div>
            <label className={labelClass}>Short Description *</label>
            <textarea
              rows={2}
              required
              value={editing.short_description}
              onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Problem Statement</label>
              <textarea
                rows={3}
                value={editing.problem_statement}
                onChange={(e) => setEditing({ ...editing, problem_statement: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Technical Approach</label>
              <textarea
                rows={3}
                value={editing.technical_approach}
                onChange={(e) => setEditing({ ...editing, technical_approach: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>My Contribution</label>
              <textarea
                rows={3}
                value={editing.contribution}
                onChange={(e) => setEditing({ ...editing, contribution: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Implementation Concepts (one per line)</label>
              <textarea
                rows={3}
                value={conceptsText}
                onChange={(e) => setConceptsText(e.target.value)}
                placeholder="Document uploads&#10;OCR extraction"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Technologies (comma-separated)</label>
            <input
              type="text"
              value={techText}
              onChange={(e) => setTechText(e.target.value)}
              placeholder="Python, FastAPI, OpenCV, JWT"
              className={inputClass}
            />
          </div>

          {/* Thumbnail & Screenshots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div>
              <label className={labelClass}>Thumbnail Image</label>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-900 text-white rounded-md cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>{uploading ? 'Uploading...' : 'Upload Thumbnail'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadThumbnail}
                    className="hidden"
                  />
                </label>
                {editing.thumbnail_url && (
                  <img
                    src={resolveAssetUrl(editing.thumbnail_url)}
                    alt="Thumbnail"
                    className="h-10 w-16 object-cover rounded-md border border-slate-200"
                  />
                )}
              </div>
            </div>

            <div>
              <label className={labelClass}>Project Screenshots</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-slate-900 text-white rounded-md cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>Add Screenshot</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadScreenshot}
                    className="hidden"
                  />
                </label>
                {(editing.screenshots || []).map((src, idx) => (
                  <div key={idx} className="relative group">
                    <img
                      src={resolveAssetUrl(src)}
                      alt={`Screenshot ${idx + 1}`}
                      className="h-10 w-14 object-cover rounded-md border border-slate-200"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing((prev) => ({
                          ...prev,
                          screenshots: prev.screenshots.filter((_, i) => i !== idx),
                        }))
                      }
                      className="absolute -top-1.5 -right-1.5 bg-red-600 text-white rounded-full p-0.5 cursor-pointer"
                      aria-label="Remove screenshot"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
            <div className="flex items-center gap-6">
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

            <div className="flex items-center gap-3">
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
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {saving ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Projects List */}
      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading projects...</p>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-md text-sm text-slate-500">
          No projects match your filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="p-4 bg-white border border-slate-200 rounded-md shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">#{p.display_order}</span>
                  <h3 className="text-base font-semibold text-slate-900">{p.title}</h3>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono rounded border ${
                      p.is_published
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-slate-100 border-slate-200 text-slate-500'
                    }`}
                  >
                    {p.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-1">{p.short_description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleTogglePublish(p)}
                  title={p.is_published ? 'Unpublish' : 'Publish'}
                  className="p-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-md cursor-pointer"
                >
                  {p.is_published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(p)}
                  className="p-2 text-red-600 hover:bg-red-50 border border-slate-200 rounded-md cursor-pointer"
                  aria-label={`Delete ${p.title}`}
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
        title="Delete Project"
        description={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
