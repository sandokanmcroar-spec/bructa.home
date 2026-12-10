import React from 'react';
import { Check } from 'lucide-react';
import praxisWorkshopTable from '../assets/images/praxis_workshop_table_1796911580690.jpg';

const HIGHLIGHTS = [
  'Persönliche Workshops vor Ort oder remote',
  'Klare Sprache ohne unnötiges Fachchinesisch',
  'Direkter Draht zum Entwickler- & Architektur-Team',
] as const;

export const PraxisSection: React.FC = () => {
  return (
    <section
      id="praxis-austausch"
      className="py-28 bg-[#FAF9F6] border-t border-black/[0.06]"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Warm Workshop Photography with Floating Frosted Pill */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[380px] rounded-3xl overflow-hidden bg-amber-950/10 shadow-[0_24px_60px_-18px_rgba(29,29,31,0.16)] border border-black/[0.06]">
              <img
                src={praxisWorkshopTable}
                alt="Strategie-Workshop am Holztisch mit Systemskizzen und Laptops bei warmem Tageslicht"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent"
              />

              <div className="absolute bottom-5 left-5 right-5 sm:right-auto">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-white/60 text-[13px] font-medium text-[#1D1D1F] shadow-sm">
                  Direkter Austausch · Workshops &amp; Systemarchitektur
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Warm, Human Copy & Checkmark Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-semibold tracking-wide bructa-duo-text uppercase mb-3 inline-block">
              PARTNERSCHAFT AUF AUGENHÖHE
            </p>

            <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#1D1D1F] text-balance mb-5">
              Technik entsteht im Dialog. Nicht im stillen Kämmerlein.
            </h2>

            <p className="text-[17px] leading-[1.6] text-[#5C5C60] mb-8">
              Ob im persönlichen Strategie-Workshop, beim gemeinsamen Blick auf Ihre Prozesse oder
              auf Fachkonferenzen – wir glauben an ehrlichen Austausch statt anonymer
              Software-Pakete.
            </p>

            <ul className="space-y-3.5">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15.5px] sm:text-[16px] font-medium text-[#1D1D1F]"
                >
                  <span
                    className="w-6 h-6 rounded-full bg-emerald-500/12 border border-emerald-600/20 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
