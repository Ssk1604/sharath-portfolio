import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { api } from '../../services/api';

const fieldClass =
  'w-full px-4 py-2.5 text-sm bg-[#080E1C] border border-[#273651] focus:border-[#D4AF62] rounded-md text-[#F5F2EA] placeholder-[#AAB5C8]/45 focus:outline-none transition-colors duration-200';

export default function ContactForm({ onSuccess, source = 'contact' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentMessage, setSentMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.sendContactMessage({
        name,
        email,
        linkedin_url: linkedinUrl.trim() || null,
        message: message.trim() || null,
        source,
      });
      setSentMessage(res?.message || 'Thank you! Your message has been sent.');
      setName('');
      setEmail('');
      setLinkedinUrl('');
      setMessage('');
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || 'Unable to send message. Please check your inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  if (sentMessage) {
    return (
      <div className="p-6 bg-[#080E1C] border border-[#D4AF62]/50 rounded-lg space-y-3">
        <div className="flex items-center gap-2.5 text-[#D4AF62] font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Message Received</span>
        </div>
        <p className="text-sm sm:text-base text-[#F5F2EA]">{sentMessage}</p>
        <button
          type="button"
          onClick={() => setSentMessage('')}
          className="text-xs font-mono text-[#E8CD91] hover:text-[#D4AF62] underline underline-offset-4 cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="px-4 py-2.5 text-xs font-mono bg-red-950/50 border border-red-800/70 text-red-200 rounded-md"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#D4AF62] mb-2"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#D4AF62] mb-2"
        >
          Gmail / Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@gmail.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-linkedin"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#D4AF62] mb-2"
        >
          LinkedIn Profile URL <span className="text-[#AAB5C8]/60 normal-case">(optional)</span>
        </label>
        <input
          id="contact-linkedin"
          type="url"
          value={linkedinUrl}
          onChange={(e) => setLinkedinUrl(e.target.value)}
          placeholder="https://linkedin.com/in/your-profile"
          className={fieldClass}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-[#D4AF62] mb-2"
        >
          Message <span className="text-[#AAB5C8]/60 normal-case">(optional)</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details about a role, project, or collaboration..."
          className={`${fieldClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D4AF62] hover:text-[#E8CD91] transition-colors duration-200 cursor-pointer disabled:opacity-60"
      >
        <Send className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
