import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CollectionsPreview } from '../components/sections/CollectionsPreview';
import { EnquirySection } from '../components/sections/EnquirySection';

export default function Collections() {
  useDocumentTitle(
    'Wedding Photography Packages & Collections | Khushi Digital Panipat',
    'Explore Silver, Gold, and Royal wedding photography collections and custom packages from Khushi Digital Studio, Panipat.',
  );

  return (
    <main>
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Packages & Investment
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Collections
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg">
            Silver, Gold, and Royal collections with transparent payment milestones. Provisional pricing is marked for pre-launch confirmation.
          </p>
        </div>
      </section>
      <CollectionsPreview />
      <EnquirySection />
    </main>
  );
}
