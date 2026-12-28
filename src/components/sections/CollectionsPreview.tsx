import { Link } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { COLLECTIONS, PAYMENT_TERMS } from '../../data/collections';
import { SectionHeading } from '../ui/SectionHeading';
import { WhatsAppButton } from '../ui/WhatsAppButton';

export function CollectionsPreview() {
  return (
    <section className="bg-peachLight/35 py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Wedding Collections"
          title="Transparent Starting Packages"
          subtitle="Three thoughtfully structured tiers, plus custom multi-day packages tailored to your celebration."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {COLLECTIONS.map((pkg) => {
            const isRoyal = pkg.id === 'royal';
            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isRoyal
                    ? 'border-vermilion/30 bg-[#1c1614] text-white'
                    : 'border-ink/10 bg-white text-ink'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                        isRoyal ? 'text-peach' : 'text-terracotta'
                      }`}
                    >
                      Collection
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        isRoyal
                          ? 'bg-white/10 text-peach'
                          : 'bg-peachLight text-ink'
                      }`}
                    >
                      Provisional
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl font-semibold">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 font-serif text-4xl font-semibold tracking-tight">
                    {pkg.priceDisplay}
                  </p>
                  <p
                    className={`mt-2 text-sm ${
                      isRoyal ? 'text-white/75' : 'text-inkMuted'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <div
                    className={`my-6 h-px ${
                      isRoyal ? 'bg-white/15' : 'bg-ink/10'
                    }`}
                  />

                  <ul className="space-y-3 text-sm">
                    {pkg.inclusionsPlaceholder.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isRoyal ? 'text-peach' : 'text-vermilion'
                          }`}
                        />
                        <span className={isRoyal ? 'text-white/85' : 'text-ink/85'}>
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <WhatsAppButton
                    label={`Enquire ${pkg.name}`}
                    message={`Namaste Khushi Digital Studio! I am interested in the ${pkg.name} Collection (${pkg.priceDisplay} provisional). Please share verified inclusions and availability.`}
                    variant={isRoyal ? 'peach' : 'dark'}
                    size="md"
                    className="w-full"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Terms & Custom Package Strip */}
        <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Booking & Payment Terms
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                {PAYMENT_TERMS.milestones.map((m) => (
                  <div key={m.label} className="rounded-xl bg-ivory p-3.5">
                    <p className="font-serif text-lg font-semibold text-ink">{m.label}</p>
                    <p className="mt-0.5 text-xs text-inkMuted">{m.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-inkMuted">
                <Info className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                <span>{PAYMENT_TERMS.fullAdvanceDiscount}</span>
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 border-t border-ink/10 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <p className="font-serif text-xl font-semibold text-ink">
                Need a Custom Package?
              </p>
              <p className="text-xs leading-relaxed text-inkMuted">
                Planning multiple ceremonies or a destination wedding? We tailor packages to your schedule.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <WhatsAppButton
                  label="Custom Package Enquiry"
                  message="Namaste Khushi Digital Studio! I would like to discuss a custom wedding photography package."
                  variant="primary"
                  size="sm"
                />
                <Link
                  to="/collections"
                  className="inline-flex items-center rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink hover:bg-ink/5"
                >
                  Full Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
