import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroBackground } from './components/HeroBackground';
import { HeroSchematic } from './components/HeroSchematic';
import { PwaShowcaseSection } from './components/PwaShowcaseSection';
import { EcosystemWheel, type EcosystemItem } from './components/EcosystemWheel';
import { EcosystemWaveGrid } from './components/EcosystemWaveGrid';
import { HubRadarSection, type CuratedArticle } from './components/HubRadarSection';
import { PraxisSection } from './components/PraxisSection';
import type { TopicOption } from './components/BookingModal';
import { CookieBanner } from './components/CookieBanner';
import hubEventLounge from './assets/images/hub_event_lounge_1796911580528.jpg';

const BookingModal = lazy(() =>
  import('./components/BookingModal').then((m) => ({ default: m.BookingModal }))
);
const LegalOverlay = lazy(() =>
  import('./components/LegalOverlay').then((m) => ({ default: m.LegalOverlay }))
);

const COOKIE_STORAGE_KEY = 'bructa_cookie_consent';

const COMPLETE_SYSTEMS = [
  {
    number: '01',
    numClass: 'text-blue-700',
    ctaClass: 'text-blue-700 hover:text-blue-800',
    glassClass:
      'bg-blue-600/15 backdrop-blur-xl border border-blue-500/30 text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_34px_-14px_rgba(37,99,235,0.16)] hover:bg-blue-600/20 hover:border-blue-500/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_24px_48px_-12px_rgba(37,99,235,0.28)]',
    title: 'Vom Erstkontakt bis zur Abrechnung.',
    body: 'Website, Voice-Agents und CRM arbeiten vollautomatisch zusammen.',
  },
  {
    number: '02',
    numClass: 'text-indigo-700',
    ctaClass: 'text-indigo-700 hover:text-indigo-800',
    glassClass:
      'bg-indigo-600/15 backdrop-blur-xl border border-indigo-500/30 text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_34px_-14px_rgba(79,70,229,0.16)] hover:bg-indigo-600/20 hover:border-indigo-500/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_24px_48px_-12px_rgba(79,70,229,0.28)]',
    title: 'Maßgeschneiderte Web-Apps.',
    body: 'Individuelle Oberflächen für Ihre Kunden und Mitarbeiter.',
  },
  {
    number: '03',
    numClass: 'text-cyan-700',
    ctaClass: 'text-cyan-700 hover:text-cyan-800',
    glassClass:
      'bg-cyan-600/15 backdrop-blur-xl border border-cyan-500/30 text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_34px_-14px_rgba(6,182,212,0.18)] hover:bg-cyan-600/20 hover:border-cyan-500/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_24px_48px_-12px_rgba(6,182,212,0.28)]',
    title: 'Betrieb & Skalierung in DE.',
    body: 'Inklusive Hosting, Monitoring und laufender Weiterentwicklung.',
  },
];

const DARK_METRICS = [
  {
    headline: '100 % DSGVO',
    description:
      'Hosting & Datenverarbeitung ausschließlich in deutschen Rechenzentren (Hetzner DE).',
  },
  {
    headline: 'Open-Source Core',
    description:
      'Volles Eigentum an Ihren n8n-Workflows, Docker-Containern und PocketBase-Datenbanken.',
  },
  {
    headline: '< 15 ms Latenz',
    description:
      'Hochverfügbare Echtzeit-Architektur aus Deutschland für den anspruchsvollen Mittelstand.',
  },
];

const ECOSYSTEM: EcosystemItem[] = [
  {
    domain: 'consulting.bructa.de',
    shortName: 'consulting',
    title: 'IT-Consulting & Advisory',
    description: 'Prozess-Audits, Roadmaps und strategische IT-Beratung.',
    category: 'Advisory',
    filterGroup: 'systeme',
    href: 'https://bructa.de',
  },
  {
    domain: 'flow.bructa.de',
    shortName: 'flow',
    title: 'Automation Engine',
    description: 'n8n-Workflows, KI-Agenten und APIs in Echtzeit.',
    category: 'KI & Automation',
    filterGroup: 'systeme',
    href: 'https://bructa.de',
  },
  {
    domain: 'apps.bructa.de',
    shortName: 'apps',
    title: 'Web & PWA Studio',
    description: 'Schnelle Webseiten, Kundenportale und installierbare PWAs.',
    category: 'Web & PWA',
    filterGroup: 'systeme',
    href: '#pwa-systeme',
    isInternal: true,
  },
  {
    domain: 'demo.bructa.de',
    shortName: 'demo',
    title: 'Interaktive Live-Demo',
    description: 'Unser eigenes Control Center direkt live testen.',
    category: 'Live-Demo',
    filterGroup: 'wissen',
    href: 'https://bructa.de',
  },
  {
    domain: 'docs.bructa.de',
    shortName: 'docs',
    title: 'Wissensdatenbank',
    description: 'Technische Dokumentation, Playbooks und System-Referenzen.',
    category: 'Referenz',
    filterGroup: 'wissen',
    href: 'https://bructa.de',
  },
  {
    domain: 'portal.bructa.de',
    shortName: 'portal',
    title: 'Klientenportal',
    description: 'Geschützter Mandantenzugang für Projekte und Belege.',
    category: 'Mandanten',
    filterGroup: 'systeme',
    href: 'https://bructa.de',
  },
  {
    domain: 'status.bructa.de',
    shortName: 'status',
    title: 'Systemstatus',
    description: 'Alle Systeme operational · Hetzner DE',
    category: 'Operational',
    filterGroup: 'systeme',
    href: 'https://bructa.de',
    isStatus: true,
  },
  {
    domain: 'hub.bructa.de',
    shortName: 'hub',
    title: 'BRUCTA Hub & Insights',
    description: 'Kuratierte Strategien, Updates und Praxisberichte.',
    category: 'Insights',
    filterGroup: 'wissen',
    href: 'https://bructa.de',
  },
  {
    domain: 'radar.bructa.de',
    shortName: 'radar',
    title: 'Tech-Radar & Events',
    description: 'Aktuelle KI-News, Trends und Events im Überblick.',
    category: 'Live-Feed',
    filterGroup: 'wissen',
    href: 'https://bructa.de',
  },
];

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<TopicOption>(
    'Strategisches IT-Consulting & Prozess-Audit'
  );
  const [activeArticle, setActiveArticle] = useState<CuratedArticle | null>(null);
  const [legalView, setLegalView] = useState<'impressum' | 'datenschutz' | null>(() => {
    const path = window.location.pathname;
    if (path === '/impressum') return 'impressum';
    if (path === '/datenschutz') return 'datenschutz';
    return null;
  });
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setCookieBannerVisible(true);
      }
    } catch {
      setCookieBannerVisible(true);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      if (path === '/impressum') setLegalView('impressum');
      else if (path === '/datenschutz') setLegalView('datenschutz');
      else setLegalView(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateLegal = (view: 'impressum' | 'datenschutz' | null) => {
    setLegalView(view);
    try {
      const targetUrl =
        view === 'impressum' ? '/impressum' : view === 'datenschutz' ? '/datenschutz' : '/';
      window.history.pushState({}, '', targetUrl);
    } catch {
      // Ignore history pushState in restricted sandboxes
    }
  };

  const handleOpenBooking = (
    topic: TopicOption = 'Strategisches IT-Consulting & Prozess-Audit'
  ) => {
    setBookingTopic(topic);
    setBookingOpen(true);
  };

  const handleCookieChoice = (choice: 'essential' | 'all') => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures
    }
    setCookieBannerVisible(false);
  };

  const handleFooterNav = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (legalView) {
      e.preventDefault();
      navigateLegal(null);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#1D1D1F] overflow-x-clip">
      <Header
        onOpenBooking={() => handleOpenBooking('Strategisches IT-Consulting & Prozess-Audit')}
        onNavigateHome={() => navigateLegal(null)}
        activeLegalView={legalView}
      />

      {legalView ? (
        <Suspense fallback={<main className="flex-1 bg-white min-h-[60vh]" />}>
          <LegalOverlay view={legalView} onBack={() => navigateLegal(null)} />
        </Suspense>
      ) : (
        <main className="flex-1">
          {/* 1. Hero & Interactive Architecture Diagram */}
          <section className="relative overflow-x-clip pt-16 sm:pt-24 pb-28 bg-white text-center">
            <HeroBackground />

            <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
              <p className="hero-reveal-1 text-[12px] sm:text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-5 inline-block">
                BRUCTA · SYSTEMARCHITEKTUR &amp; AUTOMATISIERUNG
              </p>

              <h1 className="hero-reveal-2 text-[36px] sm:text-[50px] md:text-[56px] lg:text-[64px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] text-balance max-w-4xl mx-auto mb-6">
                Komplette IT-Systeme. Intelligent automatisiert.
              </h1>

              <p className="hero-reveal-3 text-[18px] sm:text-[21px] leading-[1.48] text-[#6E6E73] max-w-[680px] mx-auto font-normal mb-9">
                Wir beraten, bauen maßgeschneiderte Systeme und lösen komplexe Prozessprobleme.
                Schlüsselfertig aus einer Hand.
              </p>

              {/* Dual Actions in BRUCTA Logo Duo-Tone */}
              <div className="hero-reveal-4 flex flex-wrap items-center justify-center gap-5 sm:gap-6 mb-14 sm:mb-16">
                <button
                  type="button"
                  onClick={() => handleOpenBooking('Strategisches IT-Consulting & Prozess-Audit')}
                  className="bructa-duo-btn px-7 py-3 rounded-full text-[15px] sm:text-[16px] font-medium whitespace-nowrap cursor-pointer shadow-[0_4px_14px_rgba(25,56,86,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193856]"
                >
                  Erstgespräch vereinbaren
                </button>
                <a
                  href="#komplette-systeme"
                  className="bructa-duo-text hover:underline text-[15px] sm:text-[16px] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193856]"
                >
                  Systeme entdecken ›
                </a>
              </div>

              {/* Hero Interactive Architecture Stage */}
              <div className="hero-reveal-5">
                <HeroSchematic />
              </div>
            </div>
          </section>

          {/* 2. Komplette Systeme (#komplette-systeme) */}
          <section
            id="komplette-systeme"
            className="relative overflow-hidden py-28 bg-white border-t border-black/[0.06]"
          >
            {/* Subtle architectural grid & radial color light behind frosted glass cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(29,29,31,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,29,31,0.038) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-20 h-[460px]"
              style={{
                background:
                  'radial-gradient(circle at 22% 55%, rgba(37,99,235,0.16) 0%, transparent 42%), radial-gradient(circle at 50% 55%, rgba(79,70,229,0.14) 0%, transparent 42%), radial-gradient(circle at 78% 55%, rgba(6,182,212,0.16) 0%, transparent 42%)',
              }}
            />

            <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
              <div className="max-w-3xl mb-14 text-center sm:text-left">
                <p className="text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-3 inline-block">
                  END-TO-END LÖSUNGEN
                </p>
                <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-4">
                  Keine Insellösungen. Sondern komplette Systeme.
                </h2>
                <p className="text-[17px] leading-[1.55] text-[#6E6E73]">
                  Wir verbinden Web, KI und Infrastruktur zu einem geschlossenen Gesamtsystem.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {COMPLETE_SYSTEMS.map((item) => (
                  <article
                    key={item.number}
                    className={`rounded-[28px] p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 ${item.glassClass}`}
                  >
                    <div>
                      <span
                        className={`block font-mono text-[14px] font-semibold tracking-[0.14em] tabular-nums mb-6 ${item.numClass}`}
                      >
                        {item.number}
                      </span>
                      <h3 className="text-[22px] sm:text-[23px] font-semibold tracking-[-0.02em] leading-[1.2] text-slate-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-[15.5px] leading-[1.55] text-slate-700 mb-8">
                        {item.body}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenBooking('n8n Prozessautomatisierung')}
                      className={`text-[15px] font-semibold hover:underline text-left w-fit cursor-pointer ${item.ctaClass}`}
                    >
                      Gesamtsystem anfragen ›
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Unsere PWA-Systeme (#pwa-systeme) */}
          <PwaShowcaseSection onOpenPwaBooking={() => handleOpenBooking('Webseite / PWA-Entwicklung')} />

          {/* 4. Das BRUCTA Ökosystem (#oekosystem) */}
          <section
            id="oekosystem"
            className="relative overflow-hidden py-28 bg-white border-t border-black/[0.06]"
          >
            <EcosystemWaveGrid />

            <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
              <div className="mb-10 text-center max-w-2xl mx-auto">
                <p className="text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-3 inline-block">
                  ÖKOSYSTEM
                </p>
                <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-4">
                  Neun Plattformen. Ein System.
                </h2>
                <p className="text-[17px] leading-[1.55] text-[#6E6E73]">
                  Alle Werkzeuge, Dienste und Wissensquellen von BRUCTA auf einen Blick.
                </p>
              </div>

              <EcosystemWheel items={ECOSYSTEM} />
            </div>
          </section>

          {/* 5. BRUCTA Hub & Tech-Radar (#hub-radar) */}
          <HubRadarSection onOpenArticle={setActiveArticle} />

          {/* 6. Deutsche Infrastruktur (Dark Contrast Section) */}
          <section
            id="infrastruktur"
            className="relative overflow-hidden bg-[#0A0A0C] text-white py-28"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 58% at 78% 18%, rgba(37, 99, 235, 0.20) 0%, rgba(25, 56, 86, 0.14) 42%, rgba(10, 10, 12, 0) 74%), radial-gradient(ellipse 55% 48% at 15% 88%, rgba(124, 58, 237, 0.12) 0%, rgba(10, 10, 12, 0) 70%)',
              }}
            />

            <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
              <p className="bructa-duo-text-light text-[13px] font-semibold uppercase tracking-wide mb-4 inline-block">
                SOUVERÄNITÄT &amp; SICHERHEIT
              </p>

              <h2 className="text-[32px] sm:text-[44px] lg:text-[48px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#F5F5F7] text-balance mb-5">
                Souveräne Infrastruktur. Hosting in Deutschland.
              </h2>

              <p className="text-[18px] sm:text-[19px] leading-[1.5] text-[#86868B] max-w-2xl mb-16">
                100 % DSGVO-konform auf eigenen Docker- &amp; Hetzner-Stacks ohne US-Cloud-Zwang.
              </p>

              <div
                id="grundsaetze"
                className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10"
              >
                {DARK_METRICS.map((metric, idx) => (
                  <div
                    key={metric.headline}
                    className={`py-8 md:py-10 ${
                      idx === 0
                        ? 'md:pr-10'
                        : idx === 1
                          ? 'md:px-10'
                          : 'md:pl-10'
                    }`}
                  >
                    <h3 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] text-[#F5F5F7] mb-3 tabular-nums">
                      {metric.headline}
                    </h3>
                    <p className="text-[16px] leading-[1.55] text-[#86868B]">
                      {metric.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Praxis & Austausch (Warm Human Banner) */}
          <PraxisSection />

          {/* 8. Editorial Closing CTA with Warm Ambient Backdrop */}
          <section className="relative overflow-hidden bg-[#F7F4EE] border-t border-black/[0.06] py-28 text-center">
            <img
              src={hubEventLounge}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-10 blur-md scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(250,247,240,0.72) 0%, rgba(247,244,238,0.88) 65%, rgba(245,245,247,0.96) 100%)',
              }}
            />

            <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
              <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] text-balance mb-4">
                Bereit für Ihr eigenes Gesamtsystem?
              </h2>
              <p className="text-[18px] sm:text-[19px] leading-[1.5] text-[#5C5C60] max-w-xl mx-auto mb-9">
                Lassen Sie uns Ihr Projekt in einem kurzen Erstgespräch besprechen.
              </p>
              <button
                type="button"
                onClick={() => handleOpenBooking('Strategisches IT-Consulting & Prozess-Audit')}
                className="bructa-duo-btn px-8 py-3.5 rounded-full text-[16px] font-medium whitespace-nowrap cursor-pointer shadow-[0_4px_14px_rgba(25,56,86,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193856]"
              >
                Termin vereinbaren
              </button>
            </div>
          </section>
        </main>
      )}

      {/* 9. Minimalist Apple-Style Footer */}
      <footer
        className={`bg-[#F5F5F7] border-t border-black/[0.08] text-[12px] text-[#6E6E73] ${
          cookieBannerVisible ? 'pb-24 md:pb-16' : ''
        }`}
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-black/[0.08]">
            {/* Col 1 */}
            <div>
              <div className="mb-3">
                <img
                  src="/assets/aistudio/image_d54901ac_4a82dcf8.png"
                  alt="BRUCTA"
                  width={138}
                  height={59}
                  loading="lazy"
                  decoding="async"
                  className="h-[59px] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="leading-[1.6]">
                IT-Consulting, Systemarchitektur &amp; Automatisierung
                <br />
                Deutschland
              </p>
            </div>

            {/* Col 2 */}
            <div>
              <h3 className="font-semibold text-[#1D1D1F] mb-3">Angebot &amp; Systeme</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#komplette-systeme"
                    onClick={(e) => handleFooterNav(e, 'komplette-systeme')}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Komplette IT-Systeme
                  </a>
                </li>
                <li>
                  <a
                    href="#pwa-systeme"
                    onClick={(e) => handleFooterNav(e, 'pwa-systeme')}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    BRUCTA Control Center
                  </a>
                </li>
                <li>
                  <a
                    href="#oekosystem"
                    onClick={(e) => handleFooterNav(e, 'oekosystem')}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Das BRUCTA Ökosystem
                  </a>
                </li>
                <li>
                  <a
                    href="#hub-radar"
                    onClick={(e) => handleFooterNav(e, 'hub-radar')}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    BRUCTA Hub &amp; Tech-Radar
                  </a>
                </li>
                <li>
                  <a
                    href="#infrastruktur"
                    onClick={(e) => handleFooterNav(e, 'infrastruktur')}
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    Deutsche Infrastruktur
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h3 className="font-semibold text-[#1D1D1F] mb-3">Ökosystem</h3>
              <ul className="space-y-2 font-mono text-[11px]">
                {ECOSYSTEM.map((item) => (
                  <li key={item.domain}>
                    <a
                      href={item.href}
                      {...('isInternal' in item && item.isInternal
                        ? {}
                        : { target: '_blank', rel: 'noopener noreferrer' })}
                      className="hover:text-[#1D1D1F] hover:underline"
                    >
                      {item.domain}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 */}
            <div>
              <h3 className="font-semibold text-[#1D1D1F] mb-3">Rechtliches</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateLegal('impressum')}
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer text-left"
                  >
                    Impressum
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateLegal('datenschutz')}
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer text-left"
                  >
                    Datenschutzerklärung
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCookieBannerVisible(true)}
                    className="hover:text-[#1D1D1F] hover:underline cursor-pointer text-left"
                  >
                    Cookie-Einstellungen
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#6E6E73]">
            <span>Copyright © {new Date().getFullYear()} BRUCTA. Alle Rechte vorbehalten.</span>
            <span>Deutschland · DSGVO-konform</span>
          </div>
        </div>
      </footer>

      {/* Editorial Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hub-article-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="w-full max-w-[620px] bg-white rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.18)] p-7 sm:p-10 my-auto">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wide bructa-duo-text">
                {activeArticle.badge} · {activeArticle.date}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Beitrag schließen"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            <h3
              id="hub-article-title"
              className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#1D1D1F] mb-4"
            >
              {activeArticle.title}
            </h3>

            <p className="text-[16px] leading-[1.6] text-[#1D1D1F] mb-4">{activeArticle.summary}</p>
            <p className="text-[16px] leading-[1.65] text-[#6E6E73] mb-8">{activeArticle.detail}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-black/[0.06]">
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  handleOpenBooking('Strategisches IT-Consulting & Prozess-Audit');
                }}
                className="bructa-duo-btn px-6 py-2.5 rounded-full text-[14px] font-medium cursor-pointer"
              >
                Architektur-Gespräch buchen
              </button>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 rounded-full text-[14px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lazy-Loaded Booking Modal */}
      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={bookingOpen}
            initialTopic={bookingTopic}
            onClose={() => setBookingOpen(false)}
            onOpenPrivacy={() => navigateLegal('datenschutz')}
          />
        </Suspense>
      )}

      {/* Minimal Cookie Notice */}
      <CookieBanner
        visible={cookieBannerVisible}
        onAcceptEssential={() => handleCookieChoice('essential')}
        onAcceptAll={() => handleCookieChoice('all')}
        onOpenPrivacy={() => navigateLegal('datenschutz')}
      />
    </div>
  );
}
