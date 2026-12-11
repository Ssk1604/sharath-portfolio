import { useEffect, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Mail,
  MailOpen,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { api } from '../services/api';

const FILTERS = [
  { key: '', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'read', label: 'Read' },
  { key: 'archived', label: 'Archived' },
];

export default function InboxManager({ onUnreadChange }) {
  const [data, setData] = useState({ unread_count: 0, total_count: 0, items: [] });
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);

  const loadInbox = async (filter = statusFilter) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.listInboxMessages(filter);
      setData(res);
      if (onUnreadChange) onUnreadChange(res.unread_count || 0);
    } catch (err) {
      setError(err.message || 'Failed to load inbox messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInbox(statusFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    try {
      await api.updateInboxMessageStatus(id, nextStatus);
      await loadInbox(statusFilter);
    } catch (err) {
      setError(err.message || 'Unable to update message status');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    setBusyId(id);
    try {
      await api.deleteInboxMessage(id);
      await loadInbox(statusFilter);
    } catch (err) {
      setError(err.message || 'Unable to delete message');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F5F2EA]">
            Contact &amp; Connect Inbox
          </h1>
          <p className="text-sm text-[#AAB5C8] mt-1">
            Messages and connection requests from visitors.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadInbox(statusFilter)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#0b1528] hover:bg-[#101B35] text-[#E8CD91] border border-[#273651] hover:border-[#D4AF62] rounded-md cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#D4AF62]" />
          Refresh
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#273651] pb-3">
        {FILTERS.map((f) => {
          const active = statusFilter === f.key;
          return (
            <button
              key={f.key || 'all'}
              type="button"
              onClick={() => setStatusFilter(f.key)}
              className={`px-3.5 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                active
                  ? 'bg-[#D4AF62] text-[#060d1a] font-semibold'
                  : 'bg-[#0b1528] text-[#AAB5C8] hover:text-[#F5F2EA] border border-[#273651]'
              }`}
            >
              {f.label}
              {f.key === 'unread' && data.unread_count > 0 ? ` (${data.unread_count})` : ''}
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 bg-red-950/40 border border-red-800/60 rounded-md text-sm text-red-200"
        >
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm font-mono text-[#AAB5C8]">Loading inbox...</p>
      ) : data.items.length === 0 ? (
        <div className="p-10 bg-[#0b1528] border border-[#273651] rounded-lg text-center space-y-2">
          <Inbox className="w-8 h-8 text-[#D4AF62]/70 mx-auto" />
          <p className="text-sm font-medium text-[#F5F2EA]">No messages found</p>
          <p className="text-xs text-[#AAB5C8]">
            New submissions from visitors will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.items.map((item) => {
            const isUnread = item.status === 'unread';
            const isArchived = item.status === 'archived';
            const isBusy = busyId === item.id;

            return (
              <div
                key={item.id}
                className={`p-5 rounded-lg border transition-colors ${
                  isUnread
                    ? 'bg-[#0b1528] border-[#D4AF62]/60'
                    : 'bg-[#0b1528]/70 border-[#273651]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-base font-semibold text-[#F5F2EA]">
                        {item.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded border ${
                          isUnread
                            ? 'bg-[#D4AF62]/15 text-[#E8CD91] border-[#D4AF62]/50'
                            : isArchived
                              ? 'bg-[#101B35] text-[#AAB5C8]/70 border-[#273651]'
                              : 'bg-[#17366D]/30 text-[#A7C7F7] border-[#273651]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-[#AAB5C8] bg-[#060d1a] border border-[#273651] rounded">
                        {item.source === 'connect_popup' ? 'Connect Popup' : 'Contact Section'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                      <a
                        href={`mailto:${item.email}?subject=${encodeURIComponent(
                          `Re: Portfolio Inquiry from ${item.name}`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-[#E8CD91] hover:text-[#D4AF62] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#D4AF62]" />
                        <span>{item.email}</span>
                      </a>

                      {item.linkedin_url && (
                        <a
                          href={item.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#AAB5C8] hover:text-[#D4AF62] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#D4AF62]" />
                          <span>LinkedIn Profile</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-[#AAB5C8]">
                    {new Date(item.created_at).toLocaleString()}
                  </span>
                </div>

                {item.message ? (
                  <p className="mt-4 text-sm text-[#E8EEF7] leading-relaxed whitespace-pre-wrap bg-[#060d1a] border border-[#273651]/70 rounded-md p-3.5">
                    {item.message}
                  </p>
                ) : (
                  <p className="mt-3 text-xs font-mono italic text-[#AAB5C8]/70">
                    No message body provided.
                  </p>
                )}

                <div className="mt-4 pt-3 border-t border-[#273651]/70 flex flex-wrap items-center gap-3">
                  {isUnread ? (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleStatusChange(item.id, 'read')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#060d1a] bg-[#D4AF62] hover:bg-[#E8CD91] font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark Read
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleStatusChange(item.id, 'unread')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#E8CD91] bg-[#101B35] hover:bg-[#17366D]/50 border border-[#273651] rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <MailOpen className="w-3.5 h-3.5 text-[#D4AF62]" />
                      Mark Unread
                    </button>
                  )}

                  {!isArchived && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleStatusChange(item.id, 'archived')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#AAB5C8] hover:text-[#F5F2EA] bg-[#101B35] border border-[#273651] rounded-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      Archive
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleDelete(item.id)}
                    className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-red-400 hover:text-red-300 hover:bg-red-950/30 border border-transparent hover:border-red-900/50 rounded-md transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
