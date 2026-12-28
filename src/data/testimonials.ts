export interface TestimonialCardData {
  id: string;
  reviewerPlaceholder: string;
  ceremonyType: string;
  locationPlaceholder: string;
  highlightLeftValue: string;
  highlightLeftLabel: string;
  highlightRightValue: string;
  highlightRightLabel: string;
  quotePlaceholder: string;
  photoSlotLabel: string;
  imageSrc: string;
  gradientVariant: 'maroon' | 'saffron' | 'umber';
}

export const TESTIMONIALS: TestimonialCardData[] = [
  {
    id: 'review-01',
    reviewerPlaceholder: '[Client Review Placeholder 01]',
    ceremonyType: 'Full Wedding Coverage',
    locationPlaceholder: 'Panipat, Haryana',
    highlightLeftValue: '4.9 ★',
    highlightLeftLabel: 'Verified Google Rating',
    highlightRightValue: '5 Years',
    highlightRightLabel: 'Free Online Album',
    quotePlaceholder:
      '[PLACEHOLDER: Replace with verified Google review quote from a Khushi Digital wedding family.]',
    photoSlotLabel: 'Client Story Frame 01 — Temp Demo Image',
    imageSrc: '/temp/hero-mandap.jpg',
    gradientVariant: 'maroon',
  },
  {
    id: 'review-02',
    reviewerPlaceholder: '[Client Review Placeholder 02]',
    ceremonyType: 'Pre-Wedding & Cinema',
    locationPlaceholder: 'Delhi NCR',
    highlightLeftValue: 'Est. 2004',
    highlightLeftLabel: '20+ Years Experience',
    highlightRightValue: '320+',
    highlightRightLabel: 'Google Reviews*',
    quotePlaceholder:
      '[PLACEHOLDER: Replace with verified client testimonial praising candid photography & wedding film.]',
    photoSlotLabel: 'Client Story Frame 02 — Temp Demo Image',
    imageSrc: '/temp/pre-wedding.jpg',
    gradientVariant: 'saffron',
  },
  {
    id: 'review-03',
    reviewerPlaceholder: '[Client Review Placeholder 03]',
    ceremonyType: 'Candid & Album Design',
    locationPlaceholder: 'Karnal & Panipat',
    highlightLeftValue: 'Custom',
    highlightLeftLabel: 'Tailored Packages',
    highlightRightValue: 'End-to-End',
    highlightRightLabel: 'Photos, Films & Prints',
    quotePlaceholder:
      '[PLACEHOLDER: Replace with verified family testimonial about album quality and studio service.]',
    photoSlotLabel: 'Client Story Frame 03 — Temp Demo Image',
    imageSrc: '/temp/sangeet-film.jpg',
    gradientVariant: 'umber',
  },
];
