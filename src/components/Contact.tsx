import { useEffect, useState } from 'react';
import { Mail, Phone, Clock, Send, CheckCircle2, Loader2, AlertCircle, ChevronDown, CalendarDays, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { services } from '@/data';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'fizawebstudio@gmail.com', href: 'mailto:fizawebstudio@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+92 312 7195206', href: 'tel:+923127195206' },
  { icon: Clock, label: 'Availability', value: 'Available anytime — replies within a few hours' },
];

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', services: '', message: '', website: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const { ref, visible } = useScrollReveal();

  useEffect(() => {
    const handlePackageSelection = (event: Event) => {
      if (!(event instanceof CustomEvent) || typeof event.detail !== 'string') return;
      if (!services.some((service) => service.title === event.detail)) return;
      setForm((current) => ({ ...current, services: event.detail }));
    };

    window.addEventListener('fiza:contact-service-selection', handlePackageSelection);
    return () => window.removeEventListener('fiza:contact-service-selection', handlePackageSelection);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result: { success?: boolean; emailSent?: boolean; error?: string } = await response
        .json()
        .catch(() => ({ error: 'Unable to send message' }));
      if (!response.ok || result.success !== true || result.emailSent !== true) {
        throw new Error(result.error || 'Unable to send message');
      }

      const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      analyticsWindow.dataLayer ??= [];
      analyticsWindow.dataLayer.push({
        event: 'generate_lead',
        form_name: 'contact',
        service: form.services || 'Not specified',
      });
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', services: '', message: '', website: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className={`relative ${standalone ? 'py-10 lg:py-14' : 'py-20 lg:py-28'} ${standalone ? 'bg-white' : 'bg-[#fcf9f1]'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {!standalone && (
          <SectionHeading
            eyebrow="Contact"
            title={<>Let's build something <span className="text-accent-500">great together</span></>}
            description="Have a project in mind? Fill out the form below and I'll get back to you within 24 hours. Tell me about your business, website or project. Share what you need, what you want to improve and what you want your website to achieve."
          />
        )}

        <div className={`grid lg:grid-cols-12 gap-8 lg:gap-12 ${standalone ? '' : 'mt-14'}`}>
          {/* Left: Info */}
          <div ref={ref} className={`lg:col-span-5 space-y-5 ${visible ? 'animate-fade-up' : 'opacity-0'}`}>
            <div>
              <h3 className="font-display font-bold text-xl text-ink-900 mb-2">
                Get in touch
              </h3>
              <p className="text-ink-500 leading-relaxed text-sm">
Whether you need a new WordPress website, Shopify store, landing page or improvements to an existing website, I can help you plan the right solution.

              </p>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-accent-500/20 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-500">
                  <CalendarDays size={20} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-ink-900">Prefer a quick conversation?</h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-500">Book a 15-minute call to discuss your project.</p>
                </div>
              </div>
              <a
                href="https://cal.com/fiza-web-studio-ta8hts/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 sm:px-4"
              >
                Book a Call <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-2.5">
              {contactInfo.map((info, i) => {
                const card = (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-accent-500/10 group-hover:bg-accent-500 flex items-center justify-center transition-colors">
                      <info.icon size={18} className="text-accent-500 group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-[10px] text-ink-500 font-medium uppercase tracking-wide">{info.label}</div>
                      <div className="text-sm font-semibold text-ink-900">{info.value}</div>
                    </div>
                  </>
                );
                const className = "flex items-center gap-3 p-3.5 rounded-xl bg-white border border-ink-100 hover:border-accent-500/30 transition-colors duration-300 group";

                return info.href ? (
                  <a key={i} href={info.href} className={className}>
                    {card}
                  </a>
                ) : (
                  <div key={i} className={className}>
                    {card}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Form */}
          <div className={`lg:col-span-7 ${visible ? 'animate-fade-up animation-delay-200' : 'opacity-0'}`}>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 lg:p-8 border border-ink-100 shadow-sm space-y-5"
              aria-busy={status === 'sending'}
            >
              <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="Your Name"
                  id="contact-name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  autoComplete="name"
                  required
                />
                <Field
                  label="Email Address"
                  id="contact-email"
                  type="email"
                  placeholder="john@company.com"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="Phone Number"
                  id="contact-phone"
                  type="tel"
                  placeholder="+1 (415) 555-0142"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                  autoComplete="tel"
                />
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wide">
                    Services Interested In
                  </label>
                  <div className="relative">
                    <select
                      id="contact-service"
                      value={form.services}
                      onChange={(e) => setForm({ ...form, services: e.target.value })}
                      name="service"
                      className="w-full appearance-none px-4 py-3 pr-10 rounded-xl bg-ink-50 border border-ink-100 text-ink-900 focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 transition-all cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} aria-hidden="true" className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project — what you're building, timeline, goals..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-100 text-ink-900 placeholder:text-ink-500 focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent-500 text-white font-semibold text-sm hover:bg-accent-600 transition-colors duration-300 disabled:cursor-not-allowed"
              >
                {status === 'idle' && (
                  <>Send Message <Send size={16} /></>
                )}
                {status === 'sending' && (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                )}
                {status === 'sent' && (
                  <><CheckCircle2 size={16} /> Message Sent!</>
                )}
                {status === 'error' && (
                  <><AlertCircle size={16} /> Failed — Try Again</>
                )}
              </button>

              {status === 'sent' && (
                <p role="status" aria-live="polite" className="text-center text-sm text-green-600 font-medium animate-fade-in">
                  Thanks! I'll get back to you within 24 hours.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="text-center text-sm text-accent-600 font-medium animate-fade-in">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
  required,
}: {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-ink-700 mb-2 uppercase tracking-wide">
        {label}
      </label>
      <input
        id={id}
        name={id.replace('contact-', '')}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-ink-50 border border-ink-100 text-ink-900 placeholder:text-ink-500 focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20 transition-all"
      />
    </div>
  );
}
