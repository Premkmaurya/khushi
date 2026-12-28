import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FlipHorizontal,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CURATED_PRINT_SETS,
  PRINT_PRODUCTS,
  PrintProduct,
} from '../data/products';
import { buildMerchandiseOrderUrl } from '../lib/whatsapp';
import { PlaceholderFrame } from '../components/ui/PlaceholderFrame';

export default function PrintShop() {
  useDocumentTitle(
    'Print Shop & Custom Photo Merchandise | Khushi Digital Panipat',
    'Custom photo mugs, printed T-shirts, photo pillows, gallery frames, keychains, and canvas prints from Khushi Digital Studio, Panipat.',
  );

  const railRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  // Lifted product state (Loamy #piece)
  const [liftedProduct, setLiftedProduct] = useState<PrintProduct | null>(null);
  const [showBack, setShowBack] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [customNotes, setCustomNotes] = useState<string>('');

  // Curated Set switcher (Loamy #looks)
  const [activeSetIndex, setActiveSetIndex] = useState<number>(0);

  const activeSet = CURATED_PRINT_SETS[activeSetIndex];
  const activeSetProducts = activeSet.productIds
    .map((id) => PRINT_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is PrintProduct => Boolean(p));

  const openProduct = (product: PrintProduct) => {
    setLiftedProduct(product);
    setShowBack(false);
    setSelectedOption(product.customizationOptions[0] || '');
    setQuantity(1);
    setCustomNotes('');
  };

  useEffect(() => {
    if (!liftedProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLiftedProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [liftedProduct]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!railRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - railRef.current.offsetLeft,
      scrollLeft: railRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !railRef.current) return;
    const x = e.pageX - railRef.current.offsetLeft;
    if (Math.abs(x - dragState.current.startX) > 6) {
      dragState.current.moved = true;
    }
    const walk = (x - dragState.current.startX) * 1.3;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  const handleOrderProduct = () => {
    if (!liftedProduct) return;
    const url = buildMerchandiseOrderUrl({
      productName: liftedProduct.name,
      customization: selectedOption || 'Standard',
      quantity,
      notes: customNotes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOrderSet = () => {
    const names = activeSetProducts.map((p) => p.name).join(' + ');
    const url = buildMerchandiseOrderUrl({
      productName: `Curated Set: ${activeSet.title} (${names})`,
      customization: 'Custom Photo Selection',
      quantity: 1,
      notes: 'Interested in curated bundle pricing.',
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="bg-stone text-charcoal">
      {/* SECTION 1 — Loamy-inspired #rail ("The Print Rail") */}
      <section className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden border-b border-charcoal/10 pb-8 pt-6">
        {/* Metallic Rail Bar + Hanging Merchandise */}
        <div className="relative">
          {/* Metallic Horizontal Bar */}
          <div
            aria-hidden="true"
            className="mx-auto h-3.5 w-full shadow-md"
            style={{
              background: 'linear-gradient(180deg, #b9b6b5 0%, #77787a 45%, #4e5154 100%)',
            }}
          />

          {/* Rail Controls */}
          <div className="mx-auto mt-3 flex max-w-[1360px] items-center justify-between px-4 sm:px-6">
            <span className="kd-archivo-extended text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70">
              {PRINT_PRODUCTS.length} Custom Photo Keepsakes
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Pull rail left"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 bg-white/60 text-charcoal hover:bg-charcoal hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Pull rail right"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 bg-white/60 text-charcoal hover:bg-charcoal hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Horizontal Hanging Rail Track */}
          <div
            ref={railRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerLeave={stopDragging}
            className={`kd-no-scrollbar -mt-4 flex gap-6 overflow-x-auto px-6 pb-8 pt-4 sm:gap-10 sm:px-12 ${
              isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
            }`}
          >
            {PRINT_PRODUCTS.map((product) => {
              const isLifted = liftedProduct?.id === product.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    if (!dragState.current.moved) openProduct(product);
                  }}
                  className="group relative flex w-[210px] shrink-0 flex-col items-center text-left focus:outline-none sm:w-[240px]"
                >
                  {/* Wooden / Metal Hanger Hook */}
                  <div className="flex flex-col items-center">
                    <div className="h-5 w-1 bg-[#4e5154]" />
                    <div className="h-3 w-16 rounded-t-full border-t-4 border-[#6d513e]" />
                  </div>

                  {/* Hanging Product Card (fades to silhouette when lifted, just like Loamy) */}
                  <div
                    className={`w-full overflow-hidden rounded-xl border transition-all duration-500 ${
                      isLifted
                        ? 'scale-95 border-dashed border-charcoal/30 bg-transparent opacity-25'
                        : 'border-charcoal/15 bg-white shadow-md group-hover:-translate-y-1.5 group-hover:border-vermilion group-hover:shadow-xl'
                    }`}
                  >
                    <div className={`${product.aspectClass} overflow-hidden`}>
                      <PlaceholderFrame
                        label={product.name}
                        sublabel={product.shortCode}
                        src={product.imageSrc}
                        showTempBadge
                        variant="stone"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 p-3.5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-vermilion">
                          {product.category}
                        </p>
                        <h2 className="mt-0.5 text-sm font-semibold text-charcoal">
                          {product.name}
                        </h2>
                      </div>
                      <span className="rounded-full bg-stone px-2.5 py-1 text-[10px] font-semibold text-charcoal">
                        Select
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Giant Loamy-Inspired Typographic Lockup */}
        <div className="mx-auto mt-auto w-full max-w-[1360px] px-4 sm:px-6">
          <div className="grid items-end gap-4 border-t border-charcoal/15 pt-6 lg:grid-cols-12">
            <div className="kd-archivo-extended text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal/75 lg:col-span-3">
              <p>KHUSHI PRINT STUDIO</p>
              <p className="mt-0.5 text-charcoal/55">PANIPAT · EST. 2004</p>
            </div>

            <div className="text-center lg:col-span-6">
              <h1 className="kd-archivo-condensed text-5xl font-bold leading-[0.9] tracking-[-0.03em] text-charcoal sm:text-7xl lg:text-[5.75rem]">
                The Print Rail
              </h1>
            </div>

            <div className="kd-archivo-extended text-[11px] font-semibold uppercase tracking-[0.1em] text-charcoal/75 lg:col-span-3 lg:text-right">
              <p>PICK A PIECE TO LIFT IT CLEAR.</p>
              <p className="mt-0.5 text-charcoal/55">CUSTOMISE & ORDER ON WHATSAPP.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIFTED PRODUCT DETAIL OVERLAY (Loamy #piece) */}
      {liftedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={liftedProduct.name}
          onClick={() => setLiftedProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-[1140px] gap-8 overflow-y-auto rounded-3xl border border-charcoal/15 bg-white p-6 shadow-2xl lg:grid-cols-12 lg:p-10"
          >
            {/* Left: Zoomed Product + Front/Back Flip */}
            <div className="flex flex-col items-center justify-center lg:col-span-6">
              <div className="relative w-full max-w-[360px]">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-charcoal/15 bg-stone shadow-inner">
                  {!showBack ? (
                    <PlaceholderFrame
                      label={`${liftedProduct.name} — Front View`}
                      sublabel="Temp Demo Product"
                      src={liftedProduct.imageSrc}
                      showTempBadge
                      variant="stone"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-charcoal p-7 text-white">
                      <div>
                        <p className="kd-archivo-extended text-[10px] uppercase tracking-[0.18em] text-peach">
                          Reverse & Print Specification
                        </p>
                        <h3 className="mt-2 font-serif text-2xl font-semibold">
                          {liftedProduct.name}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-white/80">
                          {liftedProduct.backDescription}
                        </p>
                      </div>
                      <p className="border-t border-white/15 pt-4 text-xs text-white/65">
                        {liftedProduct.materialSpec}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowBack((v) => !v)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-charcoal/20 bg-stone py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal hover:text-white"
                >
                  <FlipHorizontal className="h-4 w-4" />
                  <span>{showBack ? 'See the Front' : 'See the Back'}</span>
                </button>
              </div>
            </div>

            {/* Right: Customisation & WhatsApp Order */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="kd-archivo-extended text-[11px] font-semibold uppercase tracking-[0.14em] text-vermilion">
                    {liftedProduct.category} · {liftedProduct.shortCode}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLiftedProduct(null)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal hover:bg-charcoal hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Hang It Back (Esc)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLiftedProduct(null)}
                      aria-label="Close product details"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:bg-charcoal hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                  {liftedProduct.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-terracotta">
                  {liftedProduct.pricePlaceholder}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-inkMuted">
                  {liftedProduct.description}
                </p>
                <p className="mt-2 text-xs font-medium text-charcoal/70">
                  Spec: {liftedProduct.materialSpec}
                </p>

                {/* Customisation Selector */}
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                    {liftedProduct.customizationLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {liftedProduct.customizationOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                          selectedOption === opt
                            ? 'bg-charcoal text-white'
                            : 'border border-charcoal/20 bg-stone/60 text-charcoal hover:border-charcoal'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Custom Notes */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                      Quantity
                    </p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-charcoal/20 bg-stone/50">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-charcoal hover:text-vermilion"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2.5rem] text-center text-sm font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="p-2.5 text-charcoal hover:text-vermilion"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="print-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal"
                    >
                      Custom Text / Date (Optional)
                    </label>
                    <input
                      id="print-notes"
                      type="text"
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder="Names, date, or photo note..."
                      className="mt-2 w-full rounded-xl border border-charcoal/20 bg-stone/40 px-3.5 py-2 text-sm text-charcoal focus:border-vermilion focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-charcoal/10 pt-5">
                <button
                  type="button"
                  onClick={handleOrderProduct}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-vermilion px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#950e17]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order on WhatsApp</span>
                </button>
                <p className="mt-2 text-center text-[11px] text-inkMuted">
                  Opens WhatsApp with your selected product, option, and quantity.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2 — Loamy-inspired #looks ("Curated Keepsake Sets") */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: 3 Interactive Set Displays */}
          <div className="grid grid-cols-3 items-end gap-3 sm:gap-5 lg:col-span-6">
            {CURATED_PRINT_SETS.map((setItem, idx) => {
              const active = idx === activeSetIndex;
              return (
                <button
                  key={setItem.id}
                  type="button"
                  onClick={() => setActiveSetIndex(idx)}
                  className={`group flex flex-col items-center text-center transition-all duration-500 ${
                    active ? 'scale-105 opacity-100' : 'scale-90 opacity-60 hover:opacity-90'
                  }`}
                >
                  <div
                    className={`aspect-[3/4] w-full overflow-hidden rounded-2xl border transition-all ${
                      active
                        ? 'border-vermilion shadow-xl'
                        : 'border-charcoal/15 shadow-sm'
                    }`}
                  >
                    <PlaceholderFrame
                      label={setItem.title}
                      sublabel={`Set 0${idx + 1}`}
                      src="/temp/print-keepsakes.jpg"
                      showTempBadge
                      variant={active ? 'peach' : 'stone'}
                    />
                  </div>
                  {/* Ground shadow ellipse (Loamy #stage) */}
                  <div className="mt-3 h-2 w-3/4 rounded-full bg-charcoal/15 blur-[2px]" />
                </button>
              );
            })}
          </div>

          {/* Right: Set Breakdown & Bundle WhatsApp CTA */}
          <div className="rounded-3xl border border-charcoal/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <p className="kd-archivo-extended text-[11px] font-semibold uppercase tracking-[0.14em] text-vermilion">
              Curated Keepsake Sets · {activeSet.subtitle}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
              {activeSet.title}
            </h2>
            <p className="mt-1 text-xs text-inkMuted">{activeSet.bundleNote}</p>

            <div className="my-5 h-px bg-charcoal/10" />

            <div className="grid gap-4 sm:grid-cols-2">
              {activeSetProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-stone/50 p-4"
                >
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                      {prod.category}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-charcoal">
                      {prod.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-inkMuted">{prod.pricePlaceholder}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProduct(prod)}
                    className="mt-3 inline-flex w-fit rounded-full border border-charcoal/25 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal hover:bg-charcoal hover:text-white"
                  >
                    Customise Piece
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleOrderSet}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-vermilion"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire Whole Set on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
