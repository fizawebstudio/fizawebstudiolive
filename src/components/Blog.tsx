import { ArrowLeft, ArrowRight, CalendarDays, Clock3, ChevronRight } from 'lucide-react';
import { blogPosts, getServiceSlug } from '@/data';
import SectionHeading from './SectionHeading';
import { NotFoundPage } from './ServicePages';

function BlogCard({ post }: { post: (typeof blogPosts)[number] }) {
  return (
    <a href={`/blog/${post.slug}/`} aria-label={`Read ${post.title}`} className="block">
      <article className="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-accent-500/30 hover:shadow-xl">
        <div className="overflow-hidden">
          <img src={post.image} alt={post.title} width={800} height={500} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" decoding="async" />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500">
            <span className="rounded-full bg-accent-500/10 px-2.5 py-1 font-semibold text-accent-600">{post.category}</span>
            <span className="inline-flex items-center gap-1"><CalendarDays size={13} aria-hidden="true" />{post.published}</span>
            <span className="inline-flex items-center gap-1"><Clock3 size={13} aria-hidden="true" />{post.readTime}</span>
          </div>
          <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink-900 transition-colors group-hover:text-accent-500">
            {post.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-500 group-hover:gap-2.5">
            Read article <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </article>
    </a>
  );
}

export function BlogSection() {
  return (
    <section id="blog" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="From the blog"
            center={false}
            title={<>Ideas to help your website <span className="text-accent-500">grow</span></>}
            description="Practical tips for planning, building and improving your business website."
          />
          <a
            href="/blog/"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            View all blogs
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}

export function BlogListingPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-accent-50 via-white to-white pt-36 pb-0">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-500">The blog</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Ideas for a better <span className="text-accent-500">website</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Helpful notes on website planning, performance, eCommerce and making your online presence work harder.
            </p>
          </div>
        </div>
      </section>
      <section className="pt-16 pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </section>
    </div>
  );
}

export function BlogDetailPage({ slug }: { slug: string }) {
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) return <NotFoundPage />;

  const relatedPosts = blogPosts.filter((item) => item.slug !== slug);

  return (
    <div>
      <article>
        <header className="bg-gradient-to-br from-accent-50 via-white to-white pb-12 pt-36 sm:pb-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-ink-500">
              <a href="/" className="hover:text-accent-500">Home</a>
              <ChevronRight size={13} aria-hidden="true" />
              <a href="/blog/" className="hover:text-accent-500">Blog</a>
              <ChevronRight size={13} aria-hidden="true" />
              <span className="truncate text-accent-600">{post.category}</span>
            </nav>
            <span className="rounded-full bg-accent-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-600">{post.category}</span>
            <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-500">{post.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-500">
              <span>By Fiza Web Studio</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} aria-hidden="true" />{post.published}</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden="true" />{post.readTime}</span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <img src={post.image} alt={post.title} width={1200} height={600} className="-mt-2 aspect-[16/8] w-full rounded-2xl border border-ink-100 object-cover shadow-lg sm:rounded-3xl" loading="eager" decoding="async" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14 lg:py-16">
          <div className="min-w-0">
            <p className="text-base leading-8 text-ink-700">{post.introduction}</p>
            <div className="mt-9 space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-sm leading-7 text-ink-600 sm:text-base">{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-accent-500/15 bg-accent-50/60 p-6">
              <h2 className="font-display text-lg font-bold text-ink-900">Need a hand with your website?</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">Tell me what you are planning, and we can talk through a practical way forward.</p>
              <a href="/contact/" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-600">
                Discuss your project <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-ink-100 bg-ink-50/70 p-5 lg:sticky lg:top-28">
            <h2 className="font-display font-bold text-ink-900">Explore services</h2>
            <ul className="mt-3 space-y-2">
              {['WordPress Development', 'Shopify Development', 'Website Redesign', 'Website SEO & Speed Optimization'].map((service) => (
                <li key={service}>
                  <a href={`/services/${getServiceSlug(service)}/`} className="flex items-center justify-between gap-2 py-1 text-sm text-ink-600 hover:text-accent-500">
                    {service}<ChevronRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <section className="bg-ink-50/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Keep reading" title={<>Related <span className="text-accent-500">articles</span></>} />
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {relatedPosts.map((related) => <BlogCard key={related.slug} post={related} />)}
          </div>
          <a href="/blog/" className="mx-auto mt-8 flex w-fit items-center gap-2 text-sm font-semibold text-ink-700 hover:text-accent-500">
            <ArrowLeft size={15} aria-hidden="true" /> All articles
          </a>
        </div>
      </section>
    </div>
  );
}
