import ContactForm from './ContactForm';
import SectionBackdrop from './SectionBackdrop';

export default function Contact({ settings }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#080E1C]">
      <SectionBackdrop variant="contact" />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-10 py-28 sm:py-36 space-y-10">
        {/* Stacked Heading Above Form */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4AF62] mb-4">
            08 — Contact
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F2EA] tracking-[-0.025em] leading-[1.08] mb-4">
            {settings?.contact_heading || "Let's Build Something Reliable"}
          </h2>
          <p className="text-base sm:text-lg text-[#AAB5C8] leading-relaxed max-w-2xl">
            {settings?.contact_subheading ||
              'Open to Python backend engineering, AI/ML application development, and intelligent automation opportunities.'}
          </p>
        </div>

        {/* Contact Card/Form Below Heading */}
        <div className="p-6 sm:p-8 bg-[#101B35]/60 border border-[#273651] rounded-xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
