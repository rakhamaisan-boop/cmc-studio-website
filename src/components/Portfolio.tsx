import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { BRANDING_ASSETS, PORTFOLIO_PHOTOS } from '../data/projects';

interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
  caption: string;
}

const GRID_PLACEMENTS = [
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-6',
  'md:col-span-6',
];

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [brandingLightbox, setBrandingLightbox] = useState<LightboxItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const isPhotoOpen = activeIndex !== null;
  const currentPhoto = activeIndex !== null ? PORTFOLIO_PHOTOS[activeIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
        setBrandingLightbox(null);
        setZoomed(false);
      }
      if (activeIndex !== null) {
        if (e.key === 'ArrowRight') {
          setZoomed(false);
          setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % PORTFOLIO_PHOTOS.length));
        } else if (e.key === 'ArrowLeft') {
          setZoomed(false);
          setActiveIndex((prev) =>
            prev === null ? 0 : (prev - 1 + PORTFOLIO_PHOTOS.length) % PORTFOLIO_PHOTOS.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const openPhoto = (idx: number) => {
    setZoomed(false);
    setActiveIndex(idx);
  };

  return (
    <section id="portfolio" className="relative bg-[#171717] text-[#F8F7F3]">
      {/* Selected Works — Photography Collection */}
      <div className="mx-auto max-w-[1300px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-editorial text-lg text-[#D6B75A] italic">
              03 — Selected Works
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.025em] text-[#F8F7F3] sm:text-6xl">
              Outdoor Couple Collection.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#F8F7F3]/75 lg:col-span-5">
            Enam frame dari satu sesi fotografi outdoor di Jakarta—menangkap keintiman, arsitektur
            ruang terbuka, dan pencahayaan alami tanpa manipulasi berlebihan.
          </p>
        </motion.div>

        {/* Asymmetric Photography-First Grid */}
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          {PORTFOLIO_PHOTOS.map((photo, idx) => {
            const isPortrait = photo.aspect === 'portrait';
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className={`group ${GRID_PLACEMENTS[idx]}`}
              >
                <button
                  type="button"
                  onClick={() => openPhoto(idx)}
                  className="relative block w-full overflow-hidden bg-[#080808] text-left focus-visible:outline-none"
                  aria-label={`Open ${photo.title} in lightbox`}
                >
                  <div className={`w-full overflow-hidden ${isPortrait ? 'aspect-[2/3]' : 'aspect-[16/10]'}`}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Subtle corner inspect icon on hover */}
                  <span
                    className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#080808]/75 text-[#F8F7F3] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F8F7F3]">
                      {photo.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#F8F7F3]/65">{photo.caption}</p>
                  </div>
                  <span className="font-editorial shrink-0 text-sm text-[#D6B75A] italic">
                    0{idx + 1}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Brand Identity Showcase — Contrasting Warm Ivory Spread */}
      <div className="bg-[#F1EEE7] py-24 text-[#080808] sm:py-28">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="grid gap-6 border-b border-[#080808]/15 pb-10 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <span className="font-editorial text-lg text-[#9A7B2C] italic">
                Brand Identity Showcase
              </span>
              <h3 className="font-display mt-2 text-3xl font-bold tracking-[-0.02em] text-[#080808] sm:text-5xl">
                Official Studio Collateral.
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[#171717]/75 lg:col-span-5">
              Poster layanan resmi dan X-Banner pameran CMC STUDIO yang memadukan estetika film
              analog, aksen cahaya kuning, serta identitas studio. Klik untuk memperbesar.
            </p>
          </motion.div>

          {/* True-Proportion Editorial Display */}
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
            {BRANDING_ASSETS.map((asset, idx) => {
              const colSpan = idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <motion.div
                  key={asset.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={colSpan}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setBrandingLightbox({
                        src: asset.src,
                        title: asset.title,
                        subtitle: asset.format,
                        caption: asset.description,
                      })
                    }
                    className="group relative flex w-full items-center justify-center overflow-hidden border border-[#080808]/10 bg-[#171717] p-6 shadow-[0_24px_50px_-12px_rgba(8,8,8,0.28)] sm:p-10"
                    aria-label={`Inspect ${asset.title}`}
                  >
                    <div className={`w-full overflow-hidden ${asset.aspectClass} max-h-[620px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)]`}>
                      <img
                        src={asset.src}
                        alt={asset.title}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#080808]/90 px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#F4E76E] uppercase">
                      <Maximize2 className="h-3.5 w-3.5" />
                      Inspect
                    </span>
                  </button>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#080808]">
                        {asset.title}
                      </h4>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#171717]/75">
                        {asset.description}
                      </p>
                    </div>
                    <span className="font-editorial shrink-0 text-sm text-[#9A7B2C] italic">
                      {asset.format}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal (Preserved Keyboard Nav & Zoom) */}
      <AnimatePresence>
        {(isPhotoOpen || brandingLightbox) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox preview"
          >
            <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between sm:top-6 sm:right-8 sm:left-8">
              <div className="font-editorial text-base text-[#D6B75A] italic">
                {currentPhoto
                  ? `${currentPhoto.title} — ${(activeIndex ?? 0) + 1} / ${PORTFOLIO_PHOTOS.length}`
                  : brandingLightbox?.subtitle}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="flex h-10 w-10 items-center justify-center border border-[#F8F7F3]/20 bg-[#171717] text-[#F8F7F3] transition-colors hover:border-[#D6B75A] hover:text-[#D6B75A]"
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(null);
                    setBrandingLightbox(null);
                    setZoomed(false);
                  }}
                  className="flex h-10 w-10 items-center justify-center border border-[#F8F7F3]/20 bg-[#171717] text-[#F8F7F3] transition-colors hover:border-[#D6B75A] hover:text-[#D6B75A]"
                  aria-label="Close lightbox"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {isPhotoOpen && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setActiveIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + PORTFOLIO_PHOTOS.length) % PORTFOLIO_PHOTOS.length
                    );
                  }}
                  className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-[#F8F7F3]/20 bg-[#171717]/90 text-[#F8F7F3] transition-colors hover:border-[#D6B75A] hover:text-[#D6B75A] sm:left-8"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % PORTFOLIO_PHOTOS.length
                    );
                  }}
                  className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-[#F8F7F3]/20 bg-[#171717]/90 text-[#F8F7F3] transition-colors hover:border-[#D6B75A] hover:text-[#D6B75A] sm:right-8"
                  aria-label="Next photograph"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="flex max-h-[85vh] max-w-5xl flex-col items-center">
              <div className="overflow-auto bg-black">
                <img
                  src={currentPhoto ? currentPhoto.src : brandingLightbox!.src}
                  alt={currentPhoto ? currentPhoto.alt : brandingLightbox!.title}
                  onClick={() => setZoomed((z) => !z)}
                  className={`max-h-[72vh] w-auto cursor-zoom-in object-contain transition-transform duration-300 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
              </div>
              <div className="mt-4 max-w-2xl text-center">
                <h3 className="font-display text-lg font-bold text-[#F8F7F3]">
                  {currentPhoto ? currentPhoto.title : brandingLightbox!.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F8F7F3]/75">
                  {currentPhoto ? currentPhoto.caption : brandingLightbox!.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
