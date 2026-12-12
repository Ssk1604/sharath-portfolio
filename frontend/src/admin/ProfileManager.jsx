import { useEffect, useState } from 'react';
import { Download, Plus, Save, Trash2, Upload } from 'lucide-react';
import { api, resolveAssetUrl } from '../services/api';
import {
  ConfirmDeleteModal,
  StatusBanner,
  inputClass,
  labelClass,
} from '../components/admin/AdminUI';

export default function ProfileManager() {
  const [profile, setProfile] = useState(null);
  const [socialLinks, setSocialLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notice, setNotice] = useState(null);

  const [newSocial, setNewSocial] = useState({
    platform: '',
    label: '',
    url: '',
    display_order: 0,
    is_visible: true,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prof, links] = await Promise.all([api.getAdminProfile(), api.listSocialLinks()]);
      setProfile(prof);
      setSocialLinks(links);
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const updated = await api.updateAdminProfile(profile);
      setProfile(updated);
      setNotice({ type: 'success', message: 'Profile saved and published to live portfolio.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingResume(true);
    setNotice(null);
    try {
      const asset = await api.uploadResume(file);
      setProfile((prev) => ({
        ...prev,
        resume_url: asset.file_url,
        resume_filename: asset.filename,
      }));
      setNotice({ type: 'success', message: `Resume "${asset.filename}" uploaded.` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploadingResume(false);
      e.target.value = '';
    }
  };

  const handleProfileImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setNotice(null);
    try {
      const asset = await api.uploadImage(file, 'Profile Image');
      const updated = await api.updateAdminProfile({
        ...profile,
        profile_image_url: asset.file_url,
      });
      setProfile(updated);
      setNotice({ type: 'success', message: 'Profile image uploaded and saved.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleRemoveResume = async () => {
    setNotice(null);
    try {
      const updated = await api.updateAdminProfile({
        ...profile,
        resume_url: null,
        resume_filename: null,
      });
      setProfile(updated);
      setNotice({ type: 'success', message: 'Active resume removed from portfolio.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleRemoveProfileImage = async () => {
    setNotice(null);
    try {
      const updated = await api.updateAdminProfile({
        ...profile,
        profile_image_url: null,
      });
      setProfile(updated);
      setNotice({ type: 'success', message: 'Profile photo removed from portfolio.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleAddSocial = async (e) => {
    e.preventDefault();
    try {
      const created = await api.createSocialLink(newSocial);
      setSocialLinks((prev) => [...prev, created]);
      setNewSocial({ platform: '', label: '', url: '', display_order: 0, is_visible: true });
      setNotice({ type: 'success', message: 'Social link added.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleUpdateSocial = async (link) => {
    try {
      const updated = await api.updateSocialLink(link.id, link);
      setSocialLinks((prev) => prev.map((s) => (s.id === link.id ? updated : s)));
      setNotice({ type: 'success', message: `Updated ${updated.label}.` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  const handleDeleteSocial = async () => {
    if (!deleteTarget) return;
    try {
      await api.deleteSocialLink(deleteTarget.id);
      setSocialLinks((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Social link deleted.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  if (loading || !profile) {
    return <p className="text-sm font-mono text-slate-500">Loading profile...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Profile, Resume &amp; Social Links</h1>
        <p className="text-sm text-slate-600 mt-1">
          Updates go live immediately on your portfolio.
        </p>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      {/* Resume & Profile Photo Quick Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-5 bg-white border border-slate-200 rounded-md shadow-xs space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Resume PDF</h2>
          <p className="text-xs text-slate-600">
            {profile.resume_filename
              ? `Current file: ${profile.resume_filename}`
              : 'No resume uploaded yet.'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-md cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{uploadingResume ? 'Uploading...' : 'Upload / Replace PDF'}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResumeUpload}
                className="hidden"
                disabled={uploadingResume}
              />
            </label>
            {profile.resume_url && (
              <>
                <a
                  href={resolveAssetUrl(profile.resume_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md"
                >
                  <Download className="w-3.5 h-3.5 text-blue-600" />
                  Preview PDF
                </a>
                <button
                  type="button"
                  onClick={handleRemoveResume}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono text-red-400 hover:text-red-300 border border-red-900/50 rounded-md cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </>
            )}
          </div>
        </div>

        <div className="p-5 bg-white border border-slate-200 rounded-md shadow-xs space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Profile Image</h2>
          <div className="flex items-center gap-4">
            {profile.profile_image_url ? (
              <img
                src={resolveAssetUrl(profile.profile_image_url)}
                alt="Profile"
                className="w-14 h-14 rounded-md object-cover border border-slate-200"
              />
            ) : (
              <div className="w-14 h-14 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-mono text-slate-400">
                None
              </div>
            )}
            <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-md cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{uploadingImage ? 'Uploading...' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleProfileImageUpload}
                className="hidden"
                disabled={uploadingImage}
              />
            </label>
            {profile.profile_image_url && (
              <button
                type="button"
                onClick={handleRemoveProfileImage}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono text-red-400 hover:text-red-300 border border-red-900/50 rounded-md cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="p-6 bg-white border border-slate-200 rounded-md shadow-xs space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              required
              value={profile.full_name}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Professional Headline</label>
            <input
              type="text"
              required
              value={profile.headline}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="md:col-span-2">
            <label className={labelClass}>Hero Credibility Line</label>
            <input
              type="text"
              required
              value={profile.hero_subtitle}
              onChange={(e) => setProfile({ ...profile, hero_subtitle: e.target.value })}
              placeholder="Ex-Cisco | Cisco Tech for Social Good Hackathon Winner 2026"
              className={inputClass}
            />
            <p className="text-[11px] font-mono text-slate-500 mt-1">
              Displayed below your location on the Hero. Separate highlights with &quot;|&quot;.
            </p>
          </div>
          <div>
            <label className={labelClass}>Contact Email</label>
            <input
              type="email"
              required
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input
              type="text"
              value={profile.location || ''}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className={labelClass}>Availability Message</label>
            <input
              type="text"
              value={profile.availability_message}
              onChange={(e) => setProfile({ ...profile, availability_message: e.target.value })}
              className={inputClass}
            />
          </div>
          <label className="flex items-center gap-2.5 text-sm text-slate-700 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={profile.availability_status}
              onChange={(e) => setProfile({ ...profile, availability_status: e.target.checked })}
              className="accent-blue-600"
            />
            <span>Show Availability Indicator on Hero</span>
          </label>
        </div>

        <div>
          <label className={labelClass}>Short Hero Introduction</label>
          <textarea
            rows={2}
            required
            value={profile.short_intro}
            onChange={(e) => setProfile({ ...profile, short_intro: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>About Description (use blank lines for paragraphs)</label>
          <textarea
            rows={5}
            required
            value={profile.about_description}
            onChange={(e) => setProfile({ ...profile, about_description: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>

      {/* Social Links Manager */}
      <div className="p-6 bg-white border border-slate-200 rounded-md shadow-xs space-y-5">
        <h2 className="text-base font-semibold text-slate-900">Social Links</h2>

        <div className="space-y-3">
          {socialLinks.map((link) => (
            <div
              key={link.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-3 bg-slate-50 border border-slate-200 rounded-md"
            >
              <input
                type="text"
                value={link.platform}
                onChange={(e) =>
                  setSocialLinks((prev) =>
                    prev.map((s) => (s.id === link.id ? { ...s, platform: e.target.value } : s))
                  )
                }
                placeholder="platform"
                className={`${inputClass} sm:col-span-2`}
              />
              <input
                type="text"
                value={link.label}
                onChange={(e) =>
                  setSocialLinks((prev) =>
                    prev.map((s) => (s.id === link.id ? { ...s, label: e.target.value } : s))
                  )
                }
                placeholder="Label"
                className={`${inputClass} sm:col-span-2`}
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) =>
                  setSocialLinks((prev) =>
                    prev.map((s) => (s.id === link.id ? { ...s, url: e.target.value } : s))
                  )
                }
                placeholder="URL"
                className={`${inputClass} sm:col-span-5`}
              />
              <div className="sm:col-span-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateSocial(link)}
                  className="px-3 py-1.5 text-xs font-mono bg-white hover:bg-slate-100 text-blue-600 border border-slate-300 rounded-md cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(link)}
                  className="p-1.5 text-red-600 hover:bg-red-50 border border-slate-300 rounded-md cursor-pointer"
                  aria-label={`Delete ${link.label}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddSocial} className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-3 border-t border-slate-200">
          <input
            type="text"
            required
            placeholder="Platform (e.g. github)"
            value={newSocial.platform}
            onChange={(e) => setNewSocial({ ...newSocial, platform: e.target.value })}
            className={`${inputClass} sm:col-span-3`}
          />
          <input
            type="text"
            required
            placeholder="Label (e.g. GitHub)"
            value={newSocial.label}
            onChange={(e) => setNewSocial({ ...newSocial, label: e.target.value })}
            className={`${inputClass} sm:col-span-3`}
          />
          <input
            type="text"
            required
            placeholder="https://..."
            value={newSocial.url}
            onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
            className={`${inputClass} sm:col-span-4`}
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Link
          </button>
        </form>
      </div>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Social Link"
        description={`Delete "${deleteTarget?.label}" from your social links?`}
        onConfirm={handleDeleteSocial}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
