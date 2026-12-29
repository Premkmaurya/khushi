import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, X, MapPin } from 'lucide-react';
import { WEDDING_FILMS, WeddingFilmItem } from '../../data/stories';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';
import { WhatsAppButton } from '../ui/WhatsAppButton';

export function WeddingFilms() {
  const [selectedFilm, setSelectedFilm] = useState<WeddingFilmItem | null>(null);
  const featured = WEDDING_FILMS[0];
  const others = WEDDING_FILMS.slice(1);

  return (
    <section data-nav-theme="dark" className="bg-[#1b1614] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-peach">
              Cinema & Storytelling
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Wedding Films Crafted to Be Relived
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Cinematic highlight reels, traditional documentation, and aerial drone cinematography. Real client films will replace these preview slots once supplied.
            </p>
          </div>
          <Link
            to="/films"
            className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-ink"
          >
            Explore All Films
          </Link>
        </div>

        {/* Featured Film Stage */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => setSelectedFilm(featured)}
            className="group relative overflow-hidden rounded-2xl border border-white/15 text-left lg:col-span-8"
          >
            <div className="aspect-[16/9]">
              <PlaceholderFrame
                label={featured.thumbnailSlotLabel}
                sublabel={featured.category}
                src={featured.thumbnailSrc}
                showTempBadge
                variant="dark"
                mediaType="film"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6">
              <div className="flex justify-end">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-vermilion group-hover:border-vermilion">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peach">
                  Featured Film · {featured.locationPlaceholder}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {featured.titlePlaceholder}
                </h3>
              </div>
            </div>
          </button>

          {/* Film Thumbnails Stack */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {others.map((film) => (
              <button
                key={film.id}
                type="button"
                onClick={() => setSelectedFilm(film)}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:border-peach/50 hover:bg-white/10"
              >
                <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl">
                  <PlaceholderFrame
                    label={film.category}
                    sublabel="Film"
                    src={film.thumbnailSrc}
                    variant="dark"
                    mediaType="film"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-4 w-4 fill-white text-white" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-peach">
                    {film.category}
                  </p>
                  <p className="mt-1 truncate font-serif text-lg font-medium text-white">
                    {film.titlePlaceholder}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-white/60">
                    <MapPin className="h-3 w-3" />
                    <span>{film.locationPlaceholder}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Film Preview Modal */}
      {selectedFilm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedFilm.titlePlaceholder}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#1b1614] p-6 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedFilm(null)}
              aria-label="Close film preview"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peach">
              {selectedFilm.category} · {selectedFilm.locationPlaceholder}
            </p>
            <h3 className="mt-1 pr-10 font-serif text-2xl font-semibold">
              {selectedFilm.titlePlaceholder}
            </h3>

            <div className="mt-4 aspect-video overflow-hidden rounded-xl border border-white/10">
              <PlaceholderFrame
                label="Wedding Film Player Slot"
                sublabel="Supply verified client video or YouTube URL"
                variant="dark"
                mediaType="film"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-white/65">
                No stock or invented footage is used. Supply client video to enable playback.
              </p>
              <WhatsAppButton
                label="Request Film Samples on WhatsApp"
                message={`Namaste Khushi Digital Studio! Please share sample wedding films (${selectedFilm.category}).`}
                variant="peach"
                size="sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
