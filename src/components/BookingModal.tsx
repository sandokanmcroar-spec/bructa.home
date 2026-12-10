import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export type TopicOption =
  | 'Strategisches IT-Consulting & Prozess-Audit'
  | 'n8n Prozessautomatisierung'
  | 'Vapi Voice & Telegram Bots'
  | 'Webseite / PWA-Entwicklung'
  | 'IT-Beratung & Infrastruktur';

interface BookingModalProps {
  isOpen: boolean;
  initialTopic?: TopicOption;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialTopic = 'Strategisches IT-Consulting & Prozess-Audit',
  onClose,
  onOpenPrivacy,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<TopicOption>(initialTopic);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setError(null);
    setSubmitted(false);
    setName('');
    setCompany('');
    setEmail('');
    setMessage('');
    setConsent(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Bitte geben Sie Ihren Namen an.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Bitte geben Sie eine gültige E-Mail-Adresse ein.');
      return;
    }

    if (!consent) {
      setError('Bitte bestätigen Sie die Hinweise zum Datenschutz.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          resetAndClose();
        }
      }}
    >
      <div className="w-full max-w-[600px] bg-white rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.18)] my-auto overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between px-7 sm:px-9 pt-7 pb-5 border-b border-black/[0.06]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wide bructa-duo-text mb-1">
              Erstgespräch · 20 Minuten
            </p>
            <h2
              id="booking-modal-title"
              className="text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F]"
            >
              Gespräch vereinbaren
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Modal schließen"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="px-7 sm:px-9 py-10">
            <div className="inline-flex items-center gap-2 text-[#1D1D1F] font-medium text-[14px] mb-4">
              <CheckCircle2 className="w-5 h-5 text-[#30D158]" />
              <span>Anfrage übermittelt</span>
            </div>
            <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-3">
              Vielen Dank, {name}.
            </h3>
            <p className="text-[16px] leading-[1.6] text-[#6E6E73] mb-8">
              Ihre Gesprächsanfrage zum Schwerpunkt{' '}
              <span className="text-[#1D1D1F] font-medium">{topic}</span> ist eingegangen. Wir
              melden uns werktags innerhalb von 24 Stunden mit Terminvorschlägen unter{' '}
              <span className="text-[#1D1D1F] font-medium">{email}</span>.
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetAndClose}
                className="bructa-duo-btn px-7 py-2.5 text-[15px] font-medium rounded-full cursor-pointer"
              >
                Fertig
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="px-7 sm:px-9 py-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FFF2F2] px-4 py-3 text-[14px] text-[#D70015]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[12px] font-medium text-[#6E6E73] mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Markus Weber"
                  className="w-full h-11 px-4 bg-[#F5F5F7] rounded-xl border border-transparent focus:bg-white focus:border-[#47779E] focus:outline-none text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-company"
                  className="block text-[12px] font-medium text-[#6E6E73] mb-1.5"
                >
                  Unternehmen
                </label>
                <input
                  id="booking-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Westfalen Werk GmbH"
                  className="w-full h-11 px-4 bg-[#F5F5F7] rounded-xl border border-transparent focus:bg-white focus:border-[#47779E] focus:outline-none text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-[12px] font-medium text-[#6E6E73] mb-1.5"
                >
                  E-Mail-Adresse *
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="m.weber@unternehmen.de"
                  className="w-full h-11 px-4 bg-[#F5F5F7] rounded-xl border border-transparent focus:bg-white focus:border-[#47779E] focus:outline-none text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-topic"
                  className="block text-[12px] font-medium text-[#6E6E73] mb-1.5"
                >
                  Themenschwerpunkt
                </label>
                <select
                  id="booking-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as TopicOption)}
                  className="w-full h-11 px-4 bg-[#F5F5F7] rounded-xl border border-transparent focus:bg-white focus:border-[#47779E] focus:outline-none text-[15px] text-[#1D1D1F] transition-all"
                >
                  <option value="Strategisches IT-Consulting & Prozess-Audit">
                    Strategisches IT-Consulting &amp; Prozess-Audit
                  </option>
                  <option value="n8n Prozessautomatisierung">n8n Prozessautomatisierung</option>
                  <option value="Vapi Voice & Telegram Bots">Vapi Voice &amp; Telegram Bots</option>
                  <option value="Webseite / PWA-Entwicklung">Webseite / PWA-Entwicklung</option>
                  <option value="IT-Beratung & Infrastruktur">IT-Beratung &amp; Infrastruktur</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-message"
                className="block text-[12px] font-medium text-[#6E6E73] mb-1.5"
              >
                Nachricht
              </label>
              <textarea
                id="booking-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Kurze Beschreibung Ihrer Systemlandschaft oder Aufgabenstellung..."
                className="w-full p-4 bg-[#F5F5F7] rounded-xl border border-transparent focus:bg-white focus:border-[#47779E] focus:outline-none text-[15px] leading-[1.55] text-[#1D1D1F] placeholder:text-[#86868B] resize-y transition-all"
              />
            </div>

            <div className="flex items-start gap-3 pt-1">
              <input
                id="booking-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#193856] rounded shrink-0 cursor-pointer"
              />
              <label htmlFor="booking-consent" className="text-[13px] leading-[1.5] text-[#6E6E73]">
                Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage gemäß der{' '}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPrivacy();
                  }}
                  className="bructa-duo-text font-medium hover:underline cursor-pointer"
                >
                  Datenschutzerklärung
                </button>{' '}
                verarbeitet werden. *
              </label>
            </div>

            <div className="border-t border-black/[0.06] pt-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <span className="text-[12px] text-[#6E6E73]">* Pflichtfelder · DSGVO-konform</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 text-[14px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors rounded-full cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="bructa-duo-btn px-7 py-2.5 text-[14px] font-medium rounded-full cursor-pointer"
                >
                  Anfrage absenden
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
