import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { getServiceSlug } from '@/data';

const packages = [
  {
    name: 'Starter Website',
    description: 'A polished online home for a new business or personal brand.',
    service: 'Web Development',
    features: [
      'Custom-designed website',
      'Responsive mobile-friendly layout',
      'Core pages and contact form',
      'Essential on-page SEO setup',
      'Pre-launch functionality checks',
    ],
  },
  {
    name: 'Business Website',
    description: 'A complete, professional website built to support your business.',
    service: 'Custom Website Development',
    popular: true,
    features: [
      'Tailored multi-page website',
      'Brand-aligned layouts and styling',
      'Responsive design across devices',
      'Contact forms and key integrations',
      'On-page SEO foundations',
    ],
  },
  {
    name: 'eCommerce Website',
    description: 'A customer-friendly online store with the essentials to get selling.',
    service: 'eCommerce Development',
    features: [
      'Store setup with Shopify or WooCommerce',
      'Product and category page structure',
      'Shopping cart and checkout setup',
      'Responsive storefront design',
      'Essential store SEO setup',
    ],
  },
];

const additionalServices = [
  { label: 'Landing Page Development', title: 'Landing Page Development' },
  { label: 'Website Redesign', title: 'Website Redesign' },
  { label: 'SEO', title: 'Website SEO & Speed Optimization' },
  { label: 'Website Maintenance', title: 'Website Maintenance & Bug Fixes' },
  { label: 'Speed Optimization', title: 'Website SEO & Speed Optimization' },
  { label: 'Bug Fixes', title: 'Website Maintenance & Bug Fixes' },
  { label: 'Website Migration', title: 'Website Migration' },
];

const contactServiceEvent = 'fiza:contact-service-selection';

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Pricing({ standalone = false }: { standalone?: boolean }) {
  const startPackage = (service: string) => {
    window.dispatchEvent(new CustomEvent(contactServiceEvent, { detail: service }));
    scrollToContact();
  };

  return (
    <section id="pricing" className={`relative overflow-hidden ${standalone ? 'bg-white py-12 lg:py-16' : 'bg-[#fcf9f1] py-20 lg:py-28'}`}>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {!standalone && (
          <SectionHeading
            eyebrow="Pricing & Packages"
            title={<>Thoughtful packages for your <span className="text-accent-500">next website</span></>}
            description="Choose a starting point for your project. Each package can be tailored to your goals, content and requirements."
          />
        )}

        <div className={`${standalone ? '' : 'mt-12'} grid items-stretch gap-5 md:grid-cols-3 lg:gap-6`}>
          {packages.map((item) => (
            <article
              key={item.name}
              className={`group relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                item.popular
                  ? 'border-accent-500/50 shadow-accent-500/10 lg:-translate-y-2 lg:shadow-lg'
                  : 'border-ink-100 hover:border-accent-500/30'
              }`}
            >
              {item.popular && (
                <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-accent-400 to-accent-600 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-md">
                  Most Popular
                </span>
              )}
              <div className="mb-5 min-h-7">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {item.popular ? 'Business Package' : 'Website Package'}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight text-ink-900">
                {item.name}
              </h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-ink-500">
                {item.description}
              </p>

              <div className="mt-6 min-h-[112px] border-b border-ink-100 pb-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Starting from</p>
                <p className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-accent-500">
                  Let’s Discuss Your Requirements
                </p>
              </div>

              <ul className="my-6 flex-1 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={standalone ? '/contact/' : '#contact'}
                onClick={(event) => {
                  if (standalone) return;
                  event.preventDefault();
                  startPackage(item.service);
                }}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                  item.popular
                    ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-md shadow-accent-500/20 hover:brightness-105'
                    : 'border border-ink-200 bg-white text-ink-800 hover:border-accent-500 hover:text-accent-500'
                }`}
              >
                Get Started
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-7 flex w-fit max-w-full items-center justify-center gap-3 rounded-2xl border border-ink-100 bg-white px-5 py-4 text-left shadow-sm sm:px-6">
          <Sparkles size={18} className="shrink-0 text-accent-500" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-ink-500">
            Not sure which plan fits?{' '}
            <a
              href="https://cal.com/fiza-web-studio-ta8hts/15min"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink-700 underline decoration-accent-300 underline-offset-4 hover:text-accent-500"
            >
              Book a free consultation
            </a>{' '}
            and we’ll recommend the right solution for your goals.
          </p>
        </div>

        <div className={`group relative mt-10 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl border p-7 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:px-8 sm:py-8 ${
          standalone
            ? 'border-accent-500 bg-accent-500 text-white'
            : 'border-accent-500/15 bg-white text-ink-900'
        }`}>
          <div className="relative flex items-start gap-4 text-center sm:text-left">
            <span className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              standalone ? 'bg-white/15 text-white' : 'bg-accent-500/10 text-accent-500'
            }`}>
              <Sparkles size={19} aria-hidden="true" />
            </span>
            <div>
            <h3 className={`font-display font-bold ${standalone ? 'text-xl sm:text-2xl text-white' : 'text-base text-ink-900'}`}>
              Custom Project
            </h3>
            <p className={`mt-1 max-w-2xl text-sm leading-relaxed ${standalone ? 'text-white/85' : 'text-ink-500'}`}>
              Have a project in mind or need help choosing the right website solution? Send me the details and I’ll help you figure out the next step.
            </p>
            </div>
          </div>
          <div className="relative flex w-full flex-col gap-2 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center">
            <a
              href={standalone ? '/contact/' : '#contact'}
              onClick={(event) => {
                if (standalone) return;
                event.preventDefault();
                startPackage('Custom Website Development');
              }}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                standalone
                  ? 'bg-white text-accent-600 hover:bg-ink-900 hover:text-white'
                  : 'bg-ink-900 text-white hover:bg-accent-500'
              }`}
            >
              Start a Custom Project <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/923127195206"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 ${
                standalone
                  ? 'border-white/30 bg-white/10 text-white hover:bg-white hover:text-accent-600'
                  : 'border-accent-500/30 bg-white text-accent-600 hover:border-accent-500 hover:bg-accent-50'
              }`}
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 pt-2">
          <h3 className="text-center font-display text-sm font-semibold text-ink-800">
            Additional Services
          </h3>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {additionalServices.map((service) => (
              <li
                key={service.label}
              >
                <a
                  href={`/services/${getServiceSlug(service.title)}/`}
                  className="inline-flex rounded-full border border-ink-200/80 bg-white px-3.5 py-2 text-xs font-medium text-ink-700 transition-colors hover:border-accent-500 hover:text-accent-500"
                >
                  {service.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
