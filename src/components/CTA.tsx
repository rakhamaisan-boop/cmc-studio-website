import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-28 text-[#F8F7F3] sm:py-36">
      {/* Dominant Cinematic Photography with Asymmetric Gradient */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/photography/IMG_3822.jpg"
          alt="Candid outdoor proposal photography by CMC STUDIO"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#080808]/60" />
        <div className="light-leak-yellow absolute inset-0 opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="font-editorial text-lg text-[#D6B75A] italic">
            CMC Studio · Jabodetabek
          </span>

          <h2 className="font-display mt-3 text-4xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F8F7F3] sm:text-6xl md:text-7xl">
            Let&apos;s create
            <br />
            something{' '}
            <span className="font-editorial font-normal text-[#D6B75A] italic">
              extraordinary.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#F8F7F3]/85">
            Punya ide konsep foto, video pendek, atau konten brand? Mari wujudkan bersama dari tahap
            pre-visualization hingga produksi.
          </p>

          <div className="mt-9">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-[#D6B75A] px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#080808] uppercase transition-colors duration-300 hover:bg-[#F4E76E]"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
