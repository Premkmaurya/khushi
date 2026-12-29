import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  KeyRound,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export default function OnlineAlbum() {
  useDocumentTitle(
    'Online Album | Khushi Digital Studio Panipat',
    'Access your wedding & celebration photographs with your Khushi Digital Online Album PIN. Free 5-year online album access.',
  );

  const [pin, setPin] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) {
      setError('Please enter your Album PIN to continue.');
      setStatusMessage('');
      return;
    }
    setError('');
    setStatusMessage(
      `Album PIN "${pin.trim()}" is ready. This redesign demo does not connect to the private album database directly — use the button below to open the live Khushi Digital Album Portal.`,
    );
  };

  return (
    <main className="grid min-h-[100svh] bg-ivory lg:h-[100svh] lg:grid-cols-12 lg:overflow-hidden">
      {/* Left Column: Full-Height Wedding Photography Panel */}
      <div className="relative h-56 overflow-hidden bg-[#1b1614] lg:col-span-7 lg:h-full">
        <img
          src="/temp/hero-mandap.jpg"
          alt="Khushi Digital Online Wedding Album"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141110]/85 via-[#141110]/30 to-[#141110]/45" />

        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-10">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Studio</span>
            </Link>
          </div>

          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-peach">
              Free 5-Year Online Album
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-[0.03em] text-white sm:text-5xl">
              Relive Every Moment With Your{' '}
              <span className="font-script text-4xl font-normal text-peach sm:text-6xl">
                family.
              </span>
            </h2>
            <p className="mt-2 hidden text-sm leading-relaxed text-white/80 sm:block">
              Complimentary five-year online gallery hosting for every Khushi Digital wedding celebration.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Online Album PIN Form */}
      <div className="flex flex-col justify-center px-6 py-6 sm:px-10 lg:col-span-5 lg:px-12 lg:py-8">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-ink font-display text-base tracking-wider text-ivory">
              KD
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                Live Album Access
              </p>
              <p className="font-display text-lg tracking-[0.04em] text-ink">
                {BUSINESS.name}, Panipat
              </p>
            </div>
          </div>

          <h1 className="mt-4 font-display text-3xl tracking-[0.03em] text-ink sm:text-4xl">
            View Your Online Album
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-inkMuted sm:text-sm">
            Enter the private Album PIN shared with your family to open your gallery.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
            <div>
              <label
                htmlFor="album-pin"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
              >
                Album PIN
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-inkMuted" />
                <input
                  id="album-pin"
                  name="username"
                  type="text"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter Your PIN"
                  autoComplete="off"
                  className="w-full rounded-xl border border-ink/15 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-ink placeholder:text-inkMuted/60 focus:border-vermilion focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-vermilion">
                {error}
              </p>
            )}

            {statusMessage && (
              <div className="rounded-xl border border-terracotta/25 bg-peachLight/45 p-3 text-xs leading-relaxed text-ink">
                <p>{statusMessage}</p>
                <a
                  href={BUSINESS.customerPortals.onlineAlbum}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold text-vermilion hover:underline"
                >
                  <span>Open Live Album Portal (album.khushidigital.com)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-vermilion py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-colors hover:bg-[#950e17]"
            >
              View My Album
            </button>
          </form>

          <div className="mt-4 space-y-2.5 border-t border-ink/10 pt-4">
            <a
              href={BUSINESS.customerPortals.onlineAlbum}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-white py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <span>Go Directly to Live Album Portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="text-center text-xs text-inkMuted">
              <span>Forgot Your PIN? Contact </span>
              <a
                href={BUSINESS.contact.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-ink hover:text-vermilion"
              >
                <Phone className="h-3 w-3" />
                <span>{BUSINESS.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 text-[11px] font-medium">
              <a
                href={buildWhatsAppUrl(
                  'Namaste Khushi Digital Studio! I forgot my Online Album PIN. Please help me retrieve it.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-vermilion hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Request PIN on WhatsApp</span>
              </a>
              <span className="text-ink/25">|</span>
              <Link to="/client-login" className="text-inkMuted hover:text-ink">
                Client Login →
              </Link>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-inkMuted/75">
            <ShieldCheck className="h-3.5 w-3.5 text-terracotta" />
            <span>Complimentary 5-Year Online Hosting</span>
          </div>
        </div>
      </div>
    </main>
  );
}
