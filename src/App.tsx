import { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import TechMarquee from '@/components/TechMarquee';
import Services, { Process } from '@/components/Services';
import Pricing from '@/components/Pricing';
import Projects from '@/components/Projects';
import About from '@/components/About';
/* import Testimonials from '@/components/Testimonials'; */
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SocialRail from '@/components/SocialRail';
import ChatWidget from '@/components/ChatWidget';
import { BlogDetailPage, BlogListingPage, BlogSection } from '@/components/Blog';
import { NotFoundPage, ServiceDetailPage, ServicesPage } from '@/components/ServicePages';
import { blogPosts, getServiceSeoMetadata, getServiceSlug, services } from '@/data';
import { AboutPage, ContactPage, PricingPage, ProjectsPage, SpeedCheckCTA } from '@/components/InnerPages';

function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? window.scrollY / total : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      frame = 0;
    };
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent">
      <div
        ref={progressRef}
        className="h-full bg-gradient-to-r from-accent-500 via-accent-300 to-accent-500 will-change-transform"
        style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
      />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const path = (initialPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname)).replace(/\/+$/, '') || '/';
  const isHome = path === '/';
  const serviceDetail = path.startsWith('/services/') ? path.slice('/services/'.length) : null;
  const blogDetail = path.startsWith('/blog/') ? path.slice('/blog/'.length) : null;

  useEffect(() => {
    const trackCtaClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!href.includes('contact') && !href.startsWith('https://wa.me/') && !href.startsWith('tel:') && !href.includes('cal.com')) return;
      const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      analyticsWindow.dataLayer ??= [];
      analyticsWindow.dataLayer.push({
        event: 'cta_click',
        cta_text: (anchor.textContent || '').trim().replace(/\s+/g, ' '),
        cta_href: href,
      });
    };
    document.addEventListener('click', trackCtaClick);
    return () => document.removeEventListener('click', trackCtaClick);
  }, []);

  useEffect(() => {
    let title = 'Fiza Web Studio | Freelance Web Developer';
    let description = 'Modern, responsive websites for businesses, professionals and online brands.';

    if (path === '/services') {
      title = 'Website Development Services | Fiza Web Studio';
      description = 'Explore website development, WordPress, Shopify, redesign and eCommerce services.';
    } else if (path === '/about') {
      title = 'About Fiza Web Studio | Freelance Web Developer';
      description = 'Learn about Fiza Asif, web development expertise and the process behind each project.';
    } else if (path === '/pricing') {
      title = 'Website Pricing & Packages | Fiza Web Studio';
      description = 'Explore starting website packages and discuss a tailored project quote.';
    } else if (path === '/projects') {
      title = 'Website Portfolio | Fiza Web Studio';
      description = 'View recent WordPress, Shopify and business website projects.';
    } else if (path === '/contact') {
      title = 'Contact Fiza Web Studio';
      description = 'Start a website, redesign, Shopify or eCommerce project with Fiza Web Studio.';
    } else if (serviceDetail) {
      const service = services.find((item) => getServiceSlug(item.title) === serviceDetail);
      if (service) {
        const seo = getServiceSeoMetadata(service.title, service.description);
        title = seo.title;
        description = seo.description;
      }
    } else if (path === '/blog') {
      title = 'Website Tips & Articles | Fiza Web Studio';
      description = 'Practical advice on website planning, performance, eCommerce and SEO.';
    } else if (blogDetail) {
      const post = blogPosts.find((item) => item.slug === blogDetail);
      if (post) {
        title = `${post.title} | Fiza Web Studio`;
        description = post.excerpt;
      }
    }

    document.title = title;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    descriptionTag?.setAttribute('content', description);
    const canonicalTag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    canonicalTag?.setAttribute('href', `https://fizawebstudio.vercel.app${path === '/' ? '/' : `${path}/`}`);
  }, [path, serviceDetail, blogDetail]);

  let pageContent;
  if (isHome) {
    pageContent = (
      <>
        <Hero />
        <Marquee />
        <Services />
        <SpeedCheckCTA />
        <Pricing />
        <Projects />
        <About />
        <TechMarquee />
        <Process />
        {/* <Testimonials /> */}
        <FAQ />
        <BlogSection />
        <Contact />
      </>
    );
  } else if (path === '/services') {
    pageContent = <ServicesPage />;
  } else if (serviceDetail) {
    pageContent = <ServiceDetailPage slug={serviceDetail} />;
  } else if (path === '/blog') {
    pageContent = <BlogListingPage />;
  } else if (blogDetail) {
    pageContent = <BlogDetailPage slug={blogDetail} />;
  } else if (path === '/about') {
    pageContent = <AboutPage />;
  } else if (path === '/pricing') {
    pageContent = <PricingPage />;
  } else if (path === '/projects') {
    pageContent = <ProjectsPage />;
  } else if (path === '/contact') {
    pageContent = <ContactPage />;
  } else {
    pageContent = <NotFoundPage />;
  }

  return (
    <div className="min-h-screen bg-white text-ink-900">
      <ScrollProgress />
      {isHome && <SocialRail />}
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {pageContent}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
