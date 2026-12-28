import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BUSINESS } from '../data/business';
import { FounderSection } from '../components/sections/FounderSection';
import { WhyKhushiDigital } from '../components/sections/WhyKhushiDigital';
import { TrustBar } from '../components/sections/TrustBar';

export default function About() {
  useDocumentTitle(
    'About Khushi Digital Studio | Founded 2004 in Panipat',
    'Learn about Khushi Digital Studio, established in 2004 by Mr. Pyare Lal in Panipat, Haryana, and our free five-year online album access.',
  );

  return (
    <main>
      <section className="bg-ivory py-12 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Est. {BUSINESS.establishedYear} · Panipat, Haryana
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Preserving Family Celebrations With Grace Since {BUSINESS.establishedYear}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg">
            {BUSINESS.subTagline} Every wedding we photograph includes complimentary five-year online album access so families can revisit and share their memories effortlessly.
          </p>
        </div>
      </section>

      <TrustBar />
      <FounderSection />
      <WhyKhushiDigital />
    </main>
  );
}
