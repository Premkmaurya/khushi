import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../../animations/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';
import { SectionHeading } from '../ui/SectionHeading';

const EXPERIENCES = [
  {
    id: 'pre-wedding',
    category: '01 · Pre-Wedding',
    title: 'Intimate Couple Stories',
    description:
      'Unrushed outdoor and heritage sessions designed around your comfort, style, and natural chemistry.',
    to: '/stories?category=Pre-Wedding',
    slotLabel: 'Pre-Wedding Triptych Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
    variant: 'peach' as const,
  },
  {
    id: 'wedding',
    category: '02 · Wedding',
    title: 'Sacred Rituals & Emotion',
    description:
      'From haldi and sangeet to pheras and vidaai, every fleeting expression preserved with documentary grace.',
    to: '/stories?category=Weddings',
    slotLabel: 'Wedding Triptych Frame — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
    variant: 'warm' as const,
  },
  {
    id: 'films',
    category: '03 · Wedding Films',
    title: 'Cinematic Motion',
    description:
      'Atmospheric wedding films and teasers woven from real vows, ambient music, and unscripted joy.',
    to: '/films',
    slotLabel: 'Wedding Film Still — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
    variant: 'dark' as const,
    mediaType: 'film' as const,
  },
];

export function CeremonyPanels() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.kd-triptych-card', {
        y: 28,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Three Wedding Experiences"
          title="Crafted for Every Chapter of Your Celebration"
          subtitle="Inspired by editorial portraiture and architectural stillness — adapted for Indian weddings in Panipat and beyond."
        />

        {/* Archform-inspired architectural triptych */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {EXPERIENCES.map((exp) => (
            <Link
              key={exp.id}
              to={exp.to}
              className="kd-triptych-card group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <PlaceholderFrame
                  label={exp.slotLabel}
                  sublabel={exp.category}
                  src={exp.imageSrc}
                  showTempBadge
                  variant={exp.variant}
                  mediaType={exp.mediaType || 'photo'}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                    {exp.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkMuted">
                    {exp.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-vermilion">
                  <span>Explore</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
