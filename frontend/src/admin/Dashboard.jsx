import { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  Briefcase,
  Cpu,
  Download,
  Eye,
  FolderGit2,
  GraduationCap,
  Image,
  MousePointerClick,
  RefreshCw,
  RotateCcw,
  Users,
} from 'lucide-react';
import { api } from '../services/api';

const EVENT_LABELS = {
  page_view: 'Page Visit',
  resume_view: 'Resume Viewed',
  resume_download: 'Resume Downloaded',
  project_click: 'Project Clicked',
  social_click: 'Social Link Clicked',
};

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, analyticsRes] = await Promise.all([
        api.getDashboardStats(),
        api.getAnalyticsSummary(),
      ]);
      setStats(statsRes);
      setAnalytics(analyticsRes);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleResetAnalytics = async () => {
    setResetting(true);
    setError('');
    try {
      await api.resetAnalytics();
      setConfirmResetOpen(false);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Failed to reset analytics');
      setConfirmResetOpen(false);
    } finally {
      setResetting(false);
    }
  };

  if (loading) {
    return <p className="text-sm font-mono text-[#AAB5C8]">Loading dashboard metrics...</p>;
  }

  if (error) {
    return (
      <div className="p-4 bg-red-950/40 border border-red-800/60 rounded-md text-sm text-red-200">
        {error}
      </div>
    );
  }

  const analyticsCards = [
    { label: 'Total Views', value: analytics?.total_views ?? 0, icon: Eye },
    { label: 'Unique Visitors', value: analytics?.unique_visitors ?? 0, icon: Users },
    {
      label: 'Resume Views / DL',
      value: `${analytics?.resume_views ?? 0} / ${analytics?.resume_downloads ?? 0}`,
      icon: Download,
    },
    {
      label: 'Project / Social Clicks',
      value: `${analytics?.project_clicks ?? 0} / ${analytics?.social_clicks ?? 0}`,
      icon: MousePointerClick,
    },
  ];

  const cmsCards = [
    { label: 'Total Projects', value: stats.total_projects, icon: FolderGit2, tab: 'projects' },
    { label: 'Published Projects', value: stats.published_projects, icon: FolderGit2, tab: 'projects' },
    { label: 'Total Skills', value: stats.total_skills, icon: Cpu, tab: 'skills' },
    { label: 'Experience', value: stats.experience_entries, icon: Briefcase, tab: 'experience' },
    { label: 'Education', value: stats.education_entries, icon: GraduationCap, tab: 'education' },
    { label: 'Certifications', value: stats.certifications_count, icon: Award, tab: 'certifications' },
    { label: 'Media Assets', value: stats.media_assets_count, icon: Image, tab: 'media' },
    { label: 'Draft Projects', value: stats.draft_projects, icon: FolderGit2, tab: 'projects' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F5F2EA]">Dashboard Overview</h1>
          <p className="text-sm text-[#AAB5C8] mt-1">
            Live visitor analytics and click tracking metrics.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-transparent hover:bg-red-950/30 text-[#AAB5C8] hover:text-red-300 border border-[#273651] hover:border-red-900/60 rounded-md cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Analytics
          </button>
          <button
            type="button"
            onClick={loadAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#0b1528] hover:bg-[#101B35] text-[#E8CD91] border border-[#273651] hover:border-[#D4AF62] rounded-md cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#D4AF62]" />
            Refresh
          </button>
        </div>
      </div>

      {/* Visitor Analytics & Click Tracking */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#D4AF62]" />
          <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[#D4AF62]">
            Visitor Analytics &amp; Click Tracking
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="p-5 bg-[#0b1528] border border-[#273651] rounded-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#AAB5C8]">{card.label}</span>
                  <Icon className="w-4 h-4 text-[#D4AF62]" />
                </div>
                <div className="font-display text-2xl font-bold text-[#F5F2EA]">{card.value}</div>
              </div>
            );
          })}
        </div>

        {/* Recent Visitor Activity Log */}
        <div className="bg-[#0b1528] border border-[#273651] rounded-lg p-5">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4AF62] mb-4">
            Recent Visitor Activity
          </h3>
          {analytics?.recent_activity?.length ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-[#273651] text-[#AAB5C8]">
                    <th className="pb-2.5 pr-4 font-medium">Event</th>
                    <th className="pb-2.5 pr-4 font-medium">Target</th>
                    <th className="pb-2.5 pr-4 font-medium">Referrer</th>
                    <th className="pb-2.5 pr-4 font-medium">Device</th>
                    <th className="pb-2.5 pr-4 font-medium">Location</th>
                    <th className="pb-2.5 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#273651]/50">
                  {analytics.recent_activity.map((ev) => {
                    const loc = [ev.city, ev.country].filter(Boolean).join(', ') || 'Direct / Local';
                    return (
                      <tr key={ev.id} className="text-[#E8EEF7]">
                        <td className="py-2.5 pr-4 text-[#E8CD91]">
                          {EVENT_LABELS[ev.event_type] || ev.event_type}
                        </td>
                        <td className="py-2.5 pr-4 text-[#F5F2EA]">{ev.target || '—'}</td>
                        <td className="py-2.5 pr-4 text-[#AAB5C8]">{ev.referrer}</td>
                        <td className="py-2.5 pr-4 text-[#AAB5C8]">{ev.device_type}</td>
                        <td className="py-2.5 pr-4 text-[#AAB5C8]">{loc}</td>
                        <td className="py-2.5 text-[#AAB5C8] whitespace-nowrap">
                          {new Date(ev.created_at).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-xs font-mono text-[#AAB5C8]/70">
              No public visitor events recorded yet (admin sessions are excluded).
            </p>
          )}
        </div>
      </section>

      {/* CMS Inventory */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-[#D4AF62]">
          CMS Content Inventory
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {cmsCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => onNavigate(card.tab)}
                className="text-left p-5 bg-[#0b1528] hover:bg-[#101B35] border border-[#273651] hover:border-[#D4AF62]/60 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#AAB5C8]">{card.label}</span>
                  <Icon className="w-4 h-4 text-[#D4AF62]" />
                </div>
                <div className="font-display text-2xl font-bold text-[#F5F2EA]">{card.value}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Content Updates */}
      <div className="bg-[#0b1528] border border-[#273651] rounded-lg p-6">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4AF62] mb-4">
          Recent Content Updates
        </h2>
        {stats.recent_updates?.length === 0 ? (
          <p className="text-sm text-[#AAB5C8]">No recent updates recorded.</p>
        ) : (
          <div className="divide-y divide-[#273651]/60">
            {stats.recent_updates.map((item, idx) => (
              <div key={idx} className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#101B35] text-[#E8CD91] border border-[#D4AF62]/40 rounded">
                    {item.section}
                  </span>
                  <span className="text-sm font-medium text-[#F5F2EA]">{item.title}</span>
                </div>
                <span className="text-xs font-mono text-[#AAB5C8]">
                  {new Date(item.updated_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reset Analytics Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060d1a]/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-analytics-title"
          onClick={() => !resetting && setConfirmResetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#0b1528] border border-[#273651] rounded-lg p-6 shadow-2xl space-y-4"
          >
            <h3
              id="reset-analytics-title"
              className="font-display text-lg font-semibold text-[#F5F2EA]"
            >
              Reset Visitor Analytics?
            </h3>
            <p className="text-sm text-[#AAB5C8] leading-relaxed">
              This will permanently clear all recorded visitor logs and reset Total Views, Unique
              Visitors, Resume Views/DL, and Project/Social Clicks back to 0.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={resetting}
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 text-xs font-mono text-[#AAB5C8] hover:text-[#F5F2EA] bg-[#060d1a] border border-[#273651] rounded-md cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={resetting}
                onClick={handleResetAnalytics}
                className="px-4 py-2 text-xs font-mono font-semibold bg-red-600 hover:bg-red-500 text-white rounded-md cursor-pointer disabled:opacity-50"
              >
                {resetting ? 'Resetting...' : 'Yes, Reset Analytics'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
