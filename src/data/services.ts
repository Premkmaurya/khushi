export type ServiceCategory =
  | 'Photography'
  | 'Videography & Films'
  | 'Albums & Delivery'
  | 'Special Occasions';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  photoSlotLabel: string;
  imageSrc: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Photography',
    category: 'Photography',
    shortDescription:
      'Editorial couple portraits crafted around natural light, heritage backdrops, and effortless chemistry.',
    photoSlotLabel: 'Pre-Wedding Editorial Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
  },
  {
    id: 'wedding-photography',
    title: 'Wedding Photography',
    category: 'Photography',
    shortDescription:
      'Complete coverage of every ritual, family blessing, and ceremonial detail from haldi to vidaai.',
    photoSlotLabel: 'Wedding Ceremony Frame — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
  },
  {
    id: 'post-wedding',
    title: 'Post-Wedding Photography',
    category: 'Photography',
    shortDescription:
      'Unrushed celebratory portraits in your wedding attire after the festivities conclude.',
    photoSlotLabel: 'Post-Wedding Portrait Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
  },
  {
    id: 'candid-photography',
    title: 'Candid Photography',
    category: 'Photography',
    shortDescription:
      'Unscripted laughter, quiet tears, and fleeting glances preserved with documentary sensitivity.',
    photoSlotLabel: 'Candid Moment Frame — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
  },
  {
    id: 'anniversary-outdoor',
    title: 'Anniversary & Outdoor Shoots',
    category: 'Photography',
    shortDescription:
      'Milestone sessions and outdoor lifestyle portraits for couples and growing families.',
    photoSlotLabel: 'Outdoor / Anniversary Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
  },
  {
    id: 'cinematic-films',
    title: 'Cinematic Wedding Films',
    category: 'Videography & Films',
    shortDescription:
      'Narrative-driven wedding films edited with atmospheric sound design, vows, and natural colour.',
    photoSlotLabel: 'Cinematic Film Still — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
  },
  {
    id: 'traditional-videography',
    title: 'Traditional Videography',
    category: 'Videography & Films',
    shortDescription:
      'Comprehensive multi-hour documentation ensuring no speech, song, or ceremony is missed.',
    photoSlotLabel: 'Traditional Coverage Still — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
  },
  {
    id: 'drone-filming',
    title: 'Drone Photography & Filming',
    category: 'Videography & Films',
    shortDescription:
      'Sweeping aerial perspectives of grand venues, baraat processions, and open-air mandaps.',
    photoSlotLabel: 'Aerial Drone Still — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
  },
  {
    id: 'album-designing',
    title: 'Album Designing & 5-Year Online Access',
    category: 'Albums & Delivery',
    shortDescription:
      'Bespoke fine-art album layouts paired with complimentary five-year cloud album access for every family.',
    photoSlotLabel: 'Album Spread Showcase — Temp Demo Image',
    imageSrc: '/temp/print-keepsakes.jpg',
  },
  {
    id: 'birthday-photography',
    title: 'Birthday Photography',
    category: 'Special Occasions',
    shortDescription:
      'Warm, vibrant event coverage for milestone birthdays and intimate family gatherings.',
    photoSlotLabel: 'Birthday Celebration Frame — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
  },
  {
    id: 'religious-function',
    title: 'Religious Function Photography',
    category: 'Special Occasions',
    shortDescription:
      'Respectful, attentive documentation of jagrans, paaths, havans, and community ceremonies.',
    photoSlotLabel: 'Religious Ceremony Frame — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
  },
  {
    id: 'custom-packages',
    title: 'Custom Photography Packages',
    category: 'Albums & Delivery',
    shortDescription:
      'Tailored multi-day coverage built around your ceremony calendar, guest scale, and deliverables.',
    photoSlotLabel: 'Custom Coverage Frame — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
  },
];
