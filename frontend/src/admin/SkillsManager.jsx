import { useEffect, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

export default function SkillsManager() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [newCat, setNewCat] = useState({ name: '', slug: '', icon_name: 'Cpu', display_order: 1 });
  const [newSkill, setNewSkill] = useState({
    category_id: '',
    name: '',
    display_order: 1,
    is_published: true,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const cats = await api.listSkillCategories();
      setCategories(cats);
      if (cats.length > 0 && !newSkill.category_id) {
        setNewSkill((prev) => ({ ...prev, category_id: cats[0].id }));
      }
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.createSkillCategory({
        ...newCat,
        slug: newCat.slug || newCat.name.toLowerCase().replace(/\s+/g, '-'),
      });
      setNewCat({ name: '', slug: '', icon_name: 'Cpu', display_order: categories.length + 1 });
      await loadSkills();
      setNotice({ type: 'success', message: 'Skill category created.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      await api.createSkill({
        ...newSkill,
        category_id: Number(newSkill.category_id),
        display_order: Number(newSkill.display_order) || 0,
      });
      setNewSkill((prev) => ({ ...prev, name: '' }));
      await loadSkills();
      setNotice({ type: 'success', message: 'Skill added.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleUpdateSkill = async (skill) => {
    try {
      await api.updateSkill(skill.id, skill);
      await loadSkills();
      setNotice({ type: 'success', message: `Updated skill "${skill.name}".` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === 'category') {
        await api.deleteSkillCategory(deleteTarget.item.id);
      } else {
        await api.deleteSkill(deleteTarget.item.id);
      }
      setDeleteTarget(null);
      await loadSkills();
      setNotice({ type: 'success', message: 'Deleted successfully.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Skills &amp; Categories Manager</h1>
        <p className="text-sm text-slate-600 mt-1">
          Organize technical skills into categories and control display ordering.
        </p>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      {/* Add Category & Add Skill */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleAddCategory}
          className="p-5 bg-white border border-slate-200 rounded-md shadow-xs space-y-4"
        >
          <h2 className="text-sm font-semibold text-slate-900">Add Skill Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Category Name *</label>
              <input
                type="text"
                required
                value={newCat.name}
                onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                placeholder="e.g. Cloud & DevOps"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Icon (Lucide Name)</label>
              <select
                value={newCat.icon_name}
                onChange={(e) => setNewCat({ ...newCat, icon_name: e.target.value })}
                className={inputClass}
              >
                <option value="Code2">Code2</option>
                <option value="Server">Server</option>
                <option value="BrainCircuit">BrainCircuit</option>
                <option value="Database">Database</option>
                <option value="Wrench">Wrench</option>
                <option value="Cpu">Cpu</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Category
          </button>
        </form>

        <form
          onSubmit={handleAddSkill}
          className="p-5 bg-white border border-slate-200 rounded-md shadow-xs space-y-4"
        >
          <h2 className="text-sm font-semibold text-slate-900">Add Skill</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={labelClass}>Category *</label>
              <select
                required
                value={newSkill.category_id}
                onChange={(e) => setNewSkill({ ...newSkill, category_id: e.target.value })}
                className={inputClass}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Skill Name *</label>
              <input
                type="text"
                required
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                placeholder="e.g. Docker"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Order</label>
              <input
                type="number"
                value={newSkill.display_order}
                onChange={(e) => setNewSkill({ ...newSkill, display_order: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Skill
          </button>
        </form>
      </div>

      {/* Categories & Skills List */}
      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading skills...</p>
      ) : (
        <div className="space-y-5">
          {categories.map((cat) => (
            <div key={cat.id} className="p-5 bg-white border border-slate-200 rounded-md shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {cat.name}{' '}
                  <span className="text-xs font-mono text-slate-500">
                    ({cat.skills?.length || 0} skills)
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ type: 'category', item: cat })}
                  className="p-1.5 text-red-600 hover:bg-red-50 border border-slate-200 rounded-md cursor-pointer"
                  aria-label={`Delete category ${cat.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2">
                {(cat.skills || []).map((skill) => (
                  <div
                    key={skill.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 bg-slate-50 border border-slate-200 rounded-md"
                  >
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) =>
                        setCategories((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? {
                                  ...c,
                                  skills: c.skills.map((s) =>
                                    s.id === skill.id ? { ...s, name: e.target.value } : s
                                  ),
                                }
                              : c
                          )
                        )
                      }
                      className={`${inputClass} sm:col-span-4`}
                    />
                    <select
                      value={skill.category_id}
                      onChange={(e) =>
                        setCategories((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? {
                                  ...c,
                                  skills: c.skills.map((s) =>
                                    s.id === skill.id
                                      ? { ...s, category_id: Number(e.target.value) }
                                      : s
                                  ),
                                }
                              : c
                          )
                        )
                      }
                      className={`${inputClass} sm:col-span-3`}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      value={skill.display_order}
                      onChange={(e) =>
                        setCategories((prev) =>
                          prev.map((c) =>
                            c.id === cat.id
                              ? {
                                  ...c,
                                  skills: c.skills.map((s) =>
                                    s.id === skill.id
                                      ? { ...s, display_order: parseInt(e.target.value, 10) || 0 }
                                      : s
                                  ),
                                }
                              : c
                          )
                        )
                      }
                      className={`${inputClass} sm:col-span-2`}
                    />
                    <div className="sm:col-span-3 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateSkill(skill)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono bg-white hover:bg-slate-100 text-blue-600 border border-slate-300 rounded-md cursor-pointer"
                      >
                        <Save className="w-3 h-3" />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget({ type: 'skill', item: skill })}
                        className="p-1.5 text-red-600 hover:bg-red-50 border border-slate-200 rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.type === 'category' ? 'Category' : 'Skill'}`}
        description={`Are you sure you want to delete "${deleteTarget?.item?.name}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
