import {
  siBootstrap,
  siElementor,
  siFigma,
  siGithub,
  siJavascript,
  siLaravel,
  siMysql,
  siPhp,
  siReact,
  siShopify,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  siWoocommerce,
  siWordpress,
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

const technologies: Array<{ name: string; icon: SimpleIcon }> = [
  { name: 'Shopify', icon: siShopify },
  { name: 'WooCommerce', icon: siWoocommerce },
  { name: 'WordPress', icon: siWordpress },
  { name: 'Elementor', icon: siElementor },
  { name: 'Vue.js', icon: siVuedotjs },
  { name: 'Laravel', icon: siLaravel },
  { name: 'PHP', icon: siPhp },
  { name: 'React', icon: siReact },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'Bootstrap', icon: siBootstrap },
  { name: 'Figma', icon: siFigma },
  { name: 'Supabase', icon: siSupabase },
  { name: 'MySQL', icon: siMysql },
  { name: 'GitHub', icon: siGithub },
];

function TechnologyList({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : 'Technology stack'}
      className="flex shrink-0 items-center gap-10 px-5 sm:gap-14 sm:px-7 lg:gap-16"
    >
      {technologies.map(({ name, icon }) => (
        <li key={name} className="flex shrink-0 items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-8 w-8 shrink-0 fill-current text-accent-500 sm:h-9 sm:w-9"
          >
            <path d={icon.path} />
          </svg>
          <span className="whitespace-nowrap font-display text-base font-semibold text-ink-600 sm:text-lg">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technology stack"
      className="relative overflow-hidden border-y border-ink-100 bg-[#fcf9f1] py-6 sm:py-7"
    >
      <div className="group flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
        <TechnologyList />
        <TechnologyList decorative />
      </div>
    </section>
  );
}
