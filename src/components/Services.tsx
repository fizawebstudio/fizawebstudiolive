import {
  Code2, PanelsTopLeft, Paintbrush, LayoutTemplate, ShoppingBag, Store,
  Monitor, FileCode, Wrench, Search, ArrowRightLeft, BookOpen, PencilLine,
  FileDown, Sparkles , RefreshCw,
  ArrowLeft, ArrowRight, Check, type LucideIcon,
} from 'lucide-react';
import { useRef } from 'react';
import { getServiceSlug, services, processSteps } from '@/data';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const iconMap: Record<string, LucideIcon> = {
  Code2, PanelsTopLeft, Paintbrush, LayoutTemplate, ShoppingBag, Store,
  Monitor, FileCode, Wrench, Search, ArrowRightLeft, BookOpen, PencilLine,
  FileDown, Sparkles, RefreshCw,
};

export default function Services() {
  return (
    <section id="services" className="relative pt-20 pb-0 lg:pt-28 lg:pb-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Services"
          title={<>Web Solutions to Grow Your <span className="text-accent-500">Online Presence</span></>}
          description="Modern, responsive and SEO-friendly websites for businesses, founders and online brands that need a clear digital presence."
        />
        <ServicesSlider />
      </div>
    </section>
  );
}

export function ServicesSlider({ className = '' }: { className?: string }) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollServices = (direction: 'left' | 'right') => {
    const slider = sliderRef.current;
    if (!slider) return;
    const card = slider.querySelector<HTMLElement>('[data-service-card]');
    const distance = card ? card.offsetWidth + 24 : 360;
    slider.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className={className}>
        {/* Horizontal service slider */}
        <div
          ref={sliderRef}
          className="-mx-3 mt-10 flex w-[calc(100%+1.5rem)] snap-x snap-mandatory gap-6 overflow-x-auto px-3 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return <ServiceCard key={service.id} service={service} Icon={Icon} index={i} />;
          })}
        </div>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollServices('left')}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition-colors hover:border-accent-500 hover:bg-accent-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            aria-label="Previous services"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollServices('right')}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 transition-colors hover:border-accent-500 hover:bg-accent-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            aria-label="Next services"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <a
            href="/services/"
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            View all services
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
  );
}

export function Process() {
  return (
    <section id="process" className="relative pt-20 pb-20 lg:pt-28 lg:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Process"
          title={<>A simple <span className="text-accent-500">4-step process</span></>}
          description="From the first conversation to launch, every step is planned around your goals, functionality and website needs."
        />

        <div className="relative mt-14">
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-accent-500/10 via-accent-500/30 to-accent-500/10" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <ProcessCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
  index,
}: {
  service: typeof services[0];
  Icon: LucideIcon;
  index: number;
}) {
  const { ref, visible } = useScrollReveal<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href={`/services/${getServiceSlug(service.title)}/`}
      data-service-card
      className={`group relative block w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition-all duration-400 hover:border-accent-500/30 hover:shadow-xl sm:w-[45%] lg:w-[30%] ${
        visible ? 'animate-fade-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Service image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} website development service`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
          width={800}
          height={540}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />

        {/* Icon badge */}
        <div className="absolute bottom-3 left-4 w-12 h-12 rounded-xl bg-white shadow-md border-ink-100 flex items-center justify-center group-hover:bg-accent-500 transition-colors duration-300">
          <Icon size={22} className="text-accent-500 group-hover:text-white transition-colors" aria-hidden="true" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 pt-3">
        <h3 className="font-display font-bold text-lg text-ink-900 mb-1.5 group-hover:text-accent-500 transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-ink-500 leading-relaxed mb-4">
          {service.description}
        </p>

        <ul className="space-y-1.5 mb-4">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-ink-600">
              <Check size={13} className="text-accent-500 shrink-0" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between border-t border-ink-100 pt-3">
          <span className="text-xs font-semibold text-ink-700">Explore service</span>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-white"
          >
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

function ProcessCard({ step, index }: { step: typeof processSteps[0]; index: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`relative text-center ${visible ? 'animate-fade-up' : 'opacity-0'}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Number circle */}
      <div className="relative w-16 h-16 mx-auto mb-4">
        <div className="absolute inset-0 rounded-full bg-white border-2 border-ink-100 group-hover:border-accent-500 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-bold text-xl text-accent-500">{step.number}</span>
        </div>
      </div>

      <h3 className="font-display font-semibold text-base text-ink-900 mb-1.5">
        {step.title}
      </h3>
      <p className="text-sm text-ink-500 leading-relaxed max-w-[200px] mx-auto">
        {step.description}
      </p>
    </div>
  );
}
