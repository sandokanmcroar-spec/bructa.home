import React from 'react';
import { ArrowUpRight, CheckCircle2, Eye, Layers } from 'lucide-react';

interface PwaShowcaseSectionProps {
  onOpenPwaBooking: () => void;
}

const CONTROL_CENTER_POINTS = [
  {
    icon: CheckCircle2,
    cardClass:
      'bg-blue-50/65 backdrop-blur-md border border-blue-200/75 hover:border-blue-300 hover:shadow-[0_16px_38px_-14px_rgba(37,99,235,0.18)]',
    glowStyle:
      'radial-gradient(circle at 0% 50%, rgba(37,99,235,0.14) 0%, rgba(37,99,235,0) 65%)',
    iconClass: 'bg-blue-600/12 border border-blue-500/25 text-blue-700',
    title: 'Täglich im eigenen Einsatz.',
    text: 'Alle Prozesse unserer Firma laufen über diese zentrale App.',
  },
  {
    icon: Eye,
    cardClass:
      'bg-indigo-50/65 backdrop-blur-md border border-indigo-200/75 hover:border-indigo-300 hover:shadow-[0_16px_38px_-14px_rgba(79,70,229,0.18)]',
    glowStyle:
      'radial-gradient(circle at 0% 50%, rgba(79,70,229,0.14) 0%, rgba(79,70,229,0) 65%)',
    iconClass: 'bg-indigo-600/12 border border-indigo-500/25 text-indigo-700',
    title: 'Direkter Einblick für Kunden.',
    text: 'Testen Sie echte Workflows sicher mit anonymisierten Demo-Daten.',
  },
  {
    icon: Layers,
    cardClass:
      'bg-cyan-50/65 backdrop-blur-md border border-cyan-200/75 hover:border-cyan-300 hover:shadow-[0_16px_38px_-14px_rgba(6,182,212,0.18)]',
    glowStyle:
      'radial-gradient(circle at 0% 50%, rgba(6,182,212,0.15) 0%, rgba(6,182,212,0) 65%)',
    iconClass: 'bg-cyan-600/12 border border-cyan-500/25 text-cyan-700',
    title: 'Passgenau für Ihre Firma.',
    text: 'Wir bauen exakt diese Schaltzentrale für Ihre Geschäftsprozesse.',
  },
] as const;

const SPARKLINE_BARS = [38, 56, 48, 72, 62, 86, 74, 96, 82, 100];

export const PwaShowcaseSection: React.FC<PwaShowcaseSectionProps> = ({ onOpenPwaBooking }) => {
  return (
    <section id="pwa-systeme" className="py-28 bg-white border-t border-black/[0.06]">
      <div className="max-w-[1080px] mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-center sm:text-left">
          <p className="text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-3 inline-block">
            DEMO.BRUCTA.DE · UNSER BETRIEBSSYSTEM
          </p>
          <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] text-balance mb-4">
            Unser eigenes Control Center. Live erlebbar.
          </h2>
          <p className="text-[17px] leading-[1.55] text-[#6E6E73]">
            Wir steuern BRUCTA über unsere eigene PWA – testen Sie das System im Demo-Modus.
          </p>
        </div>

        {/* Apple Pro Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column – Tinted Glass Feature Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            {CONTROL_CENTER_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <article
                  key={point.title}
                  className={`relative overflow-hidden rounded-[24px] p-8 flex-1 flex flex-col justify-center transition-all duration-300 ease-out hover:-translate-y-0.5 ${point.cardClass}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: point.glowStyle }}
                  />
                  <div className="relative z-10 flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${point.iconClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] leading-[1.25] text-slate-900 mb-1.5">
                        {point.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.55] text-slate-600">{point.text}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column – High-Contrast Dark Obsidian Apple Pro Interface */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden bg-slate-950 text-white border border-slate-800 rounded-[30px] p-7 sm:p-10 shadow-2xl flex-1 flex flex-col justify-between gap-8">
              {/* Subtle ambient radial Pro glow inside the dark glass bezel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 72% 55% at 80% 10%, rgba(37,99,235,0.22) 0%, rgba(6,182,212,0.08) 45%, transparent 75%)',
                }}
              />

              {/* Top Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <span className="text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] text-slate-200">
                  <span className="font-mono text-blue-400">DEMO.BRUCTA.DE</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-white font-semibold">BRUCTA Control Center</span>
                </span>

                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[12px] font-medium whitespace-nowrap shadow-[0_0_20px_rgba(16,185,129,0.25)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>Live</span>
                </span>
              </div>

              {/* Translucent Dark Glass Metric Tiles */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Tile 1: 24 Aktive Workflows with Electric Blue animated sparkline/pulse bar */}
                <div className="rounded-[22px] bg-white/5 border border-white/10 p-6 backdrop-blur-md flex flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[42px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-none text-white tabular-nums whitespace-nowrap mb-2.5">
                        24
                      </p>
                      <p className="text-[13.5px] font-medium text-slate-300">Aktive Workflows</p>
                    </div>
                    <span className="text-[11px] font-mono text-blue-400 whitespace-nowrap pt-1">
                      n8n Core
                    </span>
                  </div>

                  {/* Animated Electric Blue Sparkline / Pulse Bar */}
                  <div className="space-y-2">
                    <div className="flex items-end gap-1.5 h-8" aria-hidden="true">
                      {SPARKLINE_BARS.map((heightPct, idx) => (
                        <span
                          key={idx}
                          className="flex-1 rounded-sm bg-gradient-to-t from-blue-600 to-cyan-400 transition-opacity duration-500"
                          style={{
                            height: `${heightPct}%`,
                            opacity: 0.45 + (idx / SPARKLINE_BARS.length) * 0.55,
                          }}
                        />
                      ))}
                    </div>
                    <div className="relative h-1 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-400 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Tile 2: 99,98 % Single Crisp Line System-Uptime in Emerald Green */}
                <div className="rounded-[22px] bg-white/5 border border-white/10 p-6 backdrop-blur-md flex flex-col justify-between gap-5">
                  <div>
                    <p className="font-display text-[36px] sm:text-[40px] font-semibold tracking-[-0.035em] leading-none text-white tabular-nums whitespace-nowrap mb-2.5">
                      99,98 %
                    </p>
                    <p className="text-[13.5px] font-medium text-emerald-400 whitespace-nowrap">
                      System-Uptime
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11.5px] font-mono text-slate-400">
                      <span>Hetzner DE · Docker</span>
                      <span className="text-emerald-400 tabular-nums">&lt; 15 ms</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Sync Status Line inside Dark Glass */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-[13.5px]">
                <span className="font-medium text-slate-200">
                  Kundenportal &amp; Auftragsstatus
                </span>
                <span className="font-mono text-[12px] text-slate-400 tabular-nums">
                  Echtzeit-Sync · DSGVO-konform
                </span>
              </div>

              {/* Bottom Glowing BRUCTA Blue CTA + Footer Link */}
              <div className="relative z-10 space-y-4">
                <a
                  href="https://demo.bructa.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-medium inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_0_30px_rgba(37,99,235,0.48)] hover:shadow-[0_0_36px_rgba(37,99,235,0.68)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span>Control Center im Demo-Modus öffnen</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[12.5px] text-slate-400">
                  <span>Anonymisierte Live-Umgebung · Hosted in Deutschland</span>
                  <button
                    type="button"
                    onClick={onOpenPwaBooking}
                    className="font-medium text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
                  >
                    Eigenes System anfragen ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
