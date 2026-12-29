import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

type PunchShape = 'star' | 'heart' | 'flower' | 'spark' | 'circle';

interface PunchedHole {
  id: number;
  xPct: number;
  yPct: number;
  shape: PunchShape;
  rotation: number;
  dropXPct: number;
  dropYPct: number;
  dropRotation: number;
}

const SHAPES: PunchShape[] = ['star', 'heart', 'flower', 'spark', 'circle'];

const INITIAL_HOLES: PunchedHole[] = [
  { id: 1, xPct: 16, yPct: 24, shape: 'spark', rotation: -12, dropXPct: 18, dropYPct: 56, dropRotation: 18 },
  { id: 2, xPct: 30, yPct: 22, shape: 'heart', rotation: 10, dropXPct: 28, dropYPct: 72, dropRotation: -15 },
  { id: 3, xPct: 36, yPct: 50, shape: 'circle', rotation: 0, dropXPct: 41, dropYPct: 48, dropRotation: 0 },
  { id: 4, xPct: 52, yPct: 58, shape: 'star', rotation: 14, dropXPct: 51, dropYPct: 35, dropRotation: -22 },
  { id: 5, xPct: 68, yPct: 52, shape: 'flower', rotation: -8, dropXPct: 54, dropYPct: 78, dropRotation: 24 },
];

function ShapePath({ shape }: { shape: PunchShape }) {
  switch (shape) {
    case 'star':
      return (
        <path d="M0,-22 L6,-7 L22,-7 L9,3 L14,19 L0,10 L-14,19 L-9,3 L-22,-7 L-6,-7 Z" />
      );
    case 'heart':
      return (
        <path d="M0,18 C-18,6 -22,-8 -12,-16 C-6,-21 0,-15 0,-9 C0,-15 6,-21 12,-16 C22,-8 18,6 0,18 Z" />
      );
    case 'flower':
      return (
        <path d="M0,-20 C6,-20 9,-14 7,-9 C12,-13 19,-10 19,-4 C19,1 14,4 10,4 C15,7 16,14 10,18 C5,21 1,16 0,12 C-1,16 -5,21 -10,18 C-16,14 -15,7 -10,4 C-14,4 -19,1 -19,-4 C-19,-10 -12,-13 -7,-9 C-9,-14 -6,-20 0,-20 Z" />
      );
    case 'spark':
      return (
        <path d="M0,-24 L5,-6 L22,-10 L8,3 L19,18 L2,10 L-6,24 L-7,7 L-23,6 L-8,-4 L-16,-19 L-3,-8 Z" />
      );
    case 'circle':
    default:
      return <circle cx="0" cy="0" r="17" />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  const topSheetRef = useRef<HTMLDivElement>(null);
  const [holes, setHoles] = useState<PunchedHole[]>(INITIAL_HOLES);
  const [shapeIndex, setShapeIndex] = useState(0);
  const [sheetSize, setSheetSize] = useState({ width: 1200, height: 300 });

  const activeShape = SHAPES[shapeIndex];

  useEffect(() => {
    const updateSize = () => {
      if (!topSheetRef.current) return;
      const rect = topSheetRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSheetSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const cycleShape = useCallback((dir: 1 | -1) => {
    setShapeIndex((prev) => (prev + dir + SHAPES.length) % SHAPES.length);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') cycleShape(1);
      if (e.key === 'ArrowLeft') cycleShape(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cycleShape]);

  const handlePunch = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    if (!topSheetRef.current) return;
    const rect = topSheetRef.current.getBoundingClientRect();
    const xPct = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));

    const newHole: PunchedHole = {
      id: Date.now() + Math.random(),
      xPct,
      yPct,
      shape: activeShape,
      rotation: Math.round((Math.random() - 0.5) * 44),
      dropXPct: Math.max(6, Math.min(92, xPct + (Math.random() - 0.5) * 14)),
      dropYPct: 20 + Math.random() * 64,
      dropRotation: Math.round((Math.random() - 0.5) * 60),
    };
    setHoles((prev) => [...prev.slice(-24), newHole]);
  };

  const resetSheet = () => {
    setHoles([]);
  };

  return (
    <footer className="relative overflow-hidden bg-[#141110]">
      {/* Underlying full-bleed wedding photo revealed through punched holes & bottom strip */}
      <div className="relative">
        <img
          src="/temp/hero-mandap.jpg"
          alt="Khushi Digital Wedding Celebration"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/20" />

        {/* TOP INTERACTIVE PUNCH-CARD SHEET (Warm Champagne-Peach matching site palette) */}
        <div
          ref={topSheetRef}
          onClick={handlePunch}
          title="Click anywhere to punch a shape"
          className="relative z-10 cursor-crosshair select-none"
        >
          {/* SVG Mask Layer creating real see-through punched cutouts */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox={`0 0 ${sheetSize.width} ${sheetSize.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <mask id="kd-footer-punch-mask">
                <rect width="100%" height="100%" fill="white" />
                {holes.map((hole) => {
                  const cx = (hole.xPct / 100) * sheetSize.width;
                  const cy = (hole.yPct / 100) * sheetSize.height;
                  return (
                    <g
                      key={hole.id}
                      transform={`translate(${cx}, ${cy}) rotate(${hole.rotation})`}
                      fill="black"
                    >
                      <ShapePath shape={hole.shape} />
                    </g>
                  );
                })}
              </mask>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="#FCF1E9"
              mask="url(#kd-footer-punch-mask)"
            />
          </svg>

          {/* Footer Content over the punched sheet */}
          <div className="relative z-10 mx-auto max-w-[1360px] px-4 pb-6 pt-10 text-[#1b1614] sm:px-6 lg:pt-12">
            <div className="grid gap-8 md:grid-cols-12">
              {/* Brand Title */}
              <div className="md:col-span-5">
                <Link to="/" className="inline-block">
                  <span className="font-display text-4xl tracking-[0.04em] text-[#1b1614] sm:text-5xl">
                    {BUSINESS.name}
                  </span>
                </Link>
                <p className="mt-2 max-w-xs text-xs font-medium leading-relaxed text-[#1b1614]/75">
                  {BUSINESS.location.fullAddress} · {BUSINESS.contact.phoneDisplay}
                </p>
              </div>

              {/* Link Columns */}
              <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1b1614]/60">
                    Pages
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[#1b1614]">
                    <li><Link to="/stories" className="hover:text-vermilion">Stories</Link></li>
                    <li><Link to="/films" className="hover:text-vermilion">Films</Link></li>
                    <li><Link to="/services" className="hover:text-vermilion">Services</Link></li>
                    <li><Link to="/collections" className="hover:text-vermilion">Collections</Link></li>
                    <li><Link to="/print-shop" className="hover:text-vermilion">Print Shop</Link></li>
                    <li><Link to="/about" className="hover:text-vermilion">About</Link></li>
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1b1614]/60">
                    Connect
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[#1b1614]">
                    <li>
                      <a
                        href={`mailto:${BUSINESS.contact.email}`}
                        className="hover:text-vermilion"
                      >
                        Email
                      </a>
                    </li>
                    <li>
                      <a
                        href={buildWhatsAppUrl('Namaste Khushi Digital Studio!')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </li>
                    <li>
                      <Link
                        to="/online-album"
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        <span>Online Album</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/client-login"
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        <span>Client Login</span>
                      </Link>
                    </li>
                    <li>
                      <a
                        href={BUSINESS.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={BUSINESS.social.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Micro-Caption Strip of Top Sheet */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1b1614]/70">
              <span>
                EST. {BUSINESS.establishedYear} · PANIPAT, HARYANA · FREE 5-YEAR ONLINE ALBUM
              </span>
              <div className="flex items-center gap-3">
                <span>• CLICK TO PUNCH ({activeShape.toUpperCase()})</span>
                <button
                  type="button"
                  onClick={() => cycleShape(1)}
                  className="rounded-full border border-[#1b1614]/25 px-2.5 py-0.5 text-[10px] hover:bg-[#1b1614] hover:text-white"
                >
                  ← → CYCLE SHAPE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM PHOTO STRIP WITH DROPPED CONFETTI & NEW SHEET BUTTON */}
        <div className="relative z-10 h-52 w-full overflow-hidden sm:h-64">
          {holes.map((hole) => (
            <svg
              key={`drop-${hole.id}`}
              style={{
                left: `${hole.dropXPct}%`,
                top: `${hole.dropYPct}%`,
                transform: `translate(-50%, -50%) rotate(${hole.dropRotation}deg)`,
              }}
              className="pointer-events-none absolute h-11 w-11 drop-shadow-md transition-all duration-500"
              viewBox="-26 -26 52 52"
              aria-hidden="true"
            >
              <g fill="#FCF1E9">
                <ShapePath shape={hole.shape} />
              </g>
            </svg>
          ))}

          <button
            type="button"
            onClick={resetSheet}
            className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#1b1614]/85 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:bg-vermilion sm:bottom-6 sm:right-6"
          >
            <RotateCcw className="h-3 w-3" />
            <span>New Sheet</span>
          </button>
        </div>
      </div>

      {/* Slim Copyright & Portal Bar */}
      <div className="border-t border-white/10 bg-[#141110] px-4 py-3 text-[11px] text-white/60 sm:px-6">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS.legalName} · Founded by {BUSINESS.founder.name} ·{' '}
            {BUSINESS.location.fullAddress}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.customerPortals.photoSelection}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-peach"
            >
              Photo Selection
            </a>
            <span>·</span>
            <Link to="/contact" className="hover:text-peach">
              Contact Studio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
