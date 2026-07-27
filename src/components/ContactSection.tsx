'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', organization: '',
    reason: 'Internship opportunity', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const reasonOptions = [
    'Internship opportunity', 'Project collaboration',
    'Hackathon team', 'Freelance work', 'General conversation',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }
    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) { setStatus('success'); }
      else { triggerMailtoFallback(); setStatus('success'); }
    } catch {
      triggerMailtoFallback();
      setStatus('success');
    }
  };

  const triggerMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.reason} from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization || 'N/A'}\nReason: ${formData.reason}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-sm text-[#111111] placeholder:text-[#D9D9D2] focus:outline-none focus:border-[#FFD400] transition-colors";

  return (
    <section id="contact" className="relative py-24 bg-[#FAFAF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D9D9D2] text-xs font-mono text-[#5F5F5F] uppercase tracking-widest">
            Final Transmission
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-[#111111]">
            Let's build something meaningful.
          </h2>
          <p className="text-base sm:text-lg text-[#5F5F5F] font-light leading-relaxed">
            I'm open to internship opportunities, hackathons, collaborative projects, and conversations about software development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-[#D9D9D2] space-y-6 shadow-sm">
              <h3 className="text-xl font-heading font-bold text-[#111111] border-b border-[#D9D9D2] pb-4">
                Direct Contact Methods
              </h3>
              <div className="space-y-4 text-sm">
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 text-[#5F5F5F] hover:text-[#111111] transition-colors group">
                  <div className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] group-hover:border-[#FFD400] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#5F5F5F] block">Email Address</span>
                    <span className="font-semibold text-[#111111]">{personalInfo.email}</span>
                  </div>
                </a>
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-[#5F5F5F] hover:text-[#111111] transition-colors group">
                  <div className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] group-hover:border-[#FFD400] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#5F5F5F] block">Phone</span>
                    <span className="font-semibold text-[#111111]">{personalInfo.phone}</span>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-[#5F5F5F]">
                  <div className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#5F5F5F] block">Location</span>
                    <span className="font-semibold text-[#111111]">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D9D9D2] space-y-3">
                <span className="text-xs font-mono text-[#5F5F5F] block">Professional Profiles:</span>
                <div className="flex gap-3">
                  <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all flex items-center gap-2 text-xs font-mono">
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#F3F3EE] border border-[#D9D9D2] text-[#5F5F5F] hover:text-[#111111] hover:border-[#111111] hover:scale-110 transition-all flex items-center gap-2 text-xs font-mono">
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFD400]/10 border border-[#FFD400]/40 text-center">
              <p className="font-mono text-xs text-[#111111] font-semibold">
                &quot;From curiosity to creation—and this is only the beginning.&quot;
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white border border-[#D9D9D2] space-y-6 shadow-sm"
            >
              <h3 className="text-xl font-heading font-bold text-[#111111] border-b border-[#D9D9D2] pb-4">
                Send a Direct Message
              </h3>

              {status === 'success' ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                  <h4 className="font-heading font-bold text-lg text-[#111111]">Transmission received.</h4>
                  <p className="text-xs font-mono text-[#5F5F5F]">I'll get back to you as soon as possible. Thank you for reaching out!</p>
                  <button
                    onClick={() => { setStatus('idle'); setFormData({ name: '', email: '', organization: '', reason: 'Internship opportunity', message: '' }); }}
                    className="px-4 py-2 rounded-xl bg-[#F3F3EE] text-xs font-mono text-[#111111] border border-[#D9D9D2] hover:border-[#111111] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-mono text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" /> {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono text-[#5F5F5F] block">Your Name *</label>
                      <input id="contact-name" type="text" required value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan" className={inputClass} />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-mono text-[#5F5F5F] block">Email Address *</label>
                      <input id="contact-email" type="email" required value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com" className={inputClass} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-org" className="text-xs font-mono text-[#5F5F5F] block">Organization (Optional)</label>
                      <input id="contact-org" type="text" value={formData.organization}
                        onChange={e => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Company / Institution" className={inputClass} />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-reason" className="text-xs font-mono text-[#5F5F5F] block">Reason for Contacting</label>
                      <select id="contact-reason" value={formData.reason}
                        onChange={e => setFormData({ ...formData, reason: e.target.value })}
                        className={inputClass}>
                        {reasonOptions.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono text-[#5F5F5F] block">Your Message *</label>
                    <textarea id="contact-message" rows={5} required value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about your project, role, or conversation topic..."
                      className={`${inputClass} resize-none`} />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 rounded-xl bg-[#FFD400] text-[#111111] font-semibold text-sm hover:bg-[#EFC400] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm"
                  >
                    {status === 'submitting' ? (
                      <span className="font-mono text-xs animate-pulse">Transmitting...</span>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
