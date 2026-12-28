import { Clock, ExternalLink, Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BUSINESS } from '../data/business';
import { EnquirySection } from '../components/sections/EnquirySection';

export default function Contact() {
  useDocumentTitle(
    'Contact Khushi Digital Studio | Panipat, Haryana',
    'Visit Khushi Digital Studio near Sanjay Chowk, Jatal Road, Panipat, Haryana 132103 or message +91 98965-78345 on WhatsApp.',
  );

  return (
    <main className="bg-ivory">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Get in Touch
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Visit or Message Our Studio
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg">
            Serving {BUSINESS.location.serviceAreas}.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-vermilion" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-ink">Studio Address</h2>
                  <p className="mt-1 text-sm text-inkMuted">{BUSINESS.location.fullAddress}</p>
                  <a
                    href={BUSINESS.location.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-vermilion hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ink/10 pt-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-vermilion" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-ink">Phone & WhatsApp</h2>
                  <a
                    href={BUSINESS.contact.phoneHref}
                    className="mt-1 block text-sm font-medium text-ink hover:text-vermilion"
                  >
                    {BUSINESS.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ink/10 pt-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-vermilion" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-ink">Email</h2>
                  <a
                    href={`mailto:${BUSINESS.contact.email}`}
                    className="mt-1 block text-sm font-medium text-ink hover:text-vermilion"
                  >
                    {BUSINESS.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ink/10 pt-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-vermilion" />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-ink">Opening Hours</h2>
                  <p className="mt-1 text-sm text-inkMuted">
                    {BUSINESS.location.openingHoursPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-ink/10 pt-5">
                <a
                  href={BUSINESS.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-vermilion hover:text-vermilion"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-vermilion hover:text-vermilion"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink hover:border-vermilion hover:text-vermilion"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white lg:col-span-7">
              <iframe
                title="Khushi Digital Studio Location Map"
                src={BUSINESS.location.mapsEmbedUrl}
                className="h-[380px] w-full border-0 lg:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
    </main>
  );
}
