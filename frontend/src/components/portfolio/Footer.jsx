import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';

export default function Footer({ settings, socialLinks = [] }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080E1C] py-10 border-t border-[#273651]/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-mono text-xs text-[#F5F2EA]">
            &copy; {year} {settings?.copyright_name || 'Sharath Kumar Samala'}
          </p>
          {settings?.footer_text && (
            <p className="text-xs text-[#AAB5C8] mt-1">{settings.footer_text}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {socialLinks.map((link) => {
            const p = link.platform.toLowerCase();
            const Icon = p === 'github' ? Github : p === 'linkedin' ? Linkedin : Mail;
            return (
              <a
                key={link.id}
                href={link.url}
                target={p === 'email' ? undefined : '_blank'}
                rel={p === 'email' ? undefined : 'noopener noreferrer'}
                onClick={() => trackEvent('social_click', link.label || link.platform)}
                className="text-xs font-mono text-[#AAB5C8] hover:text-[#E8CD91] inline-flex items-center gap-1.5 transition-colors"
              >
                <Icon className="w-3.5 h-3.5 text-[#D4AF62]" aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#E8CD91] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
