import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export function StatusBanner({ notice, onDismiss }) {
  if (!notice) return null;
  const isError = notice.type === 'error';

  return (
    <div
      role="alert"
      className={`mb-5 flex items-center justify-between gap-3 px-4 py-3 rounded-md border text-sm ${
        isError
          ? 'bg-red-50 border-red-200 text-red-800'
          : 'bg-blue-50 border-blue-200 text-blue-900'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isError ? (
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
        )}
        <span>{notice.message}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="text-slate-500 hover:text-slate-800 cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function ConfirmDeleteModal({ open, title, description, onConfirm, onCancel, loading }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-md shadow-lg p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">{title || 'Confirm Delete'}</h3>
        <p className="text-sm text-slate-600 mb-6">
          {description || 'Are you sure you want to delete this item? This action cannot be undone.'}
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 text-xs font-medium bg-red-600 hover:bg-red-700 text-white rounded-md cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 rounded-md text-slate-900 placeholder-slate-400 focus:outline-none';

export const labelClass = 'block text-xs font-mono uppercase tracking-wider text-slate-600 mb-1.5';
