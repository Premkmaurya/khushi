import { Link } from 'react-router-dom';
import { ExternalLink, Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { BUSINESS } from '../../data/business';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-[#141110] text-[#ede7e3]">
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl font-bold uppercase tracking-[0.08em] text-white">
                {BUSINESS.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              {BUSINESS.subTagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs text-peach">
              <span>Est. {BUSINESS.establishedYear}</span>
              <span>·</span>
              <span>Free 5-Year Online Album</span>
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khushi Digital on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-peach hover:text-peach"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khushi Digital on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-peach hover:text-peach"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khushi Digital on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-peach hover:text-peach"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><Link to="/stories" className="hover:text-white">Stories & Portfolio</Link></li>
              <li><Link to="/films" className="hover:text-white">Wedding Films</Link></li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/collections" className="hover:text-white">Collections</Link></li>
              <li><Link to="/print-shop" className="hover:text-white">Print Shop</Link></li>
              <li><Link to="/about" className="hover:text-white">About Studio</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Client Portals */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">
              Client Access
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={BUSINESS.customerPortals.onlineAlbum}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  Online Album <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.customerPortals.photoSelection}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  Photo Selection <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.customerPortals.clientLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  Client Login <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-peach">
              Studio Address
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" />
                <a
                  href={BUSINESS.location.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {BUSINESS.location.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-peach" />
                <a href={BUSINESS.contact.phoneHref} className="hover:text-white">
                  {BUSINESS.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-peach" />
                <a href={`mailto:${BUSINESS.contact.email}`} className="hover:text-white">
                  {BUSINESS.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS.legalName}. Founded by {BUSINESS.founder.name} in Panipat, Haryana.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/collections" className="hover:text-white/80">
              Payment & Booking Terms
            </Link>
            <span>·</span>
            <span>Provisional demo figures & placeholders marked for pre-launch review</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
