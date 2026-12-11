import { useEffect, useState } from 'react';
import { fetchCurrentAdmin, logoutAdmin } from '../services/auth';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import Dashboard from './Dashboard';
import ProfileManager from './ProfileManager';
import ProjectManager from './ProjectManager';
import ExperienceManager from './ExperienceManager';
import SkillsManager from './SkillsManager';
import EducationManager from './EducationManager';
import CertificationManager from './CertificationManager';
import MediaManager from './MediaManager';
import SettingsManager from './SettingsManager';
import InboxManager from './InboxManager';
import { api } from '../services/api';

export default function AdminApp() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [unreadInbox, setUnreadInbox] = useState(0);

  useEffect(() => {
    (async () => {
      const me = await fetchCurrentAdmin();
      setUser(me);
      setCheckingAuth(false);
      if (me) {
        api
          .listInboxMessages('unread')
          .then((res) => setUnreadInbox(res?.unread_count || 0))
          .catch(() => {});
      }
    })();
  }, []);

  const handleLogout = async () => {
    await logoutAdmin();
    setUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#060d1a] flex items-center justify-center">
        <div className="w-7 h-7 border-2 border-[#273651] border-t-[#D4AF62] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AdminLogin onLoginSuccess={(u) => setUser(u)} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'inbox':
        return <InboxManager onUnreadChange={setUnreadInbox} />;
      case 'profile':
        return <ProfileManager />;
      case 'projects':
        return <ProjectManager />;
      case 'experience':
        return <ExperienceManager />;
      case 'skills':
        return <SkillsManager />;
      case 'education':
        return <EducationManager />;
      case 'certifications':
        return <CertificationManager />;
      case 'media':
        return <MediaManager />;
      case 'settings':
        return <SettingsManager />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <AdminLayout
      user={user}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onLogout={handleLogout}
      unreadInbox={unreadInbox}
    >
      {renderTab()}
    </AdminLayout>
  );
}
