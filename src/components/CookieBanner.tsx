import React from 'react';

interface CookieBannerProps {
  visible: boolean;
  onAcceptEssential: () => void;
  onAcceptAll: () => void;
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  visible,
  onAcceptEssential,
  onAcceptAll,
  onOpenPrivacy,
}) => {
  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie-Hinweise"
      className="fixed bottom-4 left-4 right-4 z-40 max-w-[820px] mx-auto rounded-2xl bg-white/90 backdrop-blur-xl border border-black/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.12)]"
    >
      <div className="px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
        <p className="text-[12px] leading-[1.5] text-[#6E6E73] max-w-lg">
          Wir nutzen technisch notwendige Cookies zur Systemsicherheit. Hinweise finden Sie in
          unserer{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="bructa-duo-text font-medium hover:underline cursor-pointer"
          >
            Datenschutzerklärung
          </button>
          .
        </p>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onAcceptEssential}
            className="px-4 py-1.5 bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[12px] font-medium text-[#1D1D1F] transition-colors rounded-full whitespace-nowrap shrink-0 cursor-pointer"
          >
            Nur essenzielle
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="px-4 py-1.5 bructa-duo-btn text-[12px] font-medium rounded-full whitespace-nowrap shrink-0 cursor-pointer"
          >
            Alle akzeptieren
          </button>
        </div>
      </div>
    </aside>
  );
};
