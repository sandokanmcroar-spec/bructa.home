import React, { useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';

interface LegalOverlayProps {
  view: 'impressum' | 'datenschutz';
  onBack: () => void;
}

export const LegalOverlay: React.FC<LegalOverlayProps> = ({ view, onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <main className="bg-white min-h-[calc(100vh-56px)] py-16 sm:py-24">
      <div className="max-w-[820px] mx-auto px-6">
        <div className="mb-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-[15px] font-medium hover:underline transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-[#193856]" />
            <span className="bructa-duo-text">Zurück zur Übersicht</span>
          </button>
          <span className="font-mono text-[12px] text-[#6E6E73]">
            {view === 'impressum' ? '§ 5 DDG' : 'DSGVO'}
          </span>
        </div>

        <div className="rounded-[28px] bg-[#F5F5F7] p-8 sm:p-12">
          {view === 'impressum' ? (
            <article>
              <h1 className="text-[36px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-10">
                Impressum
              </h1>

              <div className="space-y-8 divide-y divide-black/[0.08]">
                <section className="pt-2">
                  <h2 className="text-[13px] font-semibold uppercase tracking-wide bructa-duo-text mb-3">
                    Angaben gemäß § 5 DDG
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#1D1D1F]">
                    <span className="font-semibold">
                      BRUCTA — IT-Consulting, Systemarchitektur &amp; Prozessautomatisierung
                    </span>
                    <br />
                    Inhaber: [Vor- und Nachname / Geschäftsführung]
                    <br />
                    [Straße und Hausnummer]
                    <br />
                    48143 Münster
                    <br />
                    Deutschland
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[13px] font-semibold uppercase tracking-wide bructa-duo-text mb-3">
                    Kontakt
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Telefon:{' '}
                    <span className="text-[#1D1D1F] font-mono text-[14px]">
                      +49 (0) 251 [Telefonnummer]
                    </span>
                    <br />
                    E-Mail:{' '}
                    <span className="text-[#1D1D1F] font-mono text-[14px]">kontakt@bructa.de</span>
                    <br />
                    Internet:{' '}
                    <span className="text-[#1D1D1F] font-mono text-[14px]">https://bructa.de</span>
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[13px] font-semibold uppercase tracking-wide bructa-duo-text mb-3">
                    Umsatzsteuer-Identifikation
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
                    <br />
                    <span className="text-[#1D1D1F] font-mono text-[14px]">
                      DE [USt-IdNr. Platzhalter]
                    </span>
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[13px] font-semibold uppercase tracking-wide bructa-duo-text mb-3">
                    Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    [Vor- und Nachname], [Straße und Hausnummer], 48143 Münster, Deutschland
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[13px] font-semibold uppercase tracking-wide bructa-duo-text mb-3">
                    Verbraucherstreitbeilegung
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen. Unser Leistungsangebot richtet sich
                    ausschließlich an gewerbliche Kunden (B2B).
                  </p>
                </section>
              </div>
            </article>
          ) : (
            <article>
              <h1 className="text-[36px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#1D1D1F] mb-10">
                Datenschutzerklärung
              </h1>

              <div className="space-y-8 divide-y divide-black/[0.08]">
                <section className="pt-2">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    1. Datenschutz auf einen Blick
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73] mb-3">
                    Die folgenden Hinweise geben einen Überblick darüber, was mit Ihren
                    personenbezogenen Daten passiert, wenn Sie diese Website besuchen oder über
                    unsere Schnittstellen Kontakt aufnehmen.
                  </p>
                  <p className="text-[16px] leading-[1.6] text-[#1D1D1F]">
                    Verantwortliche Stelle: BRUCTA, [Straße und Hausnummer], 48143 Münster,
                    E-Mail: datenschutz@bructa.de
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    2. Hosting bei Hetzner Online GmbH (Deutschland)
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Wir betreiben unsere Webseiten, Applikationen und Datenbanken auf dedizierter
                    Infrastruktur der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen,
                    Deutschland (Serverstandorte Falkenstein / Nürnberg). Die Verarbeitung erfolgt
                    ausschließlich innerhalb der Bundesrepublik Deutschland auf Grundlage von Art. 6
                    Abs. 1 lit. f DSGVO sowie eines Auftragsverarbeitungsvertrags (Art. 28 DSGVO).
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    3. Subdomains &amp; Verteilte Systemarchitektur
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Spezialisierte Funktionsbereiche werden über isolierte Subdomains betrieben (u.
                    a.{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">
                      consulting.bructa.de
                    </span>
                    , <span className="font-mono text-[14px] text-[#1D1D1F]">flow.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">apps.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">demo.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">docs.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">portal.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">hub.bructa.de</span>,{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">radar.bructa.de</span>{' '}
                    und{' '}
                    <span className="font-mono text-[14px] text-[#1D1D1F]">status.bructa.de</span>).
                    Alle Systeme laufen in gekapselten Docker-Containern mit PocketBase-Datenhaltung
                    auf deutscher Infrastruktur und durchgängiger TLS-Verschlüsselung.
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    4. Kontaktformular
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Bei Nutzung des Buchungsformulars werden Ihre Angaben (Name, Unternehmen,
                    E-Mail-Adresse, Themenschwerpunkt, Nachricht) zur Bearbeitung Ihrer Anfrage
                    gespeichert (Art. 6 Abs. 1 lit. b und lit. a DSGVO). Eine Weitergabe an Dritte
                    erfolgt nicht.
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    5. Einsatz von KI- &amp; Automatisierungsschnittstellen (n8n, Vapi, Telegram API)
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Zur Prozessautomatisierung betreiben wir selbst gehostete Instanzen von n8n auf
                    deutschen Servern. Bei Einbindung von Vapi-Sprachassistenten oder der Telegram
                    Bot API erfolgt die Übertragung zweckgebunden, datensparsam und ohne
                    Verwendung von Nutzdaten zum Training allgemeiner KI-Modelle.
                  </p>
                </section>

                <section className="pt-7">
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
                    6. Ihre Rechte nach der DSGVO
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#6E6E73]">
                    Ihnen stehen die Rechte auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung
                    (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch
                    (Art. 21) sowie Beschwerde bei der zuständigen Aufsichtsbehörde (LDI NRW) zu.
                  </p>
                </section>
              </div>
            </article>
          )}
        </div>
      </div>
    </main>
  );
};
