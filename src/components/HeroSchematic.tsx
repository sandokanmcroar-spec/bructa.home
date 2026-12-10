import React, { useState } from 'react';
import { Globe, Mic, Workflow, Database, Send } from 'lucide-react';

type FilterMode = 'all' | 'ai-voice' | 'web-pwa' | 'hetzner-de';

interface ModeInfo {
  id: FilterMode;
  label: string;
  specText: string;
  endpoint: string;
  activeTabClass: string;
  inactiveHoverClass: string;
  pulseColor: string;
  pulseSecondary: string;
}

const MODES: ModeInfo[] = [
  {
    id: 'all',
    label: 'Alle Systeme',
    specText: 'End-to-End Orchestrierung · Latenz < 15 ms · Standort Deutschland',
    endpoint: 'bructa.de',
    activeTabClass: 'bg-slate-900 text-white border border-slate-900 shadow-sm',
    inactiveHoverClass: 'hover:bg-white/80 hover:text-slate-900',
    pulseColor: '#2563EB',
    pulseSecondary: '#10B981',
  },
  {
    id: 'ai-voice',
    label: 'KI & Voice',
    specText: 'Vapi Voice AI → n8n Core Engine → Telegram, IMAP & Chatbox',
    endpoint: 'flow.bructa.de',
    activeTabClass: 'bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm',
    inactiveHoverClass: 'hover:bg-emerald-50/70 hover:text-emerald-600',
    pulseColor: '#10B981',
    pulseSecondary: '#059669',
  },
  {
    id: 'web-pwa',
    label: 'Web & PWA',
    specText: 'Web / PWA Schnittstelle → n8n Core Engine → PocketBase Echtzeit-Sync',
    endpoint: 'apps.bructa.de',
    activeTabClass: 'bg-blue-50 text-blue-600 border border-blue-200 shadow-sm',
    inactiveHoverClass: 'hover:bg-blue-50/70 hover:text-blue-600',
    pulseColor: '#2563EB',
    pulseSecondary: '#1D4ED8',
  },
  {
    id: 'hetzner-de',
    label: 'Hetzner DE',
    specText: 'Isolierte Docker-Container · PocketBase SQLite · 100 % DSGVO',
    endpoint: 'status.bructa.de',
    activeTabClass: 'bg-violet-50 text-violet-600 border border-violet-200 shadow-sm',
    inactiveHoverClass: 'hover:bg-violet-50/70 hover:text-violet-600',
    pulseColor: '#7C3AED',
    pulseSecondary: '#6D28D9',
  },
];

export const HeroSchematic: React.FC = () => {
  const [mode, setMode] = useState<FilterMode>('all');

  const isWebActive = mode === 'all' || mode === 'web-pwa';
  const isVoiceActive = mode === 'all' || mode === 'ai-voice';
  const isCoreActive = true;
  const isDockerActive = mode === 'all' || mode === 'web-pwa' || mode === 'hetzner-de';
  const isTelegramActive = mode === 'all' || mode === 'ai-voice';

  const currentMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  // Unified 3-color system across connectors: BRUCTA Blue (#2563EB), Emerald (#10B981), Violet (#7C3AED)
  const webStroke = '#2563EB';
  const voiceStroke = '#10B981';
  const dockerStroke = mode === 'web-pwa' ? '#2563EB' : '#7C3AED';
  const telegramStroke = '#10B981';

  const coreAccentBorder =
    mode === 'ai-voice'
      ? 'ring-emerald-400/55 shadow-[0_12px_36px_rgba(16,185,129,0.12)]'
      : mode === 'hetzner-de'
        ? 'ring-violet-400/55 shadow-[0_12px_36px_rgba(124,58,237,0.12)]'
        : 'ring-blue-400/55 shadow-[0_12px_36px_rgba(37,99,235,0.12)]';

  const coreIconGradient =
    mode === 'ai-voice'
      ? 'from-emerald-600 to-emerald-500'
      : mode === 'hetzner-de'
        ? 'from-violet-700 to-violet-500'
        : 'from-[#193856] to-[#2563EB]';

  return (
    <div
      id="architecture-stage"
      className="bg-[#F5F5F7] border border-black/[0.06] rounded-[28px] px-5 py-8 sm:p-10 lg:p-12 text-left"
    >
      {/* Color-Coded Segmented Switcher */}
      <div className="flex justify-center mb-8 sm:mb-10">
        <div
          role="tablist"
          aria-label="Systempfad auswählen"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-[#E8E8ED]"
        >
          {MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setMode(item.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  active
                    ? item.activeTabClass
                    : `text-[#6E6E73] border border-transparent ${item.inactiveHoverClass}`
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hardware Architecture Visualizer Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-11 items-center gap-4 lg:gap-0">
        {/* Column 1: Input Modules [Web / PWA] & [Vapi Voice] */}
        <div className="lg:col-span-3 flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() => setMode('web-pwa')}
            className={`w-full text-left rounded-2xl p-4 bg-white transition-all ease-apple cursor-pointer ${
              isWebActive
                ? 'shadow-[0_8px_26px_rgba(37,99,235,0.10)] ring-1 ring-blue-300/70 opacity-100'
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-45 hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ease-apple ${
                  isWebActive ? 'bg-blue-50 text-blue-600' : 'bg-[#F5F5F7] text-[#6E6E73]'
                }`}
              >
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                  Web / PWA
                </p>
                <p className="font-mono text-[11px] text-[#6E6E73]">apps.bructa.de</p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode('ai-voice')}
            className={`w-full text-left rounded-2xl p-4 bg-white transition-all ease-apple cursor-pointer ${
              isVoiceActive
                ? 'shadow-[0_8px_26px_rgba(16,185,129,0.10)] ring-1 ring-emerald-300/75 opacity-100'
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-45 hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ease-apple ${
                  isVoiceActive ? 'bg-emerald-50 text-emerald-600' : 'bg-[#F5F5F7] text-[#6E6E73]'
                }`}
              >
                <Mic className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                  Vapi Voice
                </p>
                <p className="font-mono text-[11px] text-[#6E6E73]">Sprach-Schnittstelle</p>
              </div>
            </div>
          </button>
        </div>

        {/* Connector Left -> Center */}
        <div className="hidden lg:block lg:col-span-1 h-32">
          <svg viewBox="0 0 80 128" className="w-full h-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="bructaBeamLeftWeb" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={webStroke} />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="bructaBeamLeftVoice" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={voiceStroke} />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id="pulseGlowLeft" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 0 32 L 40 32 L 40 60 L 80 60"
              fill="none"
              stroke={isWebActive ? webStroke : '#D2D2D7'}
              strokeOpacity={isWebActive ? 0.35 : 0.7}
              strokeWidth="1.25"
            />
            {isWebActive && (
              <>
                <path
                  d="M 0 32 L 40 32 L 40 60 L 80 60"
                  fill="none"
                  stroke="url(#bructaBeamLeftWeb)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="apple-beam-pulse"
                />
                <circle r="5.5" fill={webStroke} opacity="0.28" filter="url(#pulseGlowLeft)">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path="M 0 32 L 40 32 L 40 60 L 80 60" />
                </circle>
                <circle r="2.6" fill={webStroke} filter="url(#pulseGlowLeft)">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path="M 0 32 L 40 32 L 40 60 L 80 60" />
                </circle>
              </>
            )}

            <path
              d="M 0 96 L 40 96 L 40 68 L 80 68"
              fill="none"
              stroke={isVoiceActive ? voiceStroke : '#D2D2D7'}
              strokeOpacity={isVoiceActive ? 0.45 : 0.7}
              strokeWidth="1.25"
            />
            {isVoiceActive && (
              <>
                <path
                  d="M 0 96 L 40 96 L 40 68 L 80 68"
                  fill="none"
                  stroke="url(#bructaBeamLeftVoice)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="apple-beam-pulse-delayed"
                />
                <circle r="5.5" fill={voiceStroke} opacity="0.28" filter="url(#pulseGlowLeft)">
                  <animateMotion
                    dur="2.4s"
                    begin="1.2s"
                    repeatCount="indefinite"
                    path="M 0 96 L 40 96 L 40 68 L 80 68"
                  />
                </circle>
                <circle r="2.6" fill={voiceStroke} filter="url(#pulseGlowLeft)">
                  <animateMotion
                    dur="2.4s"
                    begin="1.2s"
                    repeatCount="indefinite"
                    path="M 0 96 L 40 96 L 40 68 L 80 68"
                  />
                </circle>
              </>
            )}
          </svg>
        </div>

        <div className="flex lg:hidden justify-center py-0.5" aria-hidden="true">
          <div className="relative w-px h-6 bg-blue-300/50 overflow-visible">
            <span
              className="absolute -left-[2.5px] top-0 w-1.5 h-1.5 rounded-full animate-ping"
              style={{ backgroundColor: currentMode.pulseColor }}
            />
          </div>
        </div>

        {/* Column 2: Central Core [n8n Core Engine] */}
        <div className="lg:col-span-3">
          <button
            type="button"
            onClick={() => setMode('all')}
            className={`w-full text-center rounded-2xl px-5 py-7 bg-white transition-all ease-apple cursor-pointer ${
              isCoreActive ? `ring-1 ${coreAccentBorder}` : 'shadow-sm'
            }`}
          >
            <div className="relative w-12 h-12 mx-auto mb-3.5">
              <span
                className="core-halo absolute inset-0 rounded-2xl border pointer-events-none"
                style={{ borderColor: `${currentMode.pulseColor}88` }}
                aria-hidden="true"
              />
              <div
                className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${coreIconGradient} text-white flex items-center justify-center shadow-sm transition-colors duration-300`}
              >
                <Workflow className="w-6 h-6" />
              </div>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-blue-600 font-medium mb-1">
              flow.bructa.de
            </p>
            <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              n8n Core Engine
            </p>
            <p className="text-[13px] text-[#6E6E73] mt-1">Echtzeit-Orchestrierung</p>
          </button>
        </div>

        <div className="flex lg:hidden justify-center py-0.5" aria-hidden="true">
          <div className="relative w-px h-6 bg-emerald-300/60 overflow-visible">
            <span
              className="absolute -left-[2.5px] top-0 w-1.5 h-1.5 rounded-full animate-ping"
              style={{ backgroundColor: currentMode.pulseSecondary }}
            />
          </div>
        </div>

        {/* Connector Center -> Right */}
        <div className="hidden lg:block lg:col-span-1 h-32">
          <svg viewBox="0 0 80 128" className="w-full h-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="bructaBeamRightDocker" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={dockerStroke} />
                <stop offset="100%" stopColor={mode === 'web-pwa' ? '#2563EB' : '#7C3AED'} />
              </linearGradient>
              <linearGradient id="bructaBeamRightTelegram" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={telegramStroke} />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id="pulseGlowRight" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 0 60 L 40 60 L 40 32 L 80 32"
              fill="none"
              stroke={isDockerActive ? dockerStroke : '#D2D2D7'}
              strokeOpacity={isDockerActive ? 0.38 : 0.7}
              strokeWidth="1.25"
            />
            {isDockerActive && (
              <>
                <path
                  d="M 0 60 L 40 60 L 40 32 L 80 32"
                  fill="none"
                  stroke="url(#bructaBeamRightDocker)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="apple-beam-pulse"
                />
                <circle r="5.5" fill={dockerStroke} opacity="0.28" filter="url(#pulseGlowRight)">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path="M 0 60 L 40 60 L 40 32 L 80 32" />
                </circle>
                <circle r="2.6" fill={dockerStroke} filter="url(#pulseGlowRight)">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path="M 0 60 L 40 60 L 40 32 L 80 32" />
                </circle>
              </>
            )}

            <path
              d="M 0 68 L 40 68 L 40 96 L 80 96"
              fill="none"
              stroke={isTelegramActive ? telegramStroke : '#D2D2D7'}
              strokeOpacity={isTelegramActive ? 0.45 : 0.7}
              strokeWidth="1.25"
            />
            {isTelegramActive && (
              <>
                <path
                  d="M 0 68 L 40 68 L 40 96 L 80 96"
                  fill="none"
                  stroke="url(#bructaBeamRightTelegram)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="apple-beam-pulse-delayed"
                />
                <circle r="5.5" fill={telegramStroke} opacity="0.28" filter="url(#pulseGlowRight)">
                  <animateMotion
                    dur="2.4s"
                    begin="1.2s"
                    repeatCount="indefinite"
                    path="M 0 68 L 40 68 L 40 96 L 80 96"
                  />
                </circle>
                <circle r="2.6" fill={telegramStroke} filter="url(#pulseGlowRight)">
                  <animateMotion
                    dur="2.4s"
                    begin="1.2s"
                    repeatCount="indefinite"
                    path="M 0 68 L 40 68 L 40 96 L 80 96"
                  />
                </circle>
              </>
            )}
          </svg>
        </div>

        {/* Column 3: Output & Infrastructure [Docker & PocketBase DE] + [Telegram, IMAP & Chatbox] */}
        <div className="lg:col-span-3 flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() => setMode('hetzner-de')}
            className={`w-full text-left rounded-2xl p-4 bg-white transition-all ease-apple cursor-pointer ${
              isDockerActive
                ? mode === 'web-pwa'
                  ? 'shadow-[0_8px_26px_rgba(37,99,235,0.10)] ring-1 ring-blue-300/70 opacity-100'
                  : 'shadow-[0_8px_26px_rgba(124,58,237,0.10)] ring-1 ring-violet-300/75 opacity-100'
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-45 hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ease-apple ${
                  isDockerActive
                    ? mode === 'web-pwa'
                      ? 'bg-blue-50 text-blue-600'
                      : 'bg-violet-50 text-violet-600'
                    : 'bg-[#F5F5F7] text-[#6E6E73]'
                }`}
              >
                <Database className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                  Docker &amp; PocketBase DE
                </p>
                <p className="font-mono text-[11px] text-[#6E6E73]">Hetzner Cloud (DE)</p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode('ai-voice')}
            className={`w-full text-left rounded-2xl p-4 bg-white transition-all ease-apple cursor-pointer ${
              isTelegramActive
                ? 'shadow-[0_8px_26px_rgba(16,185,129,0.10)] ring-1 ring-emerald-300/75 opacity-100'
                : 'shadow-[0_2px_12px_rgba(0,0,0,0.03)] opacity-45 hover:opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ease-apple ${
                  isTelegramActive ? 'bg-emerald-50 text-emerald-600' : 'bg-[#F5F5F7] text-[#6E6E73]'
                }`}
              >
                <Send className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.01em] leading-[1.25] text-[#1D1D1F]">
                  Telegram, IMAP &amp; Chatbox
                </p>
                <p className="font-mono text-[11px] text-[#6E6E73]">Messaging, Mail &amp; Alerts</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Precision Telemetry Caption */}
      <div className="mt-8 pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#6E6E73]">
        <span className="font-medium text-[#1D1D1F]">{currentMode.specText}</span>
        <span
          className={`font-mono text-[12px] font-semibold ${
            mode === 'ai-voice'
              ? 'text-emerald-600'
              : mode === 'hetzner-de'
                ? 'text-violet-600'
                : 'text-blue-600'
          }`}
        >
          {currentMode.endpoint}
        </span>
      </div>
    </div>
  );
};
