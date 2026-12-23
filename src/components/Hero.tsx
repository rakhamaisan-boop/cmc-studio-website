import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, shouldReduceMotion ? 0 : 70]);
  const bgScale = useTransform(scrollY, [0, 800], [1.01, shouldReduceMotion ? 1.01 : 1.06]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080808] pt-24 pb-6 sm:pt-32 sm:pb-14"
    >
      {/* Dominant Full-Bleed Photography — Couple & Reflective Pool Clearly Visible */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <img
          src="/assets/photography/IMG_4107.jpg"
          alt="Couple standing beside a reflective pool in Jakarta, photographed by CMC STUDIO"
          className="h-full w-full object-cover object-[36%_58%] brightness-105 contrast-[1.03] sm:object-[center_58%]"
        />
        {/* Mobile: localized top scrim behind upper text block so lower couple stays bright; Desktop: balanced top & bottom edges */}
        <div className="absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#080808]/92 via-[#080808]/68 to-transparent sm:h-64 sm:from-[#080808]/80 sm:via-[#080808]/35" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/90 via-[#080808]/45 to-transparent sm:h-56 sm:via-[#080808]/40" />
        {/* Subtle analog yellow light-leak & film grain */}
        <div className="light-leak-yellow absolute inset-0 opacity-60" />
        <div className="film-grain absolute inset-0 opacity-35" />
      </motion.div>

      {/* Top Band: Headline (and on Mobile, Description + CTAs stay in upper half above the couple) */}
      <div className="relative z-10 mx-auto w-full max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-editorial text-base text-[#F4E76E] italic drop-shadow-sm sm:text-xl"
          >
            CMC Studio — AI-Powered Creative Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-2 text-4xl leading-[0.95] font-bold tracking-[-0.03em] text-[#F8F7F3] drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-[5.25rem]"
          >
            Where Intelligence
            <br />
            <span className="font-editorial font-normal text-[#F4E76E] italic">Meets</span>{' '}
            Aesthetics.
          </motion.h1>
        </div>

        {/* Mobile-only Description & CTAs positioned cleanly in upper half above the couple */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-sm sm:hidden"
        >
          <p className="text-sm leading-relaxed text-[#F8F7F3]/95">
            Visi kreatif, fotografi sinematik, dan{' '}
            <span className="text-[#F4E76E]">AI Pre-Visualization</span> untuk mengubah ide Anda
            menjadi karya visual yang bermakna.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="group inline-flex min-h-[44px] items-center gap-2 bg-[#D6B75A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#080808] uppercase transition-colors duration-300 hover:bg-[#F4E76E]"
            >
              <span>Explore Our Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex min-h-[44px] items-center gap-2 border-b border-[#F8F7F3]/60 pb-1 text-xs font-semibold tracking-[0.14em] text-[#F8F7F3] uppercase transition-colors hover:border-[#F4E76E] hover:text-[#F4E76E]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Band: Desktop/Tablet Supporting Copy & CTAs + Studio Strip */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1300px] px-5 sm:px-8 sm:pt-36 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden flex-col justify-between gap-8 sm:flex lg:flex-row lg:items-end"
        >
          <p className="max-w-md text-base leading-relaxed text-[#F8F7F3]/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
            Visi kreatif, fotografi sinematik, dan{' '}
            <span className="text-[#F4E76E]">AI Pre-Visualization</span> untuk mengubah ide Anda
            menjadi karya visual yang bermakna.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#portfolio"
              className="group inline-flex min-h-[44px] items-center gap-2.5 bg-[#D6B75A] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#080808] uppercase transition-colors duration-300 hover:bg-[#F4E76E]"
            >
              <span>Explore Our Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex min-h-[44px] items-center gap-2 border-b border-[#F8F7F3]/60 pb-1 text-xs font-semibold tracking-[0.14em] text-[#F8F7F3] uppercase transition-colors hover:border-[#F4E76E] hover:text-[#F4E76E]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#F8F7F3]/25 pt-3.5 text-[11px] text-[#F8F7F3]/85 sm:mt-8 sm:gap-4 sm:pt-4 sm:text-xs"
        >
          <span>Photography · Videography · AI Pre-Visualization · Content Creation</span>
          <span>Jabodetabek, Indonesia</span>
        </motion.div>
      </div>
    </section>
  );
}
