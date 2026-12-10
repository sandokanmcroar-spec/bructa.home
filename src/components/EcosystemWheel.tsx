import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

export type EcosystemFilter = 'alle' | 'systeme' | 'wissen';

export interface EcosystemItem {
  domain: string;
  shortName: string;
  title: string;
  description: string;
  category: string;
  filterGroup: 'systeme' | 'wissen';
  href: string;
  isInternal?: boolean;
  isStatus?: boolean;
}

interface EcosystemWheelProps {
  items: EcosystemItem[];
}

const FILTER_TABS: { id: EcosystemFilter; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'systeme', label: 'Systeme & Apps' },
  { id: 'wissen', label: 'Wissen & Radar' },
];

const CX = 220;
const CY = 220;
const INNER_R = 72;
const OUTER_R = 186;
const LABEL_R = 132;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
) {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p3 = polarToCartesian(cx, cy, rInner, endDeg);
  const p4 = polarToCartesian(cx, cy, rInner, startDeg);

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const EcosystemWheel: React.FC<EcosystemWheelProps> = ({ items }) => {
  const [filter, setFilter] = useState<EcosystemFilter>('alle');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const sliceCount = items.length;
  const stepDeg = 360 / sliceCount;
  const gapDeg = 2.6;

  const isItemMatching = (item: EcosystemItem, currentFilter: EcosystemFilter) =>
    currentFilter === 'alle' || item.filterGroup === currentFilter;

  const handleFilterChange = (nextFilter: EcosystemFilter) => {
    setFilter(nextFilter);
    const current = items[selectedIndex];
    if (!current || !isItemMatching(current, nextFilter)) {
      const firstMatchIdx = items.findIndex((item) => isItemMatching(item, nextFilter));
      if (firstMatchIdx !== -1) {
        setSelectedIndex(firstMatchIdx);
      }
    }
  };

  const handleStep = (delta: -1 | 1) => {
    const matchingIndices = items
      .map((item, idx) => (isItemMatching(item, filter) ? idx : -1))
      .filter((idx) => idx !== -1);
    if (matchingIndices.length === 0) return;

    const currentPos = matchingIndices.indexOf(selectedIndex);
    if (currentPos === -1) {
      setSelectedIndex(matchingIndices[0]);
      return;
    }
    const nextPos = (currentPos + delta + matchingIndices.length) % matchingIndices.length;
    setSelectedIndex(matchingIndices[nextPos]);
  };

  const activeItem = items[selectedIndex] ?? items[0];

  const slices = useMemo(() => {
    return items.map((item, idx) => {
      const midDeg = -90 + idx * stepDeg;
      const startDeg = midDeg - stepDeg / 2 + gapDeg / 2;
      const endDeg = midDeg + stepDeg / 2 - gapDeg / 2;
      const path = createSlicePath(CX, CY, INNER_R, OUTER_R, startDeg, endDeg);
      const labelPos = polarToCartesian(CX, CY, LABEL_R, midDeg);
      const midRad = (midDeg * Math.PI) / 180;
      const popX = Math.cos(midRad) * 6;
      const popY = Math.sin(midRad) * 6;
      return {
        item,
        idx,
        path,
        labelPos,
        popX,
        popY,
      };
    });
  }, [items, stepDeg]);

  return (
    <div>
      {/* Clean 3-Tab Segmented Filter Bar */}
      <div className="flex justify-center mb-12">
        <div
          role="tablist"
          aria-label="BRUCTA Ökosystem filtern"
          className="inline-flex flex-wrap items-center justify-center gap-1 bg-slate-100/90 border border-slate-200/70 p-1.5 rounded-full"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(tab.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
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

      {/* Single-Screen Radial Selector + Spotlight Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left / Center: Interactive 9-Segment Radial Wheel */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative w-full max-w-[430px] aspect-square select-none">
            <svg
              viewBox="0 0 440 440"
              className="w-full h-full overflow-visible"
              role="listbox"
              aria-label="BRUCTA Plattform-Auswahlrad"
            >
              <defs>
                <filter id="wheelActiveGlow" x="-25%" y="-25%" width="150%" height="150%">
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="10"
                    floodColor="#2563EB"
                    floodOpacity="0.28"
                  />
                </filter>
                <radialGradient id="wheelCoreGrad" cx="38%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#26262A" />
                  <stop offset="100%" stopColor="#0F1115" />
                </radialGradient>
              </defs>

              {/* Subtle Outer Precision Orbital Ring */}
              <circle
                cx={CX}
                cy={CY}
                r={OUTER_R + 12}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="3 6"
              />

              {/* 9 Interactive Radial Segments */}
              {slices.map(({ item, idx, path, labelPos, popX, popY }) => {
                const isSelected = idx === selectedIndex;
                const isMatched = isItemMatching(item, filter);

                const fillColor = isSelected
                  ? '#2563EB'
                  : isMatched
                    ? '#F8FAFC'
                    : '#F8FAFC';

                const strokeColor = isSelected
                  ? '#1D4ED8'
                  : isMatched
                    ? '#CBD5E1'
                    : '#E2E8F0';

                const sliceOpacity = isSelected ? 1 : isMatched ? 1 : 0.34;
                const textColor = isSelected ? '#FFFFFF' : isMatched ? '#1D1D1F' : '#94A3B8';

                const transformValue = isSelected
                  ? `translate(${popX.toFixed(2)}px, ${popY.toFixed(2)}px) scale(1.05)`
                  : 'translate(0px, 0px) scale(1)';

                return (
                  <g
                    key={item.domain}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={0}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onFocus={() => setSelectedIndex(idx)}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                    className="cursor-pointer outline-none"
                    style={{
                      transformOrigin: `${CX}px ${CY}px`,
                      transform: transformValue,
                      opacity: sliceOpacity,
                      transition:
                        'transform 280ms cubic-bezier(0.25, 1, 0.5, 1), opacity 240ms ease',
                    }}
                    filter={isSelected ? 'url(#wheelActiveGlow)' : undefined}
                  >
                    <path
                      d={path}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 1.5 : 1}
                      style={{
                        transition: 'fill 220ms ease, stroke 220ms ease',
                      }}
                    />

                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={textColor}
                      fontSize="11.5"
                      fontWeight={isSelected ? '600' : '500'}
                      fontFamily="var(--font-display)"
                      style={{
                        pointerEvents: 'none',
                        letterSpacing: '-0.01em',
                        transition: 'fill 200ms ease',
                      }}
                    >
                      {item.shortName}
                    </text>
                  </g>
                );
              })}

              {/* Central BRUCTA Core Hub */}
              <circle
                cx={CX}
                cy={CY}
                r={58}
                fill="url(#wheelCoreGrad)"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <circle
                cx={CX}
                cy={CY}
                r={52}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <text
                x={CX}
                y={CY - 7}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-display)"
                letterSpacing="0.14em"
              >
                BRUCTA
              </text>
              <text
                x={CX}
                y={CY + 11}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#94A3B8"
                fontSize="9.5"
                fontWeight="500"
                fontFamily="var(--font-mono)"
                letterSpacing="0.08em"
              >
                CORE
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Clean Live Spotlight Detail Panel */}
        <div className="lg:col-span-6">
          <div
            key={activeItem.domain}
            className="pwa-panel-enter rounded-[28px] bg-slate-50/85 border border-slate-200/75 p-8 sm:p-10 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.09)] flex flex-col justify-between min-h-[340px]"
          >
            <div>
              {/* Top Row: Clean Unboxed Subdomain + Category Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-slate-200/70">
                <div className="flex items-center gap-2.5 text-[13px] font-mono">
                  <span className="font-semibold text-[#2563EB]">{activeItem.domain}</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-sans text-[#6E6E73] inline-flex items-center gap-1.5">
                    {activeItem.isStatus && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {activeItem.category}
                  </span>
                </div>

                <span className="font-mono text-[12px] text-[#86868B] tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              {/* Platform Title & Description */}
              <h3 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#1D1D1F] mb-4">
                {activeItem.title}
              </h3>

              <p className="text-[16.5px] sm:text-[17px] leading-[1.6] text-[#6E6E73] mb-8">
                {activeItem.description}
              </p>
            </div>

            {/* Footer Controls: Direct Platform Link + Clean Stepper */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200/70">
              <a
                href={activeItem.href}
                {...(activeItem.isInternal
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D1D1F] hover:bg-[#2563EB] text-white text-[14.5px] font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Plattform öffnen</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Vorherige Plattform"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200/80 text-[#1D1D1F] hover:border-slate-300 hover:bg-slate-100/70 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Nächste Plattform"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200/80 text-[#1D1D1F] hover:border-slate-300 hover:bg-slate-100/70 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
