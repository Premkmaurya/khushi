import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export default function ClientLogin() {
  useDocumentTitle(
    'Client Login & Photo Selection | Khushi Digital Studio Panipat',
    'Sign in to your Khushi Digital Client Portal to select photographs for your wedding album.',
  );

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both your username/email and password.');
      setNotice('');
      return;
    }
    setError('');
    setNotice(
      'Demo Notice: Client authentication is hosted on the live Khushi Digital Photo Selection server. Use the button below to sign in on the live portal.',
    );
  };

  return (
    <main className="grid min-h-[100svh] bg-ivory lg:h-[100svh] lg:grid-cols-12 lg:overflow-hidden">
      {/* Left Column: Full-Height Photography Panel */}
      <div className="relative h-56 overflow-hidden bg-[#1b1614] lg:col-span-7 lg:h-full">
        <img
          src="/temp/pre-wedding.jpg"
          alt="Khushi Digital Client Photo Selection Portal"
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
              Client Portal · Photo Selection
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-[0.03em] text-white sm:text-5xl">
              Curate Your Wedding{' '}
              <span className="font-script text-4xl font-normal text-peach sm:text-6xl">
                album.
              </span>
            </h2>
            <p className="mt-2 hidden text-sm leading-relaxed text-white/80 sm:block">
              Review high-resolution proofs and shortlist your favourite frames directly with our design team.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Client Login Form */}
      <div className="flex flex-col justify-center bg-white px-6 py-6 sm:px-10 lg:col-span-5 lg:px-12 lg:py-8">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-ink font-display text-base tracking-wider text-ivory">
              KD
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                Photo Selection
              </p>
              <p className="font-display text-lg tracking-[0.04em] text-ink">
                {BUSINESS.name}
              </p>
            </div>
          </div>

          <h1 className="mt-4 font-display text-3xl tracking-[0.03em] text-ink sm:text-4xl">
            Client Sign In
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-inkMuted sm:text-sm">
            Sign in with your studio credentials to review proofs and select photos for your album.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
            <div>
              <label
                htmlFor="client-username"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
              >
                Username or Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-inkMuted" />
                <input
                  id="client-username"
                  name="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="username"
                  className="w-full rounded-xl border border-ink/15 bg-ivory py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-inkMuted/60 focus:border-vermilion focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="client-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-inkMuted" />
                <input
                  id="client-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-ink/15 bg-ivory py-2.5 pl-10 pr-11 text-sm text-ink placeholder:text-inkMuted/60 focus:border-vermilion focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-inkMuted hover:text-ink"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 text-inkMuted">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-ink/25 accent-vermilion"
                />
                <span>Remember me</span>
              </label>

              <a
                href={buildWhatsAppUrl(
                  'Namaste Khushi Digital Studio! I need help with my Client Login / Photo Selection credentials.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-vermilion hover:underline"
              >
                Need login help?
              </a>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-vermilion">
                {error}
              </p>
            )}

            {notice && (
              <div className="rounded-xl border border-terracotta/25 bg-peachLight/45 p-3 text-xs leading-relaxed text-ink">
                <p>{notice}</p>
                <a
                  href={BUSINESS.customerPortals.photoSelection}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-vermilion hover:underline"
                >
                  <span>Open Live Photo Selection Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-ink py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-vermilion"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 space-y-2.5 border-t border-ink/10 pt-4">
            <a
              href={BUSINESS.customerPortals.photoSelection}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-ivory py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <span>Open Live Photo Selection Server</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center justify-center gap-4 text-[11px] font-medium">
              <Link to="/online-album" className="text-vermilion hover:underline">
                Have an Album PIN? →
              </Link>
              <span className="text-ink/25">|</span>
              <a
                href={buildWhatsAppUrl(
                  'Namaste Khushi Digital Studio! I have a question about Photo Selection.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-inkMuted hover:text-ink"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
