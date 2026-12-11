import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import { trackPageViewOnce } from '../utils/analytics';
import ScrollProgress from '../components/portfolio/ScrollProgress';
import Navbar from '../components/portfolio/Navbar';
import Hero from '../components/portfolio/Hero';
import About from '../components/portfolio/About';
import Experience from '../components/portfolio/Experience';
import Skills from '../components/portfolio/Skills';
import Projects from '../components/portfolio/Projects';
import ProjectDetailsModal from '../components/portfolio/ProjectDetailsModal';
import EducationAndCertifications from '../components/portfolio/EducationAndCertifications';
import ResumeSection from '../components/portfolio/ResumeSection';
import Footer from '../components/portfolio/Footer';
import FloatingConnect from '../components/portfolio/FloatingConnect';

export default function PortfolioPage() {
  const { data, loading, error, reload } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

  // Reset scroll and stale hash to Home on initial load / refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (data?.settings?.seo_title) {
      document.title = data.settings.seo_title;
    }
    if (data?.settings?.seo_description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', data.settings.seo_description);
      }
    }
  }, [data]);

  useEffect(() => {
    if (!loading && data) {
      trackPageViewOnce();
    }
  }, [loading, data]);

  // Secret keyboard shortcut (Ctrl + Shift + A) to open Admin CMS
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080E1C] flex flex-col items-center justify-center p-6">
        <div className="w-7 h-7 border-2 border-[#273651] border-t-[#D4AF62] rounded-full animate-spin mb-4" />
        <p className="font-mono text-xs text-[#AAB5C8]">Loading portfolio...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080E1C] flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-[#101B35] border border-[#273651] p-6">
          <h1 className="text-lg font-semibold text-[#F5F2EA] mb-2">
            Unable to Load Portfolio
          </h1>
          <p className="text-sm text-[#AAB5C8] mb-5">{error}</p>
          <button
            type="button"
            onClick={reload}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-[#D4AF62] text-[#080E1C] font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080E1C] text-[#F5F2EA]">
      <ScrollProgress />
      <Navbar settings={data?.settings} />
      <main>
        <Hero profile={data?.profile} socialLinks={data?.social_links} portfolio={data} />
        <About portfolio={data} />
        <Experience experiences={data?.experiences} />
        <Skills skillCategories={data?.skill_categories} />
        <Projects projects={data?.projects} onSelectProject={setSelectedProject} />
        <EducationAndCertifications
          education={data?.education}
          certifications={data?.certifications}
          projects={data?.projects}
          onSelectProject={setSelectedProject}
        />
        <ResumeSection profile={data?.profile} settings={data?.settings} />
      </main>
      <Footer settings={data?.settings} socialLinks={data?.social_links} />
      <FloatingConnect />
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
