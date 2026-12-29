import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';

export function FounderSection() {
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-ink/10 shadow-md">
              <PlaceholderFrame
                label={BUSINESS.founder.portraitLabel}
                sublabel={`Founder · Since ${BUSINESS.establishedYear}`}
                src={BUSINESS.founder.portraitSrc}
                showTempBadge
                variant="editorial"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
              Meet the Founder
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              {BUSINESS.founder.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-inkMuted">
              {BUSINESS.founder.role} · {BUSINESS.legalName}
            </p>

            <div className="mt-6 rounded-2xl border border-dashed border-ink/25 bg-white p-6">
              <p className="text-sm leading-relaxed text-inkMuted">
                {BUSINESS.founder.bioPlaceholder}
              </p>
              <p className="mt-3 font-script text-3xl text-vermilion">
                {BUSINESS.founder.name}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-vermilion"
              >
                About Our Studio
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-ink/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink/5"
              >
                Visit Panipat Studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
