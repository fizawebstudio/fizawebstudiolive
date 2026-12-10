import About from './About';
import Contact from './Contact';
import Pricing from './Pricing';
import Projects from './Projects';
import Services from './Services';
import SectionHeading from './SectionHeading';
import { Process, ServicesSlider } from './Services';
import TechMarquee from './TechMarquee';
import { ArrowRight, Check } from 'lucide-react';

export function PageHero({
  eyebrow,
  title,
  description,
  bottomClassName = 'pb-8',
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  bottomClassName?: string;
}) {
  return (
    <section className={`relative overflow-hidden bg-gradient-to-br from-accent-50 via-white to-white pt-32 ${bottomClassName} sm:pt-36`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-500">
            {eyebrow}
          </span>
        </div>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500">
          {description}
        </p>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fiza"
        title={<>Ideas, strategy and <span className="text-accent-500">digital craft.</span></>}
        description="A practical web development partner for businesses that want a clear, fast and professional online presence."
        bottomClassName="pb-20"
      />
      <About />
      <section className="border-y border-ink-100 bg-ink-50/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Why work with Fiza"
            title={<>Built around <span className="text-accent-500">your goals</span></>}
            description="Clear communication, considered layouts and reliable delivery from planning through launch."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ['01', 'Custom thinking', 'Every project starts with your audience, goals and content rather than a one-size-fits-all template.'],
              ['02', 'Built to perform', 'Responsive layouts, practical SEO foundations and speed-conscious implementation help your site do more.'],
              ['03', 'Long-term support', 'Straightforward maintenance, updates and ongoing improvements keep your website useful after launch.'],
            ].map(([number, title, text]) => (
              <article key={number} className="rounded-2xl border border-ink-100 bg-white p-6">
                <span className="font-display text-xs font-bold text-accent-500">/{number}</span>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-900">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-ink-500">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Process />
      <TechMarquee />
      <Services />
    </>
  );
}

export function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Website packages built around <span className="text-accent-500">your goals.</span></>}
        description="Choose a starting point or tell us what you need for a tailored quote."
      />
      <Pricing standalone />
      <SpeedCheckCTA compact />
      <section className="bg-white pt-0 pb-10 lg:pb-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ServicesSlider />
        </div>
      </section>
    </>
  );
}

export function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Selected work for <span className="text-accent-500">real businesses.</span></>}
        description="Explore recent websites built for clear presentation, smooth functionality and measurable growth."
      />
      <Projects standalone />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let’s build something <span className="text-accent-500">great together.</span></>}
        description="Have a project in mind? Tell us about your goals and we’ll help with the right next step."
      />
      <Contact standalone />
    </>
  );
}

export function SpeedCheckCTA({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'pt-6 pb-10' : 'pt-[5.5rem] pb-[6.5rem]'}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#15151a] px-6 py-9 text-white sm:px-10 lg:px-14 lg:py-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgb(249_115_22/41%),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.02),transparent)]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_360px]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/25 bg-accent-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> SEO & Speed Optimization
              </span>
              <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Make your website <span className="text-accent-500">faster and easier to find.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-ink-300 sm:text-base">
                Improve Core Web Vitals, mobile performance and on-page SEO with a practical website audit tailored to your goals.
              </p>
              <a href="/contact/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600">
                Improve my website <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-white/10 bg-ink-900/80 p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">your-store.com</span>
                <div className="flex gap-1.5">
                  <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[10px] font-bold text-white">Mobile 100%</span>
                  <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold text-ink-200">Desktop 100%</span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-[100px_1fr] items-center gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-accent-500 text-2xl font-bold text-accent-500">100</div>
                <div className="space-y-3 text-xs">
                  {['LCP · 1.2 s', 'CLS · 0.01', 'TBT · 40 ms'].map((item) => (
                    <div key={item} className="flex items-center justify-between border-b border-white/5 pb-2 text-ink-300">
                      <span>{item.split(' · ')[0]}</span><span className="font-semibold text-white">{item.split(' · ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500 text-white"><Check size={18} aria-hidden="true" /></span>
                <div><p className="text-[10px] uppercase tracking-wide text-ink-400">Core Web Vitals</p><p className="text-sm font-bold">Passed</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
