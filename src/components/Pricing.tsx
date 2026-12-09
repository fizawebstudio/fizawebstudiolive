import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';

const packages = [
  {
    name: 'Starter Website',
    price: '$199',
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
    price: '$399',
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
    price: '$699',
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
  'Landing Page Development',
  'Website Redesign',
  'Website Maintenance',
  'Speed Optimization',
  'Bug Fixes',
  'Website Migration',
  'SEO Setup',
];

const contactServiceEvent = 'fiza:contact-service-selection';

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function Pricing() {
  const startPackage = (service: string) => {
    window.dispatchEvent(new CustomEvent(contactServiceEvent, { detail: service }));
    scrollToContact();
  };

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#fcf9f1] py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-500/[0.04] via-transparent to-transparent"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Pricing & Packages"
          title={<>Thoughtful packages for your <span className="text-accent-500">next website</span></>}
          description="Choose a starting point for your project. Each package can be tailored to your goals, content and requirements."
        />

        <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {packages.map((item) => (
            <article
              key={item.name}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                item.popular
                  ? 'border-accent-500/50 shadow-accent-500/10 lg:-translate-y-2 lg:shadow-lg'
                  : 'border-ink-100 hover:border-accent-500/30'
              }`}
            >
              {item.popular && (
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-300 via-accent-500 to-accent-300" />
              )}
              <div className="mb-5 flex min-h-7 items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                  {item.popular ? 'Most Popular' : 'Website Package'}
                </span>
                {item.popular && (
                  <span className="rounded-full bg-accent-500/10 px-2.5 py-1 text-[10px] font-semibold text-accent-500">
                    Best fit for growing teams
                  </span>
                )}
              </div>

              <h3 className="font-display text-xl font-bold tracking-tight text-ink-900">
                {item.name}
              </h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-ink-500">
                {item.description}
              </p>

              <div className="mt-6 border-b border-ink-100 pb-6">
                <p className="font-display text-4xl font-bold tracking-tight text-ink-900">
                  {item.price}
                  <span className="ml-2 align-middle font-body text-xs font-medium text-ink-500">
                    USD
                  </span>
                </p>
                <p className="mt-1 text-xs text-ink-500">Starting project price</p>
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
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  startPackage(item.service);
                }}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
                  item.popular
                    ? 'bg-accent-500 text-white shadow-sm hover:bg-accent-600'
                    : 'border border-ink-200 bg-white text-ink-800 hover:border-accent-500 hover:text-accent-500'
                }`}
              >
                Get Started
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="group relative mt-7 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl border border-accent-500/15 bg-gradient-to-br from-white via-white to-accent-500/[0.07] p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:px-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-accent-500/[0.07] blur-2xl" />
          <div className="relative flex items-start gap-4 text-center sm:text-left">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-500">
              <Sparkles size={19} aria-hidden="true" />
            </span>
            <div>
            <h3 className="font-display text-base font-semibold text-ink-900">
              Questions or a custom project?
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-500">
              Have a project in mind or need help choosing the right website solution? Send me the details and I’ll help you figure out the next step.
            </p>
            </div>
          </div>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              scrollToContact();
            }}
            className="relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            Start a Project
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 border-t border-ink-200/70 pt-8">
          <h3 className="text-center font-display text-sm font-semibold text-ink-800">
            Additional Services
          </h3>
          <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
            {additionalServices.map((service) => (
              <li
                key={service}
                className="rounded-full border border-ink-200/80 bg-white/80 px-3.5 py-2 text-xs font-medium text-ink-700"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
