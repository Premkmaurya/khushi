export type StoryCategory =
  | 'Pre-Wedding'
  | 'Weddings'
  | 'Post-Wedding'
  | 'Celebrations';

export interface WeddingStory {
  id: string;
  couplePlaceholder: string;
  venuePlaceholder: string;
  locationPlaceholder: string;
  category: StoryCategory;
  year: string;
  summaryPlaceholder: string;
  photoSlotLabel: string;
  imageSrc: string;
  aspectRatio: 'portrait' | 'editorial';
}

export interface WeddingFilmItem {
  id: string;
  titlePlaceholder: string;
  locationPlaceholder: string;
  category: string;
  durationPlaceholder: string;
  thumbnailSlotLabel: string;
  thumbnailSrc: string;
  videoUrlPlaceholder: string | null;
}

export const WEDDING_STORIES: WeddingStory[] = [
  {
    id: 'story-01',
    couplePlaceholder: '[Couple Name Placeholder — Story 01]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Panipat, Haryana',
    category: 'Weddings',
    year: '2025',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on this wedding celebration — supply verified couple story.]',
    photoSlotLabel: 'Wedding Portrait 01 — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-02',
    couplePlaceholder: '[Couple Name Placeholder — Story 02]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Delhi NCR',
    category: 'Pre-Wedding',
    year: '2025',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on this pre-wedding session — supply verified details.]',
    photoSlotLabel: 'Pre-Wedding Frame 02 — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-03',
    couplePlaceholder: '[Couple Name Placeholder — Story 03]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Karnal, Haryana',
    category: 'Weddings',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on pheras & evening reception — supply verified details.]',
    photoSlotLabel: 'Wedding Ceremony 03 — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-04',
    couplePlaceholder: '[Couple Name Placeholder — Story 04]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Panipat, Haryana',
    category: 'Post-Wedding',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on post-wedding couple portraits — supply verified details.]',
    photoSlotLabel: 'Post-Wedding Portrait 04 — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-05',
    couplePlaceholder: '[Couple Name Placeholder — Story 05]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Sonipat, Haryana',
    category: 'Celebrations',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on milestone family celebration — supply verified details.]',
    photoSlotLabel: 'Celebration Frame 05 — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-06',
    couplePlaceholder: '[Couple Name Placeholder — Story 06]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Jaipur / Destination',
    category: 'Weddings',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on destination wedding story — supply verified details.]',
    photoSlotLabel: 'Destination Wedding 06 — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-07',
    couplePlaceholder: '[Couple Name Placeholder — Story 07]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Panipat, Haryana',
    category: 'Pre-Wedding',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on golden-hour pre-wedding shoot — supply verified details.]',
    photoSlotLabel: 'Golden Hour Session 07 — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
    aspectRatio: 'portrait',
  },
  {
    id: 'story-08',
    couplePlaceholder: '[Couple Name Placeholder — Story 08]',
    venuePlaceholder: '[Venue Placeholder]',
    locationPlaceholder: 'Rohtak, Haryana',
    category: 'Celebrations',
    year: '2024',
    summaryPlaceholder:
      '[PLACEHOLDER: Brief editorial note on religious / family function — supply verified details.]',
    photoSlotLabel: 'Family Celebration 08 — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
    aspectRatio: 'portrait',
  },
];

export const WEDDING_FILMS: WeddingFilmItem[] = [
  {
    id: 'film-01',
    titlePlaceholder: '[Featured Wedding Film Title — Placeholder]',
    locationPlaceholder: 'Panipat, Haryana',
    category: 'Signature Wedding Film',
    durationPlaceholder: 'Duration Pending',
    thumbnailSlotLabel: 'Featured Film Still — Temp Demo Image',
    thumbnailSrc: '/temp/sangeet-film.jpg',
    videoUrlPlaceholder: null,
  },
  {
    id: 'film-02',
    titlePlaceholder: '[Pre-Wedding Cinema Reel — Placeholder]',
    locationPlaceholder: 'Delhi NCR',
    category: 'Pre-Wedding Film',
    durationPlaceholder: 'Duration Pending',
    thumbnailSlotLabel: 'Pre-Wedding Film Still — Temp Demo Image',
    thumbnailSrc: '/temp/pre-wedding.jpg',
    videoUrlPlaceholder: null,
  },
  {
    id: 'film-03',
    titlePlaceholder: '[Royal Celebration Teaser — Placeholder]',
    locationPlaceholder: 'Haryana',
    category: 'Wedding Teaser',
    durationPlaceholder: 'Duration Pending',
    thumbnailSlotLabel: 'Wedding Teaser Still — Temp Demo Image',
    thumbnailSrc: '/temp/hero-mandap.jpg',
    videoUrlPlaceholder: null,
  },
  {
    id: 'film-04',
    titlePlaceholder: '[Destination Highlight Film — Placeholder]',
    locationPlaceholder: 'Destination Wedding',
    category: 'Highlight Film',
    durationPlaceholder: 'Duration Pending',
    thumbnailSlotLabel: 'Highlight Film Still — Temp Demo Image',
    thumbnailSrc: '/temp/sangeet-film.jpg',
    videoUrlPlaceholder: null,
  },
];
