import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const SECTION_KEYS = [
  'home',
  'about',
  'experience',
  'skills',
  'projects',
  'achievements',
  'resume',
  'contact',
];

export default function Navbar({ settings }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const labels = settings?.nav_labels || {};

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }
      const scrollPos = window.scrollY + 140;
      for (let i = SECTION_KEYS.length - 1; i >= 0; i -= 1) {
        const key = SECTION_KEYS[i];
        const el = document.getElementById(key);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            setActiveSection(key);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: labels.about || 'About' },
    { id: 'experience', label: labels.experience || 'Experience' },
    { id: 'skills', label: labels.skills || 'Skills' },
    { id: 'projects', label: labels.projects || 'Projects' },
    { id: 'achievements', label: 'Achievements & Certifications' },
    { id: 'resume', label: labels.resume || 'Resume' },
    { id: 'contact', label: labels.contact || 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#080E1C]/95 border-b border-[#273651]">
      <nav
        className="max-w-7xl mx-auto px-5 sm:px-10 h-[72px] flex items-center justify-between"
        aria-label="Primary Navigation"
      >
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-bold tracking-[0.06em] uppercase text-[#F5F2EA] hover:text-[#D4AF62] transition-colors duration-200 shrink-0"
        >
          {settings?.brand_name || 'SHARATH KUMAR'}
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm border-b transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-[#D4AF62] border-[#D4AF62]'
                    : 'text-[#AAB5C8] hover:text-[#D4AF62] border-transparent hover:border-[#D4AF62]/50'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#AAB5C8] hover:text-[#D4AF62] border border-[#273651] hover:border-[#D4AF62]/60 transition-colors duration-200 cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-[#273651] bg-[#101B35] px-5 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D4AF62] border-l-2 border-[#D4AF62] bg-[#080E1C]'
                    : 'text-[#AAB5C8] hover:text-[#D4AF62]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
