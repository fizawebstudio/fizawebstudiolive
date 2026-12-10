import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowRightLeft,
  ChevronDown,
  Code2,
  FileCode,
  Gauge,
  LayoutTemplate,
  Menu,
  MessageCircle,
  Monitor,
  PanelsTopLeft,
  Search,
  RefreshCw,
  ShoppingBag,
  Store,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { featuredServices, getServiceSlug, navLinks, services } from '@/data';

const serviceIcons = [
  Code2, PanelsTopLeft, RefreshCw, LayoutTemplate, Code2, ShoppingBag,
  Store, Monitor, FileCode, Wrench, Search, ArrowRightLeft,
];
const whatsappUrl = 'https://wa.me/923127195206';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeMegaService, setActiveMegaService] = useState(services[0]);
  const [activePath, setActivePath] = useState(
    typeof window === 'undefined' ? '/' : window.location.pathname
  );

  useEffect(() => {
    const syncPath = () => setActivePath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const isCurrent = (href: string) => {
    if (href === '/') return activePath === '/';
    if (href === '/blog/') return activePath.startsWith('/blog');
    if (href === '/about/') return activePath === '/about';
    if (href === '/pricing/') return activePath === '/pricing';
    if (href === '/projects/') return activePath === '/projects';
    if (href === '/contact/') return activePath === '/contact';
    if (href === '/#projects') return activePath === '/' && typeof window !== 'undefined' && window.location.hash === '#projects';
    if (href === '/#about') return activePath === '/' && typeof window !== 'undefined' && window.location.hash === '#about';
    return false;
  };

  const isServicesActive = activePath.startsWith('/services');

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-ink-100 bg-white shadow-sm shadow-ink-900/[0.03] backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-5 lg:px-10">
        <a href="/" onClick={closeMenus} className="flex shrink-0 items-center group">
          <img
            src="/logo.png.webp"
            alt="Fiza Web Studio"
            className="h-auto w-32 object-contain transition-transform group-hover:scale-[1.02] sm:w-36"
            width={700}
            height={256}
          />
        </a>

        <div
          className="relative hidden h-full flex-1 items-center justify-center lg:flex"
          onMouseLeave={() => setServicesOpen(false)}
        >
          <ul className="flex h-full items-center gap-1">
            {navLinks.slice(0, 1).map((link) => (
              <li key={link.label} className="relative flex h-full items-center">
                <a href={link.href} className={`group relative px-4 py-3 text-sm font-medium transition-colors ${
                  isCurrent(link.href) ? 'text-accent-500' : 'text-ink-600 hover:text-accent-500'
                }`}>
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-accent-500 transition-all ${
                    isCurrent(link.href) ? 'w-6' : 'w-0 group-hover:w-6'
                  }`} />
                </a>
              </li>
            ))}
            <li className="relative flex h-full items-center">
              <div
                className="group relative flex items-center"
                onMouseEnter={() => setServicesOpen(true)}
              >
                <a
                  href="/services/"
                  onClick={closeMenus}
                  className={`rounded-l-lg pl-4 pr-0 py-3 text-sm font-semibold transition-colors ${
                    isServicesActive || servicesOpen ? 'text-accent-500' : 'text-ink-600 hover:text-accent-500'
                  }`}
                >
                  Services
                </a>
                <button
                  type="button"
                  aria-label={servicesOpen ? 'Close services menu' : 'Open services menu'}
                  aria-expanded={servicesOpen}
                  aria-controls="services-mega-menu"
                  onClick={() => setServicesOpen((open) => !open)}
                  className={`rounded-r-lg px-1 pl-2 py-3 transition-colors ${
                    isServicesActive || servicesOpen ? 'text-accent-500' : 'text-ink-600 hover:text-accent-500'
                  }`}
                >
                  <ChevronDown size={15} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                <span className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-accent-500 transition-all ${
                  isServicesActive || servicesOpen ? 'w-10' : 'w-0 group-hover:w-10'
                }`} />
              </div>
            </li>
            {navLinks.slice(1).map((link) => (
              <li key={link.label} className="relative flex h-full items-center">
                <a href={link.href} className={`group relative px-4 py-3 text-sm font-medium transition-colors ${
                  isCurrent(link.href) ? 'text-accent-500' : 'text-ink-600 hover:text-accent-500'
                }`}>
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-accent-500 transition-all ${
                    isCurrent(link.href) ? 'w-6' : 'w-0 group-hover:w-6'
                  }`} />
                </a>
              </li>
            ))}
          </ul>

          {servicesOpen && (
            <div
              id="services-mega-menu"
              className="absolute left-1/2 top-full z-50 w-[min(94vw,1180px)] -translate-x-1/2"
            >
              <div className="mt-1 grid min-h-[390px] grid-cols-[280px_1fr_270px] overflow-hidden rounded-2xl border-ink-100 bg-white shadow-2xl shadow-ink-900/15">
                <div className="border-r border-ink-100 bg-ink-50/40 p-3">
                  {featuredServices.map((service, index) => {
                    const Icon = serviceIcons[index] ?? Store;
                    const active = activeMegaService.id === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onMouseEnter={() => setActiveMegaService(service)}
                        onFocus={() => setActiveMegaService(service)}
                        onClick={() => {
                          window.location.href = `/services/${getServiceSlug(service.title)}/`;
                        }}
                        className={`group mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                          active ? 'bg-accent-50 text-accent-600' : 'text-ink-600 hover:bg-accent-50/70'
                        }`}
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          active ? 'bg-accent-500 text-white' : 'bg-white text-accent-500 shadow-sm'
                        }`}>
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-medium text-ink-700">{service.title}</span>
                        </span>
                        {active && <ArrowRight size={15} className="ml-auto shrink-0 text-accent-500" aria-hidden="true" />}
                      </button>
                    );
                  })}
                  <a
                    href="/services/"
                    onClick={closeMenus}
                    className="mt-2 mb-2 flex items-center justify-between border-t border-ink-100 px-3 pt-4 text-xs font-bold uppercase tracking-[0.12em] text-accent-600"
                  >
                    View all services <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>

                {/* <div className="relative overflow-hidden bg-gradient-to-br from-[#15151a] via-[#17171d] to-accent-950/90 p-8 text-white"> */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#fff7ed] via-[#fff7ed] p-8 text-black">
                  <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent-500/25 blur-3xl" aria-hidden="true" />
                  <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-accent-500/10 to-transparent" aria-hidden="true" />
                  <p className="relative text-[11px] font-bold uppercase tracking-[0.18em] text-accent-500">Featured service</p>
                  <h3 className="relative mt-3 max-w-md font-display text-3xl font-bold leading-tight">
                    {activeMegaService.title}
                  </h3>
                  <p className="relative mt-4 max-w-lg text-sm leading-7 text-ink-800">
                    {activeMegaService.description}
                  </p>
                  <ul className="relative mt-5 space-y-2.5">
                    {activeMegaService.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm font-medium text-ink-800">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-500/20 text-accent-500">
                          <Sparkles size={11} aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="relative mt-7 flex items-center gap-3">
                    <a
                      href={`/services/${getServiceSlug(activeMegaService.title)}/`}
                      onClick={closeMenus}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                    >
                      View service <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    {/* <a href="/contact/" onClick={closeMenus} className="text-sm font-medium text-ink-200 hover:text-white">
                      Talk to me
                    </a> */}
                    <a href="/contact/" onClick={closeMenus}  class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-ink-200 text-ink-700 font-semibold text-sm hover:border-accent-500 hover:text-accent-500 hover:-translate-y-0.5 transition-all duration-300">Talk to me<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-5">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-accent-100 bg-accent-50 text-accent-600">
                      <Gauge size={23} aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-display text-lg font-bold leading-snug text-ink-900">
                      Not sure where to start?
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-500">
                      Tell me your goal and I’ll recommend the right website solution.
                    </p>
                    <a
                      href="/contact/"
                      onClick={closeMenus}
                      className="mt-5 inline-flex items-center justify-between gap-3 rounded-xl bg-accent-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
                    >
                      Start a project <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mt-6 border-t border-ink-100 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">Prefer to talk</p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-600">
                      <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-100 text-ink-600 transition-colors hover:border-green-500/30 hover:bg-green-50 hover:text-green-600">
            <MessageCircle size={18} aria-hidden="true" />
          </a>
          <a href="/contact/" className="group hidden items-center gap-1.5 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600 xl:inline-flex">
            Let’s Talk <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-700 hover:bg-ink-50 lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <div id="mobile-navigation" className={`overflow-hidden border-t border-ink-100 bg-white transition-all duration-300 lg:hidden ${mobileOpen ? 'max-h-[85vh] overflow-y-auto opacity-100' : 'max-h-0 opacity-0'}`} aria-hidden={!mobileOpen}>
        <div className="space-y-1 px-5 pb-5 pt-3">
          {navLinks.slice(0, 1).map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50">
              {link.label}
            </a>
          ))}
          <div className="flex items-center justify-between rounded-lg hover:bg-ink-50">
            <a href="/services/" onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="flex-1 px-3 py-2.5 text-sm font-semibold text-ink-800">
              Services
            </a>
            <button type="button" onClick={() => setServicesOpen((open) => !open)} aria-label={servicesOpen ? 'Close services menu' : 'Open services menu'} aria-expanded={servicesOpen} className="px-3 py-2.5 text-ink-700">
              <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>
          {servicesOpen && (
            <div className="ml-3 space-y-1 border-l border-accent-200 pl-3">
              {featuredServices.map((service) => (
                <a key={service.id} href={`/services/${getServiceSlug(service.title)}/`} onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="block rounded-lg px-3 py-2 text-sm text-ink-600 hover:bg-accent-50 hover:text-accent-600">
                  {service.title}
                </a>
              ))}
              <a href="/services/" onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="block rounded-lg px-3 py-2 text-sm font-semibold text-accent-600 hover:bg-accent-50">View all services <ArrowRight size={13} className="inline" aria-hidden="true" /></a>
            </div>
          )}
          {navLinks.slice(1).map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50">
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" tabIndex={mobileOpen ? undefined : -1} className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-50 px-3 py-3 text-sm font-semibold text-green-700">
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
          </div>
          <a href="/contact/" onClick={closeMenus} tabIndex={mobileOpen ? undefined : -1} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3 text-sm font-semibold text-white hover:bg-accent-600">
            Let’s Talk <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
