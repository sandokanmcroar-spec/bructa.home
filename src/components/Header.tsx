import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  onNavigateHome: () => void;
  activeLegalView: 'impressum' | 'datenschutz' | null;
}

const NAV_ITEMS = [
  { id: 'komplette-systeme', label: 'Komplette Systeme' },
  { id: 'pwa-systeme', label: 'Control Center' },
  { id: 'oekosystem', label: 'Ökosystem' },
  { id: 'hub-radar', label: 'Hub & Radar' },
  { id: 'infrastruktur', label: 'Infrastruktur' },
] as const;

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onNavigateHome,
  activeLegalView,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (activeLegalView) {
      e.preventDefault();
      onNavigateHome();
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-20 bg-white/85 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-3 lg:gap-6">
        {/* Left: Official BRUCTA Logo */}
        <a
          href="#top"
          onClick={(e) => {
            if (activeLegalView) {
              e.preventDefault();
              onNavigateHome();
            }
            setMobileMenuOpen(false);
          }}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193856]"
        >
          <img
            src="/assets/aistudio/image_d54901ac_4a82dcf8.png"
            alt="BRUCTA"
            width={152}
            height={65}
            decoding="async"
            fetchPriority="high"
            className="h-[46px] sm:h-[52px] lg:h-[60px] w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Center: 5 clean single-line navigation links */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-[12.5px] lg:text-[13px] font-normal text-[#1D1D1F]/80 min-w-0"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="hover:text-[#1D1D1F] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193856]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center bructa-duo-btn text-[12.5px] lg:text-[13px] px-3.5 lg:px-4 py-1.5 rounded-full font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193856]"
          >
            Gespräch buchen
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#1D1D1F] rounded-full hover:bg-black/[0.04] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.08] px-6 py-4">
          <nav className="flex flex-col divide-y divide-black/[0.06]" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="py-3 text-[15px] text-[#1D1D1F] hover:text-[#47779E]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 pb-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bructa-duo-btn text-[14px] px-5 py-2.5 rounded-full font-medium cursor-pointer"
              >
                Gespräch buchen
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
