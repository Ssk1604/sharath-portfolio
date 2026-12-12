import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { resolveAssetUrl } from '../../services/api';
import SectionBackdrop from './SectionBackdrop';

export default function About({ portfolio }) {
  const profile = portfolio?.profile;
  const paragraphs = (profile?.about_description || '')
    .split('\n\n')
    .filter((p) => p.trim());
  const avatarUrl = resolveAssetUrl(profile?.profile_image_url);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [avatarUrl]);

  return (
    <section id="about" className="relative overflow-hidden bg-[#080E1C]">
      <SectionBackdrop variant="about" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
        >
          {/* Spacious Editorial Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62]">
                01 — About
              </p>

              {avatarUrl && !imageError && (
                <div className="w-24 h-24 overflow-hidden border border-[#273651] bg-[#101B35]">
                  <img
                    src={avatarUrl}
                    alt={profile?.full_name || 'Sharath Kumar Samala'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={() => setImageError(true)}
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-8 space-y-6">
              {paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-[#C8D0DF] leading-[1.85] text-lg sm:text-[19px]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
