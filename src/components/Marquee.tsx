import { services } from '@/data';
import { Sparkles } from 'lucide-react';

function ServiceList({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : 'Web development services'}
      className="flex shrink-0 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:gap-14"
    >
      {services.map(({ id, title }) => (
        <li key={id} className="flex shrink-0 items-center gap-8 sm:gap-12 lg:gap-14">
          <span className="whitespace-nowrap font-display text-lg font-semibold text-ink-600 transition-colors hover:text-accent-500 sm:text-xl">
            {title}
          </span>
          <Sparkles aria-hidden="true" size={18} className="shrink-0 fill-accent-500 text-accent-500" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <section
      aria-label="Web development services"
      className="relative overflow-hidden border-y border-ink-100 bg-ink-50 py-6 sm:py-7"
    >
      <div className="group flex w-max animate-marquee-slow hover:[animation-play-state:paused] motion-reduce:animate-none">
        <ServiceList />
        <ServiceList decorative />
      </div>
    </section>
  );
}
