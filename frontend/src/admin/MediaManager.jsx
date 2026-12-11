import { useEffect, useState } from 'react';
import { Copy, FileText, Trash2, Upload } from 'lucide-react';
import { api, resolveAssetUrl } from '../services/api';
import { ConfirmDeleteModal, StatusBanner } from '../components/admin/AdminUI';

export default function MediaManager() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadMedia = async () => {
    setLoading(true);
    try {
      setAssets(await api.listMedia());
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleUploadImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setNotice(null);
    try {
      const asset = await api.uploadImage(file, file.name);
      setAssets((prev) => [asset, ...prev]);
      setNotice({ type: 'success', message: `Uploaded "${asset.filename}".` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleUploadResume = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setNotice(null);
    try {
      const asset = await api.uploadResume(file);
      setAssets((prev) => [asset, ...prev]);
      setNotice({ type: 'success', message: `Resume "${asset.filename}" uploaded & activated.` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setNotice({ type: 'success', message: `Copied URL: ${url}` });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.deleteMedia(deleteTarget.id);
      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice({ type: 'success', message: 'Media asset deleted.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Media Library</h1>
          <p className="text-sm text-slate-600 mt-1">
            Upload images (PNG, JPG, WEBP, SVG up to 5MB) and Resume PDFs (up to 10MB).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUploadImage}
              className="hidden"
              disabled={uploading}
            />
          </label>
          <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white rounded-md cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>Upload Resume PDF</span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleUploadResume}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      <StatusBanner notice={notice} onDismiss={() => setNotice(null)} />

      {loading ? (
        <p className="text-sm font-mono text-slate-500">Loading media assets...</p>
      ) : assets.length === 0 ? (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-md text-sm text-slate-500">
          No uploaded media assets yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="bg-white border border-slate-200 rounded-md shadow-xs overflow-hidden flex flex-col justify-between"
            >
              {asset.file_type === 'image' ? (
                <div className="h-40 bg-slate-100 border-b border-slate-200">
                  <img
                    src={resolveAssetUrl(asset.file_url)}
                    alt={asset.alt_text || asset.filename}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-40 bg-slate-50 border-b border-slate-200 flex flex-col items-center justify-center gap-2">
                  <FileText className="w-10 h-10 text-blue-600" />
                  <span className="text-xs font-mono text-slate-500">PDF Document</span>
                </div>
              )}

              <div className="p-4 space-y-3">
                <div>
                  <div className="text-sm font-medium text-slate-900 truncate">{asset.filename}</div>
                  <div className="text-[11px] font-mono text-slate-500">
                    {(asset.file_size / 1024).toFixed(1)} KB · {asset.file_type}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(asset.file_url)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    Copy Path
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(asset)}
                    className="p-1.5 text-red-600 hover:bg-red-50 border border-slate-200 rounded-md cursor-pointer"
                    aria-label={`Delete ${asset.filename}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Delete "${deleteTarget?.filename}" from disk and database?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
