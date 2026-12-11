import { ArrowRight, Check, ChevronRight, LucideIcon } from 'lucide-react';
import { getServiceSlug, services } from '@/data';
import SectionHeading from './SectionHeading';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const whatsAppLink = 'https://wa.me/923127195206';

export function ServicesPage({
  // service,
  index,
}: {
  // service: typeof services[0];
  index: number;
}) {
  const { ref, visible } = useScrollReveal<HTMLAnchorElement>();
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-50 via-white to-white pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-500">Services</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Websites made for the way <span className="text-accent-500">you work</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Explore website design and development services for businesses, online stores and growing brands.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {services.map((service) => (
            <article key={service.id} className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-accent-500/30 hover:shadow-xl">
              <a
                ref={ref}
                href={`/services/${getServiceSlug(service.title)}/`}
                data-service-card
               
              >
              <img
                src={service.image}
                alt={`${service.title} service`}
                width={800}
                height={540}
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
                decoding="async"
              />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-bold text-ink-900">{service.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{service.description}</p>
                <ul className="my-5 space-y-2">
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-ink-600">
                      <Check size={14} className="mt-0.5 shrink-0 text-accent-500" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href={`/services/${getServiceSlug(service.title)}/`} className="inline-flex items-center gap-1.5 border-t border-ink-100 pt-4 text-sm font-semibold text-accent-500 hover:gap-2.5">
                  View service details <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = services.find((item) => getServiceSlug(item.title) === slug);

  if (!service) return <NotFoundPage />;

  const relatedServices = services
    .filter((item) => item.id !== service.id)
    .slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-50 via-white to-white pt-36 pb-0">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="mb-5 flex items-center gap-2 text-xs font-medium text-ink-500">
              <a href="/" className="hover:text-accent-500">Home</a>
              <ChevronRight size={13} aria-hidden="true" />
              <a href="/services/" className="hover:text-accent-500">Services</a>
              <ChevronRight size={13} aria-hidden="true" />
              <span className="text-accent-600">{service.title}</span>
            </div>
            <span className="inline-flex rounded-full border border-accent-500/20 bg-accent-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-600">
              Website Development
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              {service.title} that helps your business <span className="text-accent-500">move forward</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">{service.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/contact/" className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600">
                Discuss your project <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700 hover:border-accent-500 hover:text-accent-500">
                WhatsApp me
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-accent-500/10 blur-2xl" aria-hidden="true" />
            <img src={service.image} alt={`${service.title} project example`} className="relative aspect-[4/3] w-full rounded-3xl border border-white object-cover shadow-xl" width={1000} height={750} loading="eager" />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-10">
          <div>
            <SectionHeading
              eyebrow="What you get"
              center={false}
              title={<>A thoughtful solution, built around <span className="text-accent-500">your goals</span></>}
              description={`A clear, practical ${service.title.toLowerCase()} process focused on a useful visitor experience and the needs of your business.`}
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-500">
                    <Check size={15} aria-hidden="true" />
                  </span>
                  <span className="pt-1 text-sm font-medium text-ink-700">{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <h2 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">
                Frequently asked questions
              </h2>
              <div className="mt-5 space-y-3">
                {[
                  [`What is included in ${service.title}?`, service.features.join(', ') + '.'],
                  [`Can ${service.title} be tailored to my business?`, 'Yes. The scope, content, features and implementation are planned around your goals, audience and requirements.'],
                  [`How do I request ${service.title}?`, 'Share your project goals, timeline and required features through the contact form or WhatsApp.'],
                ].map(([question, answer]) => (
                  <details key={question} className="group rounded-xl border border-ink-100 bg-white px-5 py-4">
                    <summary className="cursor-pointer list-none font-display text-sm font-semibold text-ink-900">
                      {question}
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-ink-500">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-ink-100 bg-ink-50/70 p-6 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-500">Ready when you are</p>
            <h2 className="mt-3 font-display text-xl font-bold text-ink-900">Let’s discuss your requirements</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">Tell me what you need, and we can work out the right next step for your website.</p>
            <a href="/contact/" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white hover:bg-accent-500">
              Request a quote <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="tel:+923127195206" className="mt-3 block text-center text-sm font-medium text-ink-600 hover:text-accent-500">Or call +92 312 7195206</a>
          </aside>
        </div>
      </section>

      <section className="bg-ink-50/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Explore more" title={<>Related <span className="text-accent-500">services</span></>} />
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {relatedServices.map((related) => (
              <a key={related.id} href={`/services/${getServiceSlug(related.title)}/`} className="group rounded-xl border border-ink-100 bg-white p-5 hover:border-accent-500/30 hover:shadow-md">
                <h3 className="font-display font-semibold text-ink-900 group-hover:text-accent-500">{related.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">{related.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-500">Learn more <ArrowRight size={13} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-6 pt-24 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-500">Page not found</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink-900">We couldn’t find that page</h1>
        <p className="mt-3 text-ink-500">The link may have changed, or the page may no longer be available.</p>
        <a href="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-500">Back to home <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
