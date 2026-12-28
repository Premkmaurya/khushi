import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Phone, X } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { WhatsAppButton } from '../ui/WhatsAppButton';

interface NavLinkItem {
  label: string;
  to: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  currentPath: string;
}

export function MobileMenu({ isOpen, onClose, links, currentPath }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Archform-inspired blurred backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Archform-inspired slide-over drawer */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[24rem] flex-col justify-between bg-ivory p-6 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between border-b border-ink/10 pb-5">
            <div>
              <p className="font-serif text-lg font-bold uppercase tracking-[0.12em] text-ink">
                {BUSINESS.name}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-inkMuted">
                Est. {BUSINESS.establishedYear} · Panipat
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink/5"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            {links.map((item, idx) => {
              const active = currentPath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  style={{ transitionDelay: isOpen ? `${idx * 45}ms` : '0ms' }}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-serif text-xl font-medium uppercase tracking-[0.1em] transition-all duration-300 ${
                    isOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  } ${
                    active
                      ? 'bg-peachLight/70 text-vermilion'
                      : 'text-ink hover:bg-ink/5 hover:text-inkMuted'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.to === '/print-shop' && (
                    <span className="rounded-full bg-vermilion px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-white">
                      Shop
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-ink/10 pt-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-inkMuted">
            <a
              href={BUSINESS.customerPortals.onlineAlbum}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              Online Album <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={BUSINESS.customerPortals.photoSelection}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink"
            >
              Photo Selection <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <WhatsAppButton
              label="Check Your Date"
              variant="primary"
              size="md"
              className="w-full"
              onClick={onClose}
            />
            <a
              href={BUSINESS.contact.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/20 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
            >
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
