import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Linkedin,
  Github,
  Instagram,
  AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ContactScreenProps {
  initialSubject?: string;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  return (
    <div className="flex flex-col h-full gap-4 overflow-y-auto glass-scroll pr-1">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-white font-display">
          Let&apos;s <span className="text-[#43E6A8]">Connect</span> &amp; Collaborate
        </h2>
        <p className="text-xs text-[#DCEBFF]/85 mt-0.5">
          Open for full-stack opportunities, freelance websites, and UI/UX engagements
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        {/* Direct Contact Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="cobalt-inner-panel rounded-[20px] p-5 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] text-[#DCEBFF]/75">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-semibold text-white hover:text-[#43E6A8] transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white/10 border border-white/20 text-white hover:border-[#43E6A8] cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-4 h-4 text-[#43E6A8]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-white/15">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-[#DCEBFF]/75">Phone &amp; WhatsApp</p>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-semibold text-white hover:text-[#43E6A8] transition-colors"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-white/15">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#43E6A8] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-[#DCEBFF]/75">Location</p>
                <p className="text-sm font-semibold text-white">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>

          {/* Circular Glass Social Buttons */}
          <div className="cobalt-inner-panel rounded-[20px] p-5 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-white">Social Channels</span>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full cobalt-circle-btn flex items-center justify-center text-white"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Message Form Panel */}
        <div className="lg:col-span-7 cobalt-inner-panel rounded-[20px] p-5 sm:p-6">
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#43E6A8]/25 border border-[#43E6A8] flex items-center justify-center text-[#43E6A8]">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white font-display">
                Message Sent Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-[#E6F1FF] max-w-md">
                Thank you for reaching out. Sowmiyaa will review your note and respond shortly via email.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-5 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {status === 'error' && (
                <div className="p-3 rounded-xl bg-red-500/20 border border-red-300/40 text-xs text-white flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-200 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#E6F1FF] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#43E6A8]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#E6F1FF] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#43E6A8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#E6F1FF] mb-1">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Website project, UI/UX inquiry, or Full-Stack role"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#43E6A8]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#E6F1FF] mb-1">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your goals, timeline, or details..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#43E6A8] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mint-cta-btn inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white cursor-pointer disabled:opacity-60"
              >
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
