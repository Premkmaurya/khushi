import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { UtilityBar } from './UtilityBar';
import { MobileMenu } from './MobileMenu';

const NAV_LINKS = [
  { label: 'Stories', to: '/stories' },
  { label: 'Films', to: '/films' },
  { label: 'Services', to: '/services' },
  { label: 'Collections', to: '/collections' },
  { label: 'About', to: '/about' },
  { label: 'Print Shop', to: '/print-shop' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === '/';
  const isPrintShop = pathname === '/print-shop';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Krung-inspired sticky frosted-peach transition on scroll
  const navSurfaceClass = isPrintShop
    ? 'bg-stone/95 text-charcoal border-b border-ink/10 backdrop-blur-md'
    : isHome && !scrolled
      ? 'bg-transparent text-white border-b border-white/20'
      : 'bg-[#f7d9c6]/90 text-ink border-b border-ink/10 backdrop-blur-md shadow-sm';

  return (
    <header className="sticky top-0 z-40 w-full">
      <UtilityBar />
      <nav
        aria-label="Main Navigation"
        className={`transition-all duration-300 ${navSurfaceClass}`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1360px] items-center justify-between px-4 sm:px-6">
          {/* Refined Khushi Digital Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus-visible:rounded-md"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold tracking-wider transition-colors ${
                isHome && !scrolled && !isPrintShop
                  ? 'border-white/40 bg-white/10 text-white'
                  : 'border-ink/20 bg-ink text-ivory'
              }`}
            >
              KD
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold uppercase tracking-[0.12em] sm:text-xl">
                {BUSINESS.name}
              </span>
              <span
                className={`text-[9px] font-medium uppercase tracking-[0.26em] ${
                  isHome && !scrolled && !isPrintShop ? 'text-white/75' : 'text-inkMuted'
                }`}
              >
                Studio · Est. {BUSINESS.establishedYear}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? isHome && !scrolled && !isPrintShop
                        ? 'text-peach'
                        : 'text-vermilion'
                      : isHome && !scrolled && !isPrintShop
                        ? 'text-white/90 hover:text-white'
                        : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] ${
                        isHome && !scrolled && !isPrintShop ? 'bg-peach' : 'bg-vermilion'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to={isHome ? '#enquiry' : '/contact'}
              onClick={(e) => {
                if (isHome) {
                  const el = document.getElementById('enquiry');
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className={`hidden rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all sm:inline-flex ${
                isHome && !scrolled && !isPrintShop
                  ? 'bg-white text-ink hover:bg-peach'
                  : 'bg-ink text-white hover:bg-vermilion'
              }`}
            >
              Check Your Date
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isHome && !scrolled && !isPrintShop
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-ink/20 text-ink hover:bg-ink/5'
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={NAV_LINKS}
        currentPath={pathname}
      />
    </header>
  );
}
