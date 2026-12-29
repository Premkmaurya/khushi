import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Sparkles } from 'lucide-react';
import { gsap } from '../../animations/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BUSINESS } from '../../data/business';
import { buildQuickAvailabilityUrl } from '../../lib/whatsapp';
import { PlaceholderFrame } from '../ui/PlaceholderFrame';
import { WhatsAppButton } from '../ui/WhatsAppButton';

interface HeroChapter {
  id: string;
  label: string;
  headlineStart: string;
  headlineEmphasis: string;
  caption: string;
  slotLabel: string;
  imageSrc: string;
}

const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: 'wedding',
    label: 'Wedding Day',
    headlineStart: 'Every celebration deserves to be',
    headlineEmphasis: 'remembered.',
    caption: 'Sacred rituals, family blessings & timeless portraits',
    slotLabel: 'Hero Wedding Frame — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
  },
  {
    id: 'pre-wedding',
    label: 'Pre-Wedding',
    headlineStart: 'Two hearts, one timeless',
    headlineEmphasis: 'story.',
    caption: 'Editorial couple storytelling in golden-hour light',
    slotLabel: 'Hero Pre-Wedding Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
  },
  {
    id: 'films',
    label: 'Wedding Films',
    headlineStart: 'Relive every emotion in',
    headlineEmphasis: 'motion.',
    caption: 'Cinematic motion crafted to be relived for decades',
    slotLabel: 'Hero Film Still — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
  },
];

const HERO_AUTO_ROTATE_MS = 3200;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ceremonyType, setCeremonyType] = useState('Wedding Photography & Film');
  const [weddingDate, setWeddingDate] = useState('');
  const [cityVenue, setCityVenue] = useState('Panipat, Haryana');
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const activeChapter = HERO_CHAPTERS[activeIndex];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, HERO_AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.kd-hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Cinematic slow masked upward text reveal on initial load and every chapter change
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kd-hero-word',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
      gsap.fromTo(
        '.kd-hero-chapter-meta',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.22,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      );
    }, heroRef);
    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildQuickAvailabilityUrl(ceremonyType, weddingDate, cityVenue);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={heroRef} className="relative bg-ivory pb-12 sm:pb-16">
      {/* Krung-inspired full-bleed golden-hour stage */}
      <div
        data-nav-theme="dark"
        className="relative -mt-[71px] min-h-[86svh] overflow-hidden bg-[#1e1512] pt-[108px] pb-28 sm:pb-32"
      >
        {/* Background photography slot — smooth 2s crossfade */}
        <div className="absolute inset-0">
          {HERO_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={chapter.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive ? 'opacity-90 scale-100' : 'pointer-events-none opacity-0 scale-105'
                }`}
              >
                <PlaceholderFrame
                  label={chapter.slotLabel}
                  sublabel={`Chapter 0${idx + 1} · ${chapter.label}`}
                  src={chapter.imageSrc}
                  variant="dark"
                  eager
                  hideCenterLabel
                  className="h-full w-full"
                />
              </div>
            );
          })}
          {/* Controlled editorial scrim — keeps photography clear while ensuring crisp text contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140e0c]/85 via-[#140e0c]/55 to-[#140e0c]/30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140e0c]/80 via-transparent to-[#140e0c]/55" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-10 px-4 pt-6 sm:px-6 lg:grid-cols-12 lg:pt-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="kd-hero-reveal inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-peach backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" />
              <span>Panipat, Haryana · Est. {BUSINESS.establishedYear}</span>
            </div>

            <h1
              key={activeChapter.id}
              className="mt-6 font-display text-5xl font-normal leading-[0.98] tracking-[0.03em] text-white sm:text-7xl lg:text-[5.25rem]"
            >
              {activeChapter.headlineStart.split(' ').map((word, idx) => (
                <span
                  key={`${activeChapter.id}-w-${idx}`}
                  className="mr-[0.22em] inline-block overflow-hidden align-bottom"
                >
                  <span className="kd-hero-word inline-block">{word}</span>
                </span>
              ))}
              <span className="inline-block overflow-hidden align-bottom">
                <span className="kd-hero-word font-script block text-6xl font-normal leading-[0.9] tracking-normal text-peach sm:inline-block sm:text-7xl lg:text-[5.75rem]">
                  {activeChapter.headlineEmphasis}
                </span>
              </span>
            </h1>

            {/* Krung-inspired vertical bar + active chapter caption */}
            <div className="kd-hero-reveal mt-6 flex items-start gap-4 border-l-2 border-peach pl-4">
              <div>
                <p className="kd-hero-chapter-meta text-xs font-semibold uppercase tracking-[0.2em] text-peach">
                  {activeChapter.label}
                </p>
                <p className="mt-1 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  {BUSINESS.subTagline}
                </p>
              </div>
            </div>

            <div className="kd-hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="peach"
                size="lg"
              />
              <Link
                to="/stories"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink"
              >
                <span>View Stories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Krung-inspired Concentric Orbital Ring & Circular Chapter Thumbnails */}
          <div className="kd-hero-reveal relative flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[340px] sm:w-[340px]">
              {/* Outer concentric orbital rings */}
              <div className="pointer-events-none absolute inset-0 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-peach/35" />

              {/* Center active circular frame — smooth 2s crossfade */}
              <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-peach/70 shadow-2xl sm:h-56 sm:w-56">
                {HERO_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={chapter.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-1000 ease-out ${
                        isActive ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-105'
                      }`}
                    >
                      <PlaceholderFrame
                        label={chapter.label}
                        sublabel="Featured Chapter"
                        src={chapter.imageSrc}
                        variant="peach"
                        eager
                      />
                    </div>
                  );
                })}
              </div>

              {/* 3 Orbital Chapter Selector Thumbnails */}
              {HERO_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                const posClasses =
                  idx === 0
                    ? 'top-1 left-1/2 -translate-x-1/2'
                    : idx === 1
                      ? 'bottom-5 left-2'
                      : 'bottom-5 right-2';
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${chapter.label} hero chapter`}
                    aria-pressed={isActive}
                    className={`group absolute ${posClasses} flex items-center gap-2 rounded-full border p-1 transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-peach bg-white text-ink shadow-lg'
                        : 'border-white/35 bg-black/55 text-white backdrop-blur-sm hover:border-peach'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                        isActive ? 'bg-vermilion text-white' : 'bg-white/15 text-white'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="pr-2.5 text-[11px] font-semibold uppercase tracking-wider">
                      {chapter.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-center text-xs text-white/70">
              {activeChapter.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Krung-inspired Overlapping Floating Availability Pill */}
      <div className="relative z-20 mx-auto -mt-14 max-w-[1140px] px-4 sm:px-6">
        <form
          onSubmit={handleQuickCheck}
          className="grid gap-3 rounded-[26px] border border-ink/10 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-4 lg:p-5"
        >
          <div className="lg:col-span-4">
            <label
              htmlFor="hero-ceremony"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
            >
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              <span>Celebration Type</span>
            </label>
            <select
              id="hero-ceremony"
              value={ceremonyType}
              onChange={(e) => setCeremonyType(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm font-semibold text-ink focus:outline-none"
            >
              <option>Wedding Photography & Film</option>
              <option>Pre-Wedding Shoot</option>
              <option>Full Multi-Day Wedding</option>
              <option>Birthday / Family Function</option>
              <option>Religious Ceremony</option>
            </select>
          </div>

          <div className="border-ink/10 lg:col-span-3 lg:border-l lg:pl-4">
            <label
              htmlFor="hero-date"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
            >
              <Calendar className="h-3.5 w-3.5 text-terracotta" />
              <span>Event Date</span>
            </label>
            <input
              id="hero-date"
              type="date"
              value={weddingDate}
              onChange={(e) => setWeddingDate(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm font-semibold text-ink focus:outline-none"
            />
          </div>

          <div className="border-ink/10 lg:col-span-3 lg:border-l lg:pl-4">
            <label
              htmlFor="hero-city"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-inkMuted"
            >
              <MapPin className="h-3.5 w-3.5 text-terracotta" />
              <span>City / Venue</span>
            </label>
            <input
              id="hero-city"
              type="text"
              value={cityVenue}
              onChange={(e) => setCityVenue(e.target.value)}
              placeholder="Panipat, Delhi NCR..."
              className="mt-1 w-full bg-transparent text-sm font-semibold text-ink placeholder:text-inkMuted/60 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-vermilion"
            >
              <span>Check Date</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
