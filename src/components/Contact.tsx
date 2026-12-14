import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Copy,
  Check,
  Linkedin,
  Github,
  Instagram,
  AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  initialSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject || '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-glass-animate', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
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
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 750);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 sm:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="contact-glass-animate max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF304F] mb-2 font-mono">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight text-balance">
            Let&apos;s Build Something <span className="keyword-glow-gradient">Extraordinary</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#D5E4FA] mt-4 leading-relaxed">
            Whether you need a MERN stack web application, business website, or digital marketing
            growth strategy, I&apos;d love to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Direct Contact Channels */}
          <div className="contact-glass-animate lg:col-span-5 space-y-6">
            <div className="glass-navy-panel rounded-2xl p-7 space-y-6">
              <h3 className="text-base font-bold text-white font-display">
                Direct Contact Information
              </h3>

              {/* Email */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl glass-navy-subpanel flex items-center justify-center shrink-0 text-[#FF304F]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B8CBE8] font-mono">Email Address</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-semibold text-white hover:text-[#4DA6FF] transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg glass-navy-subpanel text-[#B8CBE8] hover:text-white hover:border-[#FF304F] transition-colors cursor-pointer"
                  aria-label="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#FF304F]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#0066FF]/20">
                <div className="w-10 h-10 rounded-xl glass-navy-subpanel flex items-center justify-center shrink-0 text-[#4DA6FF]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#B8CBE8] font-mono">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-semibold text-white hover:text-[#4DA6FF] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#0066FF]/20">
                <div className="w-10 h-10 rounded-xl glass-navy-subpanel flex items-center justify-center shrink-0 text-[#FF304F]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#B8CBE8] font-mono">Location</p>
                  <p className="text-sm font-semibold text-white">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="glass-navy-panel rounded-2xl p-7">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#4DA6FF] font-mono mb-4">
                Connect Online
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <a
                  href={PERSONAL_INFO.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl glass-navy-subpanel hover:border-[#0066FF] transition-all flex flex-col items-center text-center group card-3d-hover"
                >
                  <Linkedin className="w-5 h-5 text-[#B8CBE8] group-hover:text-[#4DA6FF] transition-colors mb-1.5" />
                  <span className="text-xs font-semibold text-white">LinkedIn</span>
                </a>

                <a
                  href={PERSONAL_INFO.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl glass-navy-subpanel hover:border-[#FF304F] transition-all flex flex-col items-center text-center group card-3d-hover"
                >
                  <Github className="w-5 h-5 text-[#B8CBE8] group-hover:text-[#FF304F] transition-colors mb-1.5" />
                  <span className="text-xs font-semibold text-white">GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl glass-navy-subpanel hover:border-[#FF304F] transition-all flex flex-col items-center text-center group card-3d-hover"
                >
                  <Instagram className="w-5 h-5 text-[#B8CBE8] group-hover:text-[#FF304F] transition-colors mb-1.5" />
                  <span className="text-xs font-semibold text-white">Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="contact-glass-animate lg:col-span-7">
            <div className="glass-navy-panel rounded-2xl p-7 sm:p-9">
              <h3 className="text-xl font-bold text-white font-display mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-[#B8CBE8] mb-6">
                Fill out the form below and I will get back to you promptly.
              </p>

              {status === 'success' ? (
                <div className="p-7 rounded-2xl glass-navy-subpanel border-[#FF304F]/45 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FF304F]/20 border border-[#FF304F] text-[#FF304F] mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-display">
                    Thank You! Message Received.
                  </h4>
                  <p className="text-sm text-[#D5E4FA]">
                    Your inquiry has been logged. Sowmiyaa will review your message and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 px-5 py-2 text-xs font-semibold text-white hover:text-[#FF304F] border border-[#0066FF]/40 rounded-xl transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-[#FF304F]/15 border border-[#FF304F]/50 text-xs text-white flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-[#FF304F]" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-[#D5E4FA] mb-1.5">
                        Your Name <span className="text-[#FF304F]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl glass-navy-subpanel text-white text-sm placeholder:text-[#6E86AC] focus:outline-none focus:border-[#0066FF] transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#D5E4FA] mb-1.5">
                        Email Address <span className="text-[#FF304F]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl glass-navy-subpanel text-white text-sm placeholder:text-[#6E86AC] focus:outline-none focus:border-[#0066FF] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-[#D5E4FA] mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. MERN Stack Web App / Digital Marketing Campaign"
                      className="w-full px-4 py-3 rounded-xl glass-navy-subpanel text-white text-sm placeholder:text-[#6E86AC] focus:outline-none focus:border-[#0066FF] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-[#D5E4FA] mb-1.5">
                      Message <span className="text-[#FF304F]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, and goals..."
                      className="w-full px-4 py-3 rounded-xl glass-navy-subpanel text-white text-sm placeholder:text-[#6E86AC] focus:outline-none focus:border-[#0066FF] transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-bold text-white bg-[#FF304F] hover:bg-[#0066FF] disabled:opacity-50 rounded-xl shadow-[0_10px_30px_-8px_rgba(255,48,79,0.55)] transition-all duration-200 cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
