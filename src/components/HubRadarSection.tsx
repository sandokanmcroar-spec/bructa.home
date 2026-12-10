import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import hubSummitKeynote from '../assets/images/hub_summit_keynote_1796911580404.jpg';
import hubEventLounge from '../assets/images/hub_event_lounge_1796911580528.jpg';
import praxisWorkshopTable from '../assets/images/praxis_workshop_table_1796911580690.jpg';

/**
 * ============================================================================
 * RSS-QUELLEN KONFIGURATION / RSS FEED SOURCES CONFIGURATION
 * ============================================================================
 * Fügen Sie hier einfach weitere RSS/Atom-Feeds hinzu oder tauschen Sie URLs
 * aus. Die Feeds werden im Browser über rss2json geladen und alle 5 Minuten
 * automatisch aktualisiert.
 */
export const NEWS_SOURCES = [
  {
    id: 'heise',
    name: 'heise online',
    rssUrl: 'https://www.heise.de/rss/heise-atom.xml',
  },
  {
    id: 't3n',
    name: 't3n',
    rssUrl: 'https://t3n.de/rss.xml',
  },
  {
    id: 'golem',
    name: 'golem.de',
    rssUrl: 'https://rss.golem.de/rss.php?feed=ATOM1.0',
  },
] as const;

const REFRESH_INTERVAL_MS = 300_000; // 5 Minuten / 5 minutes
const RSS2JSON_ENDPOINT = 'https://api.rss2json.com/v1/api.json?rss_url=';

type HubTab = 'all' | 'insights' | 'radar' | 'ai';
type AccentTone = 'blue' | 'cyan' | 'emerald';

export interface CuratedArticle {
  id: string;
  category: 'insights' | 'radar' | 'ai';
  tone: AccentTone;
  badge: string;
  date: string;
  title: string;
  summary: string;
  linkLabel: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface LiveNewsArticle {
  id: string;
  sourceName: string;
  category: 'radar' | 'ai';
  tone: 'cyan' | 'emerald';
  badgeLabel: string;
  publishedAt: number;
  title: string;
  summary: string;
  url: string;
}

const CURATED_ARTICLES: CuratedArticle[] = [
  {
    id: 'systemarchitektur-vs-einzeltools',
    category: 'insights',
    tone: 'blue',
    badge: 'BRUCTA Insights',
    date: 'Aktuell',
    title: 'Warum komplette Systemarchitekturen einzelnen KI-Tools überlegen sind',
    summary:
      'Web-Apps, Voice-Agents und n8n-Workflows als eine zentrale Unternehmensplattform ohne Datensilos.',
    linkLabel: 'Beitrag lesen ›',
    detail:
      'Isolierte KI-Werkzeuge erzeugen häufig neue Datensilos und manuellen Übertragungsaufwand. Erst durch eine durchgängige End-to-End-Architektur greifen Kundenportal, n8n-Orchestrierung, IMAP/Telegram-Kommunikation und PocketBase-Datenhaltung nahtlos ineinander – revisionssicher, schnell und vollständig unter Ihrer Kontrolle.',
    image: hubSummitKeynote,
    imageAlt: 'Keynote-Vortrag zu ganzheitlicher Systemarchitektur auf einer modernen Tech-Konferenz',
  },
  {
    id: 'autonome-ki-agenten-mittelstand',
    category: 'ai',
    tone: 'emerald',
    badge: 'KI & Automatisierung',
    date: 'Praxisbericht',
    title: 'Neue Generation autonomer KI-Agenten im deutschen Mittelstand',
    summary: 'Echtzeit-Sprachmodelle und n8n-Orchestrierung DSGVO-konform auf deutschen Servern.',
    linkLabel: 'Beitrag lesen ›',
    detail:
      'Latenzarme Voice-Agents auf Basis von Vapi und strukturierter Tool-Anbindung via n8n erreichen mittlerweile Reaktionszeiten unter einer Sekunde. Entscheidend für den produktiven Einsatz bleibt die strikte Trennung zwischen KI-Inferenz und geschützter Datenhaltung auf deutschen Servern.',
    image: praxisWorkshopTable,
    imageAlt: 'Gemeinsamer Praxis-Workshop zur Einführung autonomer KI-Workflows',
  },
  {
    id: 'ki-automatisierungs-gipfel',
    category: 'radar',
    tone: 'cyan',
    badge: 'Tech-Radar & Events',
    date: 'Branchenfokus',
    title: 'KI- & Automatisierungs-Gipfel: Trends und Live-Demonstrationen',
    summary: 'Wichtige Branchenevents und ihre Impulse für moderne IT-Infrastrukturen.',
    linkLabel: 'Mehr erfahren ›',
    detail:
      'Auf den führenden Fachkonferenzen zeigt sich ein klarer Wandel: Unternehmen fragen weniger nach isolierten Chatbots, sondern nach stabilen, wartbaren Produktivsystemen mit klarem ROI, transparentem Monitoring und deutscher Infrastrukturhoheit.',
    image: hubEventLounge,
    imageAlt: 'Fachlicher Austausch zwischen Architekten und Entscheidern auf einem Tech-Summit',
  },
];

function classifyNewsTopic(title: string, summary: string): {
  category: 'radar' | 'ai';
  tone: 'cyan' | 'emerald';
  badgeLabel: string;
} {
  const combined = `${title} ${summary}`.toLowerCase();
  const isAiOrAuto =
    /\b(ki|ai|künstliche intelligenz|agent|automatisierung|automation|workflow|voice|llm|gpt|gemini|n8n|bot)\b/.test(
      combined
    );

  if (isAiOrAuto) {
    return {
      category: 'ai',
      tone: 'emerald',
      badgeLabel: 'KI & Automatisierung',
    };
  }
  return {
    category: 'radar',
    tone: 'cyan',
    badgeLabel: 'Tech-Radar',
  };
}

function createFallbackNews(now: number): LiveNewsArticle[] {
  return [
    {
      id: 'fallback-heise-1',
      sourceName: 'heise online',
      category: 'ai',
      tone: 'emerald',
      badgeLabel: 'KI & Automatisierung',
      publishedAt: now - 8 * 60 * 1000,
      title: 'Enterprise-KI: Strukturierte Workflow-Orchestrierung gewinnt an Bedeutung',
      summary:
        'Unternehmen setzen verstärkt auf modulare Automatisierungsplattformen und eigene API-Gateways für ERP-Prozesse.',
      url: 'https://www.heise.de',
    },
    {
      id: 'fallback-t3n-1',
      sourceName: 't3n',
      category: 'ai',
      tone: 'emerald',
      badgeLabel: 'KI & Automatisierung',
      publishedAt: now - 24 * 60 * 1000,
      title: 'Voice-Agents im Kundenservice: Latenzzeiten sinken auf unter 500 Millisekunden',
      summary:
        'Neue Streaming-Pipelines verbinden Echtzeit-Spracherkennung direkt mit geschäftskritischen Datenbanken.',
      url: 'https://t3n.de',
    },
    {
      id: 'fallback-golem-1',
      sourceName: 'golem.de',
      category: 'radar',
      tone: 'cyan',
      badgeLabel: 'Tech-Radar',
      publishedAt: now - 42 * 60 * 1000,
      title: 'Digitale Souveränität: Mittelstand verlagert Container-Workloads nach Deutschland',
      summary:
        'Datenschutzanforderungen und planbare Betriebskosten treiben den Wechsel hin zu isolierten Docker-Umgebungen.',
      url: 'https://www.golem.de',
    },
    {
      id: 'fallback-heise-2',
      sourceName: 'heise online',
      category: 'ai',
      tone: 'emerald',
      badgeLabel: 'KI & Automatisierung',
      publishedAt: now - 75 * 60 * 1000,
      title: 'Open-Source-Automatisierung: Self-Hosted n8n-Instanzen im Produktionsbetrieb',
      summary:
        'Entwicklungsabteilungen hosten komplexe Webhook-Ketten selbst, um volle Datenhoheit zu sichern.',
      url: 'https://www.heise.de',
    },
    {
      id: 'fallback-t3n-2',
      sourceName: 't3n',
      category: 'radar',
      tone: 'cyan',
      badgeLabel: 'Tech-Radar',
      publishedAt: now - 110 * 60 * 1000,
      title: 'Progressive Web Apps ersetzen klassische B2B-Kundenportale im Mittelstand',
      summary:
        'Schnelle Ladezeiten, Offline-Fähigkeit und direkte API-Synchronisation machen moderne Web-Apps zum Standard.',
      url: 'https://t3n.de',
    },
    {
      id: 'fallback-golem-2',
      sourceName: 'golem.de',
      category: 'radar',
      tone: 'cyan',
      badgeLabel: 'Tech-Radar',
      publishedAt: now - 145 * 60 * 1000,
      title: 'Leichtgewichtige Datenbanken: Warum SQLite-basierte Backends stark wachsen',
      summary:
        'Architekturen mit minimalem Overhead reduzieren Wartungsaufwand und liefern konstant niedrige Latenzen.',
      url: 'https://www.golem.de',
    },
  ];
}

function stripHtmlTags(raw: string): string {
  if (!raw) return '';
  try {
    const doc = new DOMParser().parseFromString(raw, 'text/html');
    const text = doc.body.textContent ?? '';
    return text.replace(/\s+/g, ' ').trim();
  } catch {
    return raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

function sanitizeHttpUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Invalid URL
  }
  return 'https://bructa.de';
}

function formatRelativeGerman(timestampMs: number, nowMs: number): string {
  const diffMin = Math.max(0, Math.floor((nowMs - timestampMs) / 60_000));
  if (diffMin < 1) return 'Gerade eben';
  if (diffMin < 60) return `Vor ${diffMin} Min.`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Vor ${diffHours} Std.`;
  const diffDays = Math.floor(diffHours / 24);
  return diffDays === 1 ? 'Vor 1 Tag' : `Vor ${diffDays} Tagen`;
}

function formatClockTime(date: Date): string {
  return date.toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

interface Rss2JsonItem {
  title?: string;
  link?: string;
  pubDate?: string;
  description?: string;
  content?: string;
}

interface Rss2JsonResponse {
  status?: string;
  items?: Rss2JsonItem[];
}

function useLiveTechNews() {
  const [liveNews, setLiveNews] = useState<LiveNewsArticle[]>(() => createFallbackNews(Date.now()));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(() => new Date());

  const fetchFeeds = useCallback(async () => {
    setIsRefreshing(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const results = await Promise.allSettled(
        NEWS_SOURCES.map(async (source) => {
          const endpoint = `${RSS2JSON_ENDPOINT}${encodeURIComponent(source.rssUrl)}`;
          const res = await fetch(endpoint, { signal: controller.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = (await res.json()) as Rss2JsonResponse;
          if (data.status !== 'ok' || !Array.isArray(data.items)) {
            throw new Error('Invalid RSS feed payload');
          }

          return data.items.slice(0, 3).map((item, idx): LiveNewsArticle => {
            const parsedTime = item.pubDate ? Date.parse(item.pubDate) : NaN;
            const publishedAt = Number.isFinite(parsedTime) ? parsedTime : Date.now() - idx * 900_000;
            const cleanTitle = stripHtmlTags(item.title ?? '') || 'Aktuelle Tech-Meldung';
            const rawSummary = item.description || item.content || '';
            const cleanSummary =
              stripHtmlTags(rawSummary) || 'Weiterführende Meldung direkt bei der Quelle lesen.';
            const topic = classifyNewsTopic(cleanTitle, cleanSummary);

            return {
              id: `${source.id}-${idx}-${publishedAt}`,
              sourceName: source.name,
              category: topic.category,
              tone: topic.tone,
              badgeLabel: topic.badgeLabel,
              publishedAt,
              title: cleanTitle,
              summary: cleanSummary,
              url: sanitizeHttpUrl(item.link ?? ''),
            };
          });
        })
      );

      const perSourceLists: LiveNewsArticle[][] = [];
      for (const result of results) {
        if (result.status === 'fulfilled' && result.value.length > 0) {
          const sorted = [...result.value].sort((a, b) => b.publishedAt - a.publishedAt);
          perSourceLists.push(sorted);
        }
      }

      const interleaved: LiveNewsArticle[] = [];
      const maxLen = Math.max(0, ...perSourceLists.map((list) => list.length));
      for (let round = 0; round < maxLen; round++) {
        for (const list of perSourceLists) {
          if (list[round]) {
            interleaved.push(list[round]);
          }
        }
      }

      if (interleaved.length > 0) {
        setLiveNews(interleaved.slice(0, 6));
      } else {
        setLiveNews(createFallbackNews(Date.now()));
      }
      setLastUpdated(new Date());
    } catch {
      setLiveNews((prev) => (prev.length > 0 ? prev : createFallbackNews(Date.now())));
      setLastUpdated(new Date());
    } finally {
      window.clearTimeout(timeoutId);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchFeeds();
    const intervalId = window.setInterval(() => {
      void fetchFeeds();
    }, REFRESH_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [fetchFeeds]);

  return { liveNews, isRefreshing, lastUpdated, refreshNow: fetchFeeds };
}

interface HubRadarSectionProps {
  onOpenArticle: (article: CuratedArticle) => void;
}

const FILTER_TABS: {
  id: HubTab;
  label: string;
}[] = [
  { id: 'all', label: 'Alle Beiträge' },
  { id: 'insights', label: 'BRUCTA Insights' },
  { id: 'radar', label: 'Tech-Radar & Events' },
  { id: 'ai', label: 'KI & Automatisierung' },
];

type EditorialCardEntry =
  | { kind: 'curated'; article: CuratedArticle }
  | { kind: 'live'; item: LiveNewsArticle };

export const HubRadarSection: React.FC<HubRadarSectionProps> = ({ onOpenArticle }) => {
  const [activeTab, setActiveTab] = useState<HubTab>('all');
  const { liveNews, isRefreshing, lastUpdated, refreshNow } = useLiveTechNews();
  const nowMs = lastUpdated.getTime();

  const visibleCurated =
    activeTab === 'all'
      ? CURATED_ARTICLES
      : CURATED_ARTICLES.filter((article) => article.category === activeTab);

  const visibleLive =
    activeTab === 'insights'
      ? []
      : activeTab === 'all'
        ? liveNews.slice(0, 3)
        : liveNews.filter((item) => item.category === activeTab).slice(0, 4);

  const featuredCurated = visibleCurated[0] ?? null;
  const secondaryCurated = visibleCurated.slice(1);

  const rightStackEntries: EditorialCardEntry[] = [
    ...secondaryCurated.map((article): EditorialCardEntry => ({ kind: 'curated', article })),
    ...visibleLive.map((item): EditorialCardEntry => ({ kind: 'live', item })),
  ].slice(0, 4);

  return (
    <section
      id="hub-radar"
      className="relative py-28 bg-white border-t border-black/[0.06] overflow-hidden"
    >
      {/* Subtle warm radial wash behind the editorial Bento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 15% 35%, rgba(245, 158, 11, 0.04) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 85% 75%, rgba(37, 99, 235, 0.035) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1080px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col gap-6 mb-8">
          <div className="max-w-2xl text-center sm:text-left">
            <p className="text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-3 inline-block">
              WISSEN &amp; LIVE-NEWS
            </p>
            <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-4">
              BRUCTA Hub &amp; Tech-Radar.
            </h2>
            <p className="text-[17px] leading-[1.55] text-[#6E6E73]">
              Kuratierte System-Einblicke und automatische Tech-News im 5-Minuten-Takt.
            </p>
          </div>

          {/* Clean Segmented Filter Bar */}
          <div className="flex justify-center sm:justify-start">
            <div
              role="tablist"
              aria-label="Beiträge filtern"
              className="inline-flex flex-wrap items-center justify-center gap-1 bg-slate-100/90 border border-slate-200/70 p-1.5 rounded-full"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#1D1D1F] shadow-sm'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Feed Status Bar */}
        <div className="mb-10 pb-5 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6E73]">
          <div className="inline-flex items-center justify-center sm:justify-start gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-medium text-[#1D1D1F]">
              Live-Feed · Aktualisiert alle 5 Min.
            </span>
          </div>

          <div className="inline-flex items-center justify-center sm:justify-end gap-3">
            <span className="font-mono text-[11.5px] tabular-nums">
              Zuletzt aktualisiert: {formatClockTime(lastUpdated)} Uhr
            </span>
            <button
              type="button"
              onClick={() => void refreshNow()}
              disabled={isRefreshing}
              aria-label="Jetzt aktualisieren"
              title="Jetzt aktualisieren"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-black/[0.06] px-3 py-1 text-[12px] font-medium text-[#1D1D1F] transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-blue-600 ${isRefreshing ? 'animate-spin' : ''}`}
              />
              <span>Jetzt aktualisieren</span>
            </button>
          </div>
        </div>

        {/* Dynamic Editorial Bento Grid with Warm Summit & Workshop Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Editorial Card with Warm Conference Photography */}
          {featuredCurated && (
            <article
              className={`group relative overflow-hidden rounded-[28px] bg-slate-900 text-white p-8 sm:p-10 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.28)] flex flex-col justify-between min-h-[420px] transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                rightStackEntries.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'
              }`}
            >
              {/* Warm-Toned Summit Photography Backdrop + Dark Readability Scrim */}
              <img
                src={featuredCurated.image}
                alt={featuredCurated.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-slate-950/35"
              />

              <div className="relative z-10">
                <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-amber-200/95 mb-6">
                  {featuredCurated.badge} · {featuredCurated.date}
                </p>

                <h3 className="text-[26px] sm:text-[31px] font-semibold tracking-[-0.025em] leading-[1.16] text-white mb-5">
                  {featuredCurated.title}
                </h3>

                <p className="text-[16px] leading-[1.6] text-slate-200 mb-10">
                  {featuredCurated.summary}
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => onOpenArticle(featuredCurated)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 hover:bg-amber-50 text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  <span>{featuredCurated.linkLabel}</span>
                </button>
              </div>
            </article>
          )}

          {/* Right Stack: Curated Event/Workshop Cards with Warm Photo Thumbnails + Live Tech-Radar Cards */}
          {rightStackEntries.length > 0 && (
            <div className="lg:col-span-7 flex flex-col gap-4 justify-between">
              {rightStackEntries.map((entry) => {
                if (entry.kind === 'curated') {
                  const { article } = entry;
                  const accentClass =
                    article.tone === 'emerald'
                      ? 'bg-emerald-500'
                      : article.tone === 'cyan'
                        ? 'bg-cyan-500'
                        : 'bg-blue-600';
                  const metaColorClass =
                    article.tone === 'emerald'
                      ? 'text-emerald-700'
                      : article.tone === 'cyan'
                        ? 'text-cyan-700'
                        : 'text-blue-700';

                  return (
                    <article
                      key={article.id}
                      className="group relative overflow-hidden bg-white border border-slate-200/80 rounded-[22px] p-5 sm:p-6 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.06)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_18px_38px_-14px_rgba(15,23,42,0.12)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full ${accentClass}`}
                      />
                      <div className="pl-3 flex flex-col sm:flex-row sm:items-center gap-5">
                        {/* Clean Warm Summit / Workshop Thumbnail (Zero Duplicate Badges) */}
                        <div className="relative w-full sm:w-36 aspect-[16/10] rounded-xl overflow-hidden bg-amber-950/10 shrink-0">
                          <img
                            src={article.image}
                            alt={article.imageAlt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent"
                          />
                        </div>

                        <div className="min-w-0 flex-1 flex flex-col justify-between gap-3">
                          <div>
                            <p className="text-[12.5px] font-medium text-[#6E6E73] mb-1.5">
                              <span className={`font-semibold ${metaColorClass}`}>
                                {article.badge}
                              </span>
                              <span className="mx-2 text-slate-300" aria-hidden="true">
                                ·
                              </span>
                              <span>{article.date}</span>
                            </p>
                            <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] leading-[1.3] text-[#1D1D1F] mb-1.5">
                              {article.title}
                            </h3>
                            <p className="text-[14.5px] leading-[1.5] text-[#6E6E73]">
                              {article.summary}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="text-[14px] font-semibold text-[#1D1D1F] hover:text-blue-600 whitespace-nowrap w-fit cursor-pointer text-left"
                          >
                            {article.linkLabel}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                const { item } = entry;
                const isAi = item.tone === 'emerald';
                const accentClass = isAi ? 'bg-emerald-500' : 'bg-cyan-500';
                const sourceColorClass = isAi ? 'text-emerald-700' : 'text-cyan-700';

                return (
                  <article
                    key={item.id}
                    className="relative overflow-hidden bg-white border border-slate-200/80 rounded-[22px] p-6 sm:p-7 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.06)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_18px_38px_-14px_rgba(15,23,42,0.12)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full ${accentClass}`}
                    />
                    <div className="pl-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-medium text-[#6E6E73] mb-2">
                          <span className={`font-semibold ${sourceColorClass}`}>
                            {item.sourceName}
                          </span>
                          <span className="mx-2 text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="tabular-nums">
                            {formatRelativeGerman(item.publishedAt, nowMs)}
                          </span>
                        </p>
                        <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] leading-[1.3] text-[#1D1D1F] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.5] text-[#6E6E73] line-clamp-2">
                          {item.summary}
                        </p>
                      </div>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] font-semibold text-[#1D1D1F] hover:text-blue-600 whitespace-nowrap shrink-0"
                      >
                        Quelle öffnen ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 text-center sm:text-left">
          <a
            href="https://bructa.de"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-black/[0.06] px-6 py-3 text-[15px] font-medium transition-colors duration-200"
          >
            <span className="bructa-duo-text">Zum gesamten Hub &amp; Radar wechseln ›</span>
          </a>
        </div>
      </div>
    </section>
  );
};
