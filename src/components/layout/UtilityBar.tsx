import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS } from '../../data/business';

export function UtilityBar() {
  return (
    <div className="border-b border-ink/10 bg-ink text-[11px] text-white/85">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium tracking-wide text-white">Panipat, Haryana</span>
          <span aria-hidden="true" className="text-white/35">·</span>
          <span>Since {BUSINESS.establishedYear}</span>
          <span aria-hidden="true" className="hidden text-white/35 sm:inline">·</span>
          <span className="hidden items-center gap-1 sm:inline-flex">
            <Star className="h-3 w-3 fill-[#f7c325] text-[#f7c325]" />
            <span>
              {BUSINESS.trust.googleRating}/5 ({BUSINESS.trust.googleReviewCount} Google reviews*)
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={BUSINESS.customerPortals.clientLogin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-peach"
          >
            <span>Client Login</span>
          </a>
          <span aria-hidden="true" className="text-white/30">|</span>
          <a
            href={BUSINESS.customerPortals.onlineAlbum}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-peach transition-colors hover:text-white"
          >
            <span>Online Album</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
