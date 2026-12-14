import React, { useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';
import { resumeData } from '../data/resumeData';
import { ScrollReveal, MagneticButton } from './EditorialMotion';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        submitting: false,
        submitted: false,
        error: 'Please fill in all required fields (Name, Email, and Message).'
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitting: false,
        submitted: false,
        error: 'Please provide a valid email address.'
      });
      return;
    }

    setFormStatus({ submitting: true, submitted: false, error: null });

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    try {
      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || `Portfolio Contact from ${formData.name}`,
            message: formData.message,
            to_email: resumeData.personal.email
          })
        });

        if (!res.ok) {
          throw new Error(`Submission failed with HTTP ${res.status}`);
        }

        const result = await res.json().catch(() => ({ success: true }));
        if (!result.success) {
          throw new Error(result.message || 'Failed to submit form through email API');
        }
      } else {
        const mailSubject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
        const mailBody = encodeURIComponent(
          `Hi Nandha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.open(`mailto:${resumeData.personal.email}?subject=${mailSubject}&body=${mailBody}`, '_blank');
      }

      setFormStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFormStatus({
        submitting: false,
        submitted: false,
        error: err.message || 'Failed to send message. Please try emailing directly to krnandha143@gmail.com.'
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#111111] text-[#F5F3EE] pt-24 sm:pt-36 pb-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Index */}
        <ScrollReveal>
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#777777] mb-10">
            <span>07 / Get In Touch</span>
            <span>Contact</span>
          </div>
        </ScrollReveal>

        {/* Huge Closing Headline */}
        <ScrollReveal>
          <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.86] text-[14vw] sm:text-[10vw] lg:text-[8.5vw] pb-16 border-b border-[#262626]">
            <span className="block">LET&apos;S</span>
            <span className="block">CREATE</span>
            <span className="block">SOMETHING</span>
            <span className="block text-[#315BFF]">GREAT.</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 items-start">
          {/* Left Column: Direct Details & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal>
              <p className="text-base sm:text-lg text-[#F5F3EE]/80 leading-relaxed">
                Reach out for data science collaborations, AI/ML roles, web development, or project inquiries.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="divide-y divide-[#262626] border-t border-b border-[#262626]">
                {/* Email */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777] block mb-1">
                      Email
                    </span>
                    <a
                      href={`mailto:${resumeData.personal.email}`}
                      className="font-display text-lg sm:text-xl font-semibold text-[#F5F3EE] hover:text-[#315BFF] transition-colors truncate block"
                    >
                      {resumeData.personal.email}
                    </a>
                  </div>
                  <button
                    onClick={() => handleCopy(resumeData.personal.email, 'email')}
                    aria-label="Copy email"
                    className="p-2.5 rounded-full border border-[#262626] text-[#777777] hover:text-[#F5F3EE] hover:border-[#315BFF] transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4 text-[#315BFF]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777] block mb-1">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={`tel:${resumeData.personal.phone.replace(/[^0-9+]/g, '')}`}
                      className="font-display text-lg sm:text-xl font-semibold text-[#F5F3EE] hover:text-[#315BFF] transition-colors block"
                    >
                      {resumeData.personal.phone}
                    </a>
                  </div>
                  <button
                    onClick={() => handleCopy(resumeData.personal.phone, 'phone')}
                    aria-label="Copy phone"
                    className="p-2.5 rounded-full border border-[#262626] text-[#777777] hover:text-[#F5F3EE] hover:border-[#315BFF] transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-[#315BFF]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Locations */}
                <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777] block mb-1">
                      Current Location
                    </span>
                    <span className="text-sm font-medium text-[#F5F3EE]">
                      {resumeData.personal.currentLocation}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#777777] block mb-1">
                      Native Location
                    </span>
                    <span className="text-sm font-medium text-[#F5F3EE]">
                      {resumeData.personal.nativeLocation}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal delay={140}>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={resumeData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3EE] hover:text-[#315BFF] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={resumeData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F3EE] hover:text-[#315BFF] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Minimal Editorial Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={100}>
              <form onSubmit={handleSubmit} className="space-y-6">
                {formStatus.submitted && (
                  <div className="p-4 border border-[#315BFF] bg-[#315BFF]/10 text-[#F5F3EE] flex items-start gap-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#315BFF] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Message Delivered Successfully!</h4>
                      <p className="mt-0.5 text-xs text-[#F5F3EE]/80">
                        Thank you for reaching out. I will reply via email soon.
                      </p>
                    </div>
                  </div>
                )}

                {formStatus.error && (
                  <div className="p-4 border border-rose-500/60 bg-rose-500/10 text-rose-200 flex items-start gap-3 text-xs sm:text-sm">
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Unable to Send</h4>
                      <p className="mt-0.5 text-xs">{formStatus.error}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777] block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Alex Johnson"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full py-3 bg-transparent border-b border-[#262626] focus:border-[#315BFF] focus:outline-none text-sm text-[#F5F3EE] placeholder:text-[#777777]/60 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777] block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full py-3 bg-transparent border-b border-[#262626] focus:border-[#315BFF] focus:outline-none text-sm text-[#F5F3EE] placeholder:text-[#777777]/60 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777] block">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Data Science / AI Collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-[#262626] focus:border-[#315BFF] focus:outline-none text-sm text-[#F5F3EE] placeholder:text-[#777777]/60 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777777] block">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-[#262626] focus:border-[#315BFF] focus:outline-none text-sm text-[#F5F3EE] placeholder:text-[#777777]/60 resize-none transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#315BFF] text-[#F5F3EE] hover:bg-[#F5F3EE] hover:text-[#111111] font-mono text-xs uppercase tracking-[0.16em] font-semibold transition-colors disabled:opacity-50"
                  >
                    {formStatus.submitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
