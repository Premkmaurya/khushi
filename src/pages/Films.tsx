import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { WeddingFilms } from '../components/sections/WeddingFilms';
import { EnquirySection } from '../components/sections/EnquirySection';

export default function Films() {
  useDocumentTitle(
    'Wedding Films & Cinematography | Khushi Digital Panipat',
    'Cinematic wedding films, highlight reels, traditional videography, and drone filming by Khushi Digital Studio in Panipat, Haryana.',
  );

  return (
    <main>
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Motion & Cinema
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Wedding Films
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg">
            From intimate pre-wedding reels to multi-day cinematic wedding films and aerial drone perspectives.
          </p>
        </div>
      </section>
      <WeddingFilms />
      <EnquirySection />
    </main>
  );
}
