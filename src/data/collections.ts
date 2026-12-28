export interface CollectionPackage {
  id: 'silver' | 'gold' | 'royal';
  name: string;
  priceDisplay: string;
  isProvisional: boolean;
  tagline: string;
  inclusionsStatus: string;
  inclusionsPlaceholder: string[];
  accentTone: 'stone' | 'peach' | 'vermilion';
}

export const PAYMENT_TERMS = {
  milestones: [
    { label: '20% Advance', detail: 'To reserve and confirm your event dates' },
    { label: '60% At Event Start', detail: 'Payable on the commencement of celebrations' },
    { label: '20% On Delivery', detail: 'Upon final handover of photographs, films & albums' },
  ],
  fullAdvanceDiscount:
    '5% discount offered on full advance payment (confirm policy before publishing).',
};

export const COLLECTIONS: CollectionPackage[] = [
  {
    id: 'silver',
    name: 'Silver',
    priceDisplay: '₹35,000',
    isProvisional: true,
    tagline: 'Essential single-day or intimate celebration coverage.',
    inclusionsStatus: 'Provisional pricing — verify final inclusions before launch',
    inclusionsPlaceholder: [
      '[PLACEHOLDER: Verified photography deliverables pending confirmation]',
      '[PLACEHOLDER: Verified videography deliverables pending confirmation]',
      '[PLACEHOLDER: Album & print specifications pending confirmation]',
      'Includes free five-year online album access',
    ],
    accentTone: 'stone',
  },
  {
    id: 'gold',
    name: 'Gold',
    priceDisplay: '₹55,000',
    isProvisional: true,
    tagline: 'Balanced storytelling for multi-ritual wedding celebrations.',
    inclusionsStatus: 'Provisional pricing — verify final inclusions before launch',
    inclusionsPlaceholder: [
      '[PLACEHOLDER: Verified candid & traditional team count pending]',
      '[PLACEHOLDER: Verified cinematic film & reel deliverables pending]',
      '[PLACEHOLDER: Album sheet count & box details pending confirmation]',
      'Includes free five-year online album access',
    ],
    accentTone: 'peach',
  },
  {
    id: 'royal',
    name: 'Royal',
    priceDisplay: '₹1,50,000',
    isProvisional: true,
    tagline: 'Signature full-scale wedding & pre-wedding documentation.',
    inclusionsStatus: 'Provisional pricing — verify final inclusions before launch',
    inclusionsPlaceholder: [
      '[PLACEHOLDER: Multi-day team & drone coverage details pending]',
      '[PLACEHOLDER: Signature cinema film & teaser specifications pending]',
      '[PLACEHOLDER: Bespoke heirloom album & keepsake details pending]',
      'Includes free five-year online album access',
    ],
    accentTone: 'vermilion',
  },
];
