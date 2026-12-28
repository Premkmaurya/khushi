import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Hero } from '../components/sections/Hero';
import { TrustBar } from '../components/sections/TrustBar';
import { CeremonyPanels } from '../components/sections/CeremonyPanels';
import { FeaturedStories } from '../components/sections/FeaturedStories';
import { WeddingFilms } from '../components/sections/WeddingFilms';
import { CollectionsPreview } from '../components/sections/CollectionsPreview';
import { WhyKhushiDigital } from '../components/sections/WhyKhushiDigital';
import { Testimonials } from '../components/sections/Testimonials';
import { FounderSection } from '../components/sections/FounderSection';
import { EnquirySection } from '../components/sections/EnquirySection';

export default function Home() {
  useDocumentTitle(
    'Khushi Digital | Wedding Photographer in Panipat, Haryana',
    'Khushi Digital Studio — Wedding photography, candid storytelling, cinematic wedding films, and custom photo keepsakes in Panipat, Haryana. Established 2004 by Mr. Pyare Lal.',
  );

  return (
    <main>
      <Hero />
      <TrustBar />
      <CeremonyPanels />
      <FeaturedStories />
      <WeddingFilms />
      <CollectionsPreview />
      <WhyKhushiDigital />
      <Testimonials />
      <FounderSection />
      <EnquirySection />
    </main>
  );
}
