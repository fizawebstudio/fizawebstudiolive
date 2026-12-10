import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { projects, type ProjectCategory } from '@/data';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categories: Array<'All' | ProjectCategory> = [
  'All',
  'Web Development',
  'WordPress',
  'Website Redesign',
  'Custom Website',
  'E-Commerce',
  'Shopify',
  'Wix',
  'Landing Page',
];

export default function Projects({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  if (standalone) {
    return (
      <section id="projects" className="py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  filter === cat
                    ? 'border-ink-900 bg-ink-900 text-white'
                    : 'border-ink-200 bg-white text-ink-600 hover:border-accent-500 hover:text-accent-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="space-y-6">
            {filtered.map((project, i) => (
              <ProjectCard key={`${filter}-${project.id}`} project={project} index={i} standalone />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Sticky heading + filters */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 border border-accent-500/20 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                <span className="text-xs font-semibold tracking-[0.15em] uppercase text-accent-500">
                  Featured Projects
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-ink-900 leading-[1.2] mb-4">
                Explore my <span className="text-accent-500">latest projects</span>
              </h2>
              <p className="text-base text-ink-500 leading-relaxed mb-6">
                Explore a collection of websites I’ve designed and developed, built with a focus on
                modern design, smooth functionality, and a seamless user experience.
              </p>

              {/* Filter tabs */}
              <div className="rounded-2xl border border-ink-100 bg-ink-50/70 p-3">
                <p className="mb-2.5 px-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                  Browse by category
                </p>
                <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    aria-pressed={filter === cat}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 sm:text-sm ${
                      filter === cat
                        ? 'border-ink-900 bg-ink-900 text-white shadow-sm'
                        : 'border-white bg-white text-ink-600 hover:border-accent-500/40 hover:text-accent-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Project cards */}
          <div className="lg:col-span-8 space-y-6">
            {filtered.length === 0 && (
              <p className="text-sm text-ink-500">No projects in this category yet.</p>
            )}
            {filtered.map((project, i) => (
              <ProjectCard key={`${filter}-${project.id}`} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, standalone = false }: { project: typeof projects[0]; index: number; standalone?: boolean }) {
  const { ref, visible } = useScrollReveal();
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl overflow-hidden bg-white border border-ink-100 hover:shadow-xl transition-all duration-400 ${
        visible ? 'animate-fade-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className={`grid gap-0 ${standalone ? 'sm:grid-cols-[40%_60%]' : `sm:grid-cols-5 ${isEven ? '' : 'sm:[direction:rtl]'}`}`}>
        {/* Image */}
        <div className={`relative aspect-[16/10] overflow-hidden [direction:ltr] ${standalone ? 'sm:aspect-auto sm:min-h-full' : 'sm:col-span-3 sm:aspect-auto'}`}>
          <img
            src={project.image}
            alt={`Screenshot of ${project.title} website`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            width={1080}
            height={810}
          />
          {/* Multiple category badges (max 3) */}
          <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
            {project.categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold text-ink-700"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className={`p-5 lg:p-6 flex flex-col justify-center [direction:ltr] ${standalone ? '' : 'sm:col-span-2'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Calendar size={12} className="text-ink-500" aria-hidden="true" />
            <span className="text-xs text-ink-500 font-medium">{project.year}</span>
          </div>
          <h3 className="font-display font-bold text-lg text-ink-900 mb-2 group-hover:text-accent-500 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-ink-500 leading-relaxed mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-ink-100 text-[10px] font-medium text-ink-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={standalone ? '/contact/' : '#contact'}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent-500 hover:gap-2 transition-all"
          >
            Ask about a similar project <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}