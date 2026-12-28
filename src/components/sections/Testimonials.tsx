import { useEffect, useRef } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import { gsap } from '../../animations/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BUSINESS } from '../../data/business';
import { TESTIMONIALS } from '../../data/testimonials';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';
import { SectionHeading } from '../ui/SectionHeading';

const CARD_GRADIENTS = {
  maroon: 'bg-[radial-gradient(circle_at_22%_18%,rgb(176,64,18),rgb(46,13,4)_86%)]',
  saffron: 'bg-[linear-gradient(48deg,rgb(236,96,28)_0%,rgb(250,150,56)_100%)]',
  umber: 'bg-[radial-gradient(circle_at_25%_20%,rgb(132,52,22),rgb(24,9,5)_88%)]',
};

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.kd-elo-card', {
        clipPath: 'inset(0% 0% 100% 0%)',
        y: 24,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#fdfdfd] py-16 sm:py-24"
    >
      {/* Elo-inspired soft radial grey ambient field behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[420px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,#ebebeb_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6">
        <SectionHeading
          eyebrow={`Rated ${BUSINESS.trust.googleRating} / 5 on Google (${BUSINESS.trust.googleReviewCount} Reviews*)`}
          title="Stories & Trust Built Over Generations"
          subtitle="Editorial client highlights inspired by real studio milestones. Replace placeholders with verified Google reviews before launch."
        />

        {/* Elo One Results 3-column warm gradient card grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => {
            const Icon = idx === 0 ? Heart : idx === 1 ? Star : Sparkles;
            return (
              <article
                key={item.id}
                className={`kd-elo-card relative flex flex-col justify-between overflow-hidden rounded-[22px] p-6 text-white shadow-lg ${CARD_GRADIENTS[item.gradientVariant]}`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10">
                      <Icon className="h-4 w-4 text-white" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold leading-tight">
                        {item.reviewerPlaceholder}
                      </h3>
                      <p className="text-[11px] text-white/80">
                        {item.ceremonyType} · {item.locationPlaceholder}
                      </p>
                    </div>
                  </div>

                  {/* 2-Column Highlight Split with vertical divider */}
                  <div className="mt-6 grid grid-cols-2 items-center border-y border-white/20 py-4">
                    <div className="pr-3">
                      <p className="font-serif text-2xl font-semibold">
                        {item.highlightLeftValue}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/80">
                        {item.highlightLeftLabel}
                      </p>
                    </div>
                    <div className="border-l border-white/35 pl-4">
                      <p className="font-serif text-2xl font-semibold">
                        {item.highlightRightValue}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/80">
                        {item.highlightRightLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-white/90">
                    {item.quotePlaceholder}
                  </p>
                </div>

                {/* Elo-inspired 3 layered translucent glass tabs peeking above bottom photo */}
                <div className="mt-6">
                  <div className="mx-6 h-1.5 rounded-t-lg bg-white/20" />
                  <div className="mx-3 h-1.5 rounded-t-lg bg-white/30" />
                  <div className="mx-1.5 h-1.5 rounded-t-lg bg-white/50" />
                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/25 bg-black/20">
                    <PlaceholderFrame
                      label={item.photoSlotLabel}
                      sublabel="Client Story Frame"
                      src={item.imageSrc}
                      showTempBadge
                      variant="warm"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
