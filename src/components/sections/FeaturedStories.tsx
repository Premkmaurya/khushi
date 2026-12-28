import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WEDDING_STORIES } from '../../data/stories';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';
import { SectionHeading } from '../ui/SectionHeading';

export function FeaturedStories() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="overflow-hidden bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured Stories"
            title="Curated Wedding Galleries"
            subtitle="Drag or scroll through our wedding stories. Couple names and venues are marked as placeholders until verified client galleries are supplied."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll stories left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll stories right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/stories"
              className="ml-2 rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              All Stories
            </Link>
          </div>
        </div>
      </div>

      {/* Archform-inspired Curved Horizontal Gallery with Top & Bottom Concave SVG Masks */}
      <div className="relative mt-10">
        {/* Top Concave Lens Mask */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 w-full sm:h-16"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,10 Q720,95 0,10 Z" fill="#fcfaf7" />
        </svg>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className={`kd-no-scrollbar flex gap-4 overflow-x-auto px-4 py-8 sm:gap-5 sm:px-8 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {WEDDING_STORIES.map((story) => (
            <article
              key={story.id}
              className="group relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-white sm:w-[310px]"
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
              <div className="p-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {story.category}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-ink">
                  {story.couplePlaceholder}
                </h3>
                <p className="mt-0.5 text-xs text-inkMuted">
                  {story.venuePlaceholder} · {story.locationPlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Concave Lens Mask */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 w-full sm:h-16"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,100 L1440,100 L1440,90 Q720,5 0,90 Z" fill="#fcfaf7" />
        </svg>
      </div>
    </section>
  );
}
