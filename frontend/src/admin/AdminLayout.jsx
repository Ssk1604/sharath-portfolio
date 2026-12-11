import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview & Analytics', icon: LayoutDashboard },
  { key: 'inbox', label: 'Inbox', icon: Inbox },
  { key: 'profile', label: 'Profile & Resume', icon: User },
  { key: 'projects', label: 'Projects', icon: FolderGit2 },
  { key: 'experience', label: 'Experience', icon: Briefcase },
  { key: 'skills', label: 'Skills', icon: Cpu },
  { key: 'education', label: 'Education', icon: GraduationCap },
  { key: 'certifications', label: 'Certifications', icon: Award },
  { key: 'media', label: 'Media Library', icon: Image },
  { key: 'settings', label: 'Site Settings', icon: Settings },
];

export default function AdminLayout({
  user,
  activeTab,
  onSelectTab,
  onLogout,
  unreadInbox = 0,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelect = (key) => {
    onSelectTab(key);
    setSidebarOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#080E1C] border-r border-[#273651] text-[#F5F2EA]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#273651]">
        <div>
          <div className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF62]">
            SHARATH KUMAR
          </div>
          <div className="text-[11px] text-[#AAB5C8] truncate max-w-[160px]">{user?.email}</div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-[#AAB5C8] hover:text-[#F5F2EA]"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleSelect(item.key)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-md transition-colors cursor-pointer ${
                active
                  ? 'bg-[#17366D] text-[#E8CD91] border border-[#D4AF62]/50'
                  : 'text-[#AAB5C8] hover:text-[#F5F2EA] hover:bg-[#101B35] border border-transparent'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.key === 'inbox' && unreadInbox > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-[#D4AF62] text-[#060d1a] rounded-full">
                  {unreadInbox}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#273651] space-y-1.5">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-[#E8CD91] bg-[#101B35] hover:bg-[#17366D] border border-[#273651] rounded-md transition-colors"
        >
          <span>View Live Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#D4AF62]" />
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-mono text-red-400 hover:bg-red-950/30 border border-transparent hover:border-red-900/50 rounded-md transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060d1a] text-[#F5F2EA] flex">
      {/* Dark Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Dark Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-[#060d1a]/80"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Deep Navy Main Content Surface */}
      <div className="flex-1 min-w-0 flex flex-col bg-[#060d1a]">
        <header className="lg:hidden h-14 px-4 flex items-center justify-between bg-[#080E1C] text-[#F5F2EA] border-b border-[#273651] sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-[#AAB5C8] hover:text-[#F5F2EA] border border-[#273651] rounded-md"
            aria-label="Open admin menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs tracking-widest text-[#D4AF62]">SHARATH KUMAR</span>
          <Link to="/" className="text-xs font-mono text-[#AAB5C8]">
            Live Site
          </Link>
        </header>

        <main className="admin-navy-shell flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
