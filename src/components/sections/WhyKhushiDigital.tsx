import { BUSINESS } from '../../data/business';
import { SectionHeading } from '../ui/SectionHeading';

const PILLARS = [
  {
    number: '01',
    title: `Established in ${BUSINESS.establishedYear}`,
    body: 'Over two decades of photographing Panipat and regional weddings with consistency, warmth, and respect for family traditions.',
  },
  {
    number: '02',
    title: 'Founder-Led Studio',
    body: `Guided personally by ${BUSINESS.founder.name}, ensuring every wedding receives dedicated creative oversight from booking to final album.`,
  },
  {
    number: '03',
    title: 'Free Five-Year Online Album',
    body: 'Your memories remain safely accessible online for five full years at no extra cost — easy to share with relatives anywhere.',
  },
  {
    number: '04',
    title: 'Custom Packages & Full Suite',
    body: 'Photography, cinematic films, drone coverage, album designing, and custom keepsakes unified under one studio roof.',
  },
];

export function WhyKhushiDigital() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Why Khushi Digital"
              title="Two Decades of Trust, Crafted Around Your Family"
              subtitle="We combine editorial artistry with reliable, founder-led service so you can stay present in every moment."
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-ink/10 bg-ivory p-6"
              >
                <span className="font-serif text-2xl font-semibold text-vermilion">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
