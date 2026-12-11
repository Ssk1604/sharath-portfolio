import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, X } from 'lucide-react';
import ContactForm from './ContactForm';

export default function FloatingConnect() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      {/* Floating Bottom-Right Connect Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Connect contact form"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider bg-[#101B35] hover:bg-[#D4AF62] text-[#F5F2EA] hover:text-[#080E1C] border border-[#D4AF62]/70 hover:border-[#D4AF62] rounded-full shadow-xl transition-colors duration-200 cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 text-[#D4AF62] group-hover:text-[#080E1C]" aria-hidden="true" />
        <span>Connect</span>
      </button>

      {/* Sleek Popup Modal with ContactForm */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080E1C]/85"
            role="dialog"
            aria-modal="true"
            aria-labelledby="floating-connect-title"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#101B35] border border-[#273651] rounded-xl p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Connect modal"
                className="absolute top-5 right-5 p-1.5 text-[#AAB5C8] hover:text-[#D4AF62] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 pr-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF62] mb-1.5">
                  Connect
                </p>
                <h2
                  id="floating-connect-title"
                  className="font-display text-2xl font-bold text-[#F5F2EA] tracking-tight"
                >
                  Send a Message
                </h2>
                <p className="text-sm text-[#AAB5C8] mt-1">
                  Enter your name, email, and message to reach out directly.
                </p>
              </div>

              <ContactForm source="connect_popup" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
