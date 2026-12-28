import { Award, Cloud, MapPin, Star } from 'lucide-react';
import { BUSINESS } from '../../data/business';

export function TrustBar() {
  const items = [
    {
      icon: Award,
      title: `Since ${BUSINESS.establishedYear}`,
      detail: 'Two decades of wedding craft',
    },
    {
      icon: Star,
      title: `${BUSINESS.trust.googleRating} / 5 Google Rating`,
      detail: `From ${BUSINESS.trust.googleReviewCount} reviews (verify before launch)`,
    },
    {
      icon: Cloud,
      title: 'Free 5-Year Online Album',
      detail: 'Complimentary cloud access for families',
    },
    {
      icon: MapPin,
      title: 'Panipat & Destination',
      detail: 'Serving Haryana, Delhi NCR & beyond',
    },
  ];

  return (
    <section aria-label="Studio Trust Highlights" className="border-y border-ink/10 bg-white">
      <div className="mx-auto grid max-w-[1360px] gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-peachLight text-vermilion">
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-inkMuted">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
