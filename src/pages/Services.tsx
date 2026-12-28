import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SERVICES, ServiceCategory } from '../data/services';
import { PlaceholderFrame } from '../components/ui/PlaceholderFrame';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';

const CATEGORY_ORDER: ServiceCategory[] = [
  'Photography',
  'Videography & Films',
  'Albums & Delivery',
  'Special Occasions',
];

export default function Services() {
  useDocumentTitle(
    'Photography & Videography Services | Khushi Digital Panipat',
    'Pre-wedding, wedding, candid, traditional videography, cinematic films, drone filming, album designing, birthday, and religious function photography in Panipat.',
  );

  return (
    <main className="bg-ivory pb-20 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
            Complete Studio Capabilities
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Our Services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-inkMuted sm:text-lg">
            Every discipline under one studio roof in Panipat — designed around calm, attentive storytelling.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {CATEGORY_ORDER.map((category) => {
            const group = SERVICES.filter((s) => s.category === category);
            return (
              <section key={category}>
                <div className="mb-6 flex items-baseline justify-between border-b border-ink/10 pb-3">
                  <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                    {category}
                  </h2>
                  <span className="text-xs font-medium text-inkMuted">
                    {group.length} {group.length === 1 ? 'Service' : 'Services'}
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.map((service) => (
                    <article
                      key={service.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <PlaceholderFrame
                          label={service.photoSlotLabel}
                          sublabel={service.category}
                          src={service.imageSrc}
                          showTempBadge
                          variant="warm"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-ink">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                            {service.shortDescription}
                          </p>
                        </div>
                        <div className="mt-5">
                          <WhatsAppButton
                            label="Enquire Service"
                            message={`Namaste Khushi Digital Studio! I would like to know more about ${service.title}.`}
                            variant="outline"
                            size="sm"
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
