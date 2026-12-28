# Khushi Digital Studio — Website Redesign Demo

A multi-page luxury wedding photography, cinematography, and custom photo merchandise web application built for **Khushi Digital Studio** (Panipat, Haryana, India — Established 2004 by Mr. Pyare Lal).

## Tech Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS** with centralized design tokens (`src/styles/tokens.css`)
- **GSAP + ScrollTrigger** with `prefers-reduced-motion` support and context cleanup
- **React Router v6** with route-level code splitting

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Vercel Deployment
`vercel.json` is configured with SPA rewrites so direct navigation to nested routes (`/stories`, `/films`, `/services`, `/collections`, `/print-shop`, `/about`, `/contact`) works seamlessly.

## Pre-Launch Content Replacement Checklist
All unverified or missing client content is isolated in `src/data/*.ts` with `[PLACEHOLDER]` markers:
1. **Photography & Films**: Replace `PlaceholderFrame` slots by adding `src` image paths in `src/data/stories.ts`, `src/data/services.ts`, `src/data/products.ts`, `src/data/testimonials.ts`, and `Hero.tsx`.
2. **Collections (`src/data/collections.ts`)**: Confirm provisional prices (Silver ₹35,000, Gold ₹55,000, Royal ₹1,50,000), exact package inclusions, and 5% full-advance discount policy.
3. **Testimonials (`src/data/testimonials.ts`)**: Verify Google review count (320) and replace placeholder quotes with real customer reviews.
4. **Founder & Studio Info (`src/data/business.ts`)**: Supply Mr. Pyare Lal's portrait, approved biography, and studio opening hours.
5. **Print Shop (`src/data/products.ts`)**: Supply product photography and verified unit prices.
