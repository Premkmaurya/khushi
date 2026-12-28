export interface PrintProduct {
  id: string;
  name: string;
  category: string;
  shortCode: string;
  description: string;
  backDescription: string;
  pricePlaceholder: string;
  customizationLabel: string;
  customizationOptions: string[];
  materialSpec: string;
  aspectClass: string;
  swatchHex: string;
  imageSrc: string;
}

export interface CuratedPrintSet {
  id: string;
  title: string;
  subtitle: string;
  productIds: string[];
  bundleNote: string;
}

export const PRINT_PRODUCTS: PrintProduct[] = [
  {
    id: 'photo-mug',
    name: 'Custom Photo Mug',
    category: 'Drinkware',
    shortCode: 'KD-MUG-01',
    description:
      'High-gloss ceramic mug printed with your favourite wedding portrait, couple monogram, or celebration date.',
    backDescription:
      'Wrap-around sublimation print with fade-resistant archival inks. Ideal for anniversary mornings and family gifting.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Finish & Handle',
    customizationOptions: ['Classic White 11oz', 'Inner Crimson 11oz', 'Magic Heat-Reveal'],
    materialSpec: '330ml Gloss Ceramic · Wrap-around Photo Print',
    aspectClass: 'aspect-[4/5]',
    swatchHex: '#d8cec6',
    imageSrc: '/temp/print-mug.jpg',
  },
  {
    id: 'printed-tshirt',
    name: 'Printed Celebration T-Shirt',
    category: 'Apparel',
    shortCode: 'KD-TEE-02',
    description:
      'Soft combed-cotton tee featuring custom couple illustrations, wedding hashtags, or family squad prints.',
    backDescription:
      'Breathable fabric with crisp DTF / heat-transfer print on chest or full back for sangeet, haldi, or family trips.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Size',
    customizationOptions: ['S', 'M', 'L', 'XL', 'XXL'],
    materialSpec: '100% Combed Cotton · Custom Front/Back Print',
    aspectClass: 'aspect-[3/4]',
    swatchHex: '#252930',
    imageSrc: '/temp/print-tshirt.jpg',
  },
  {
    id: 'photo-pillow',
    name: 'Heirloom Photo Pillow',
    category: 'Home Keepsake',
    shortCode: 'KD-PIL-03',
    description:
      'Plush satin-matte cushion printed edge-to-edge with your pre-wedding portrait or family memory.',
    backDescription:
      'Concealed zipper cover with soft micro-fibre insert. Machine-washable print that stays vibrant.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Cushion Size',
    customizationOptions: ['12 × 12 in Square', '16 × 16 in Square', 'Heart Fur Trim'],
    materialSpec: 'Satin-Matte Cover · Micro-fibre Insert Included',
    aspectClass: 'aspect-[4/5]',
    swatchHex: '#c8b4a6',
    imageSrc: '/temp/print-pillow.jpg',
  },
  {
    id: 'photo-frame',
    name: 'Gallery Photo Frame',
    category: 'Wall Art',
    shortCode: 'KD-FRM-04',
    description:
      'Museum-inspired wooden or matte-black frame with archival lustre print and optional ivory mount.',
    backDescription:
      'Ready-to-hang wall hardware and easel stand (for tabletop sizes). Protected with anti-glare acrylic.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Frame Size',
    customizationOptions: ['8 × 12 in', '12 × 18 in', '16 × 24 in', '20 × 30 in'],
    materialSpec: 'Seasoned Wood Moulding · Archival Lustre Print',
    aspectClass: 'aspect-[3/4]',
    swatchHex: '#4f3b2f',
    imageSrc: '/temp/print-frame.jpg',
  },
  {
    id: 'photo-keychain',
    name: 'Pocket Photo Keychain',
    category: 'Everyday Keepsake',
    shortCode: 'KD-KEY-05',
    description:
      'Double-sided acrylic or brushed-metal keychain carrying a miniature portrait and custom date.',
    backDescription:
      'Lightweight, scratch-resistant finish. Popular as return gifts for weddings, engagements, and birthdays.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Shape & Style',
    customizationOptions: ['Acrylic Rectangle', 'Metal Round', 'Heart Double-Side'],
    materialSpec: 'Double-Sided HD Print · Metal Split Ring',
    aspectClass: 'aspect-[4/5]',
    swatchHex: '#9c7d5e',
    imageSrc: '/temp/print-keychain.jpg',
  },
  {
    id: 'canvas-collage',
    name: 'Canvas & Collage Print',
    category: 'Wall Art',
    shortCode: 'KD-CNV-06',
    description:
      'Gallery-wrapped cotton canvas showcasing a single hero wedding frame or multi-moment ceremony collage.',
    backDescription:
      'Stretched over a kiln-dried wooden frame with clean 1.5-inch gallery edges.',
    pricePlaceholder: '[Price Pending Confirmation]',
    customizationLabel: 'Canvas Format',
    customizationOptions: ['12 × 18 in', '18 × 24 in', '24 × 36 in'],
    materialSpec: 'Textured Matte Canvas · Wooden Stretcher Bar',
    aspectClass: 'aspect-[3/4]',
    swatchHex: '#8d5b4c',
    imageSrc: '/temp/print-canvas.jpg',
  },
];

export const CURATED_PRINT_SETS: CuratedPrintSet[] = [
  {
    id: 'couple-keepsake',
    title: 'Couple Keepsake Trio',
    subtitle: 'Three pieces · Curated for newlyweds',
    productIds: ['photo-frame', 'photo-mug', 'photo-pillow'],
    bundleNote: 'Enquire on WhatsApp for custom bundle pricing',
  },
  {
    id: 'celebration-squad',
    title: 'Family & Squad Set',
    subtitle: 'Two pieces · Ideal for haldi & return gifts',
    productIds: ['printed-tshirt', 'photo-keychain'],
    bundleNote: 'Bulk quantity pricing available on enquiry',
  },
  {
    id: 'home-gallery',
    title: 'Living Room Wall Set',
    subtitle: 'Two pieces · Statement archival display',
    productIds: ['canvas-collage', 'photo-frame'],
    bundleNote: 'Includes custom layout preview before printing',
  },
];
