import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { StoryCategory, WEDDING_STORIES, WeddingStory } from '../data/stories';
import { PlaceholderFrame } from '../components/ui/PlaceholderFrame';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';

const CATEGORIES: Array<'All' | StoryCategory> = [
  'All',
  'Pre-Wedding',
  'Weddings',
  'Post-Wedding',
  'Celebrations',
];

export default function Stories() {
  useDocumentTitle(
    'Wedding Stories & Portfolio | Khushi Digital Panipat',
    'Explore pre-wedding, wedding, post-wedding, and celebration photography stories by Khushi Digital Studio in Panipat, Haryana.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as 'All' | StoryCategory) || 'All';
  const [activeCategory, setActiveCategory] = useState<'All' | StoryCategory>(
    CATEGORIES.includes(initialCat) ? initialCat : 'All',
  );
  const [selectedStory, setSelectedStory] = useState<WeddingStory | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return WEDDING_STORIES;
    return WEDDING_STORIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectCategory = (cat: 'All' | StoryCategory) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <main className="bg-ivory pb-20 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        {/* Archform-inspired editorial header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Editorial Portfolio
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Wedding Stories
          </h1>
          <p className="mt-4 text-base leading-relaxed text-inkMuted sm:text-lg">
            Curated photography chapters across Panipat, Haryana, and Delhi NCR. Couple names, venues, and photographs are clearly marked as placeholders until verified client galleries are supplied.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => selectCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-ink text-white'
                    : 'border border-ink/15 bg-white text-ink hover:bg-peachLight/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setSelectedStory(story)}
              className="group overflow-hidden rounded-2xl border border-ink/10 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <PlaceholderFrame
                  label={story.photoSlotLabel}
                  sublabel={`${story.category} · ${story.year}`}
                  src={story.imageSrc}
                  showTempBadge
                  variant="editorial"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {story.category}
                </p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-ink">
                  {story.couplePlaceholder}
                </h2>
                <p className="mt-1 text-xs text-inkMuted">
                  {story.venuePlaceholder} · {story.locationPlaceholder}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Story Detail Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedStory.couplePlaceholder}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedStory(null)}
              aria-label="Close story modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-ink/5"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
              {selectedStory.category} · {selectedStory.locationPlaceholder}
            </p>
            <h2 className="mt-1 pr-10 font-serif text-3xl font-semibold text-ink">
              {selectedStory.couplePlaceholder}
            </h2>
            <p className="mt-1 text-xs text-inkMuted">
              {selectedStory.venuePlaceholder} · {selectedStory.year}
            </p>

            <div className="mt-5 aspect-[16/10] overflow-hidden rounded-xl border border-ink/10">
              <PlaceholderFrame
                label={selectedStory.photoSlotLabel}
                sublabel="Full Gallery Slot"
                src={selectedStory.imageSrc}
                showTempBadge
                variant="warm"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-inkMuted">
              {selectedStory.summaryPlaceholder}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
              <WhatsAppButton
                label="Enquire Similar Coverage"
                message={`Namaste Khushi Digital Studio! I liked the ${selectedStory.category} story style and would like to enquire about wedding coverage.`}
                variant="primary"
                size="sm"
              />
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="rounded-full border border-ink/20 px-5 py-2 text-xs font-semibold text-ink hover:bg-ink/5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
