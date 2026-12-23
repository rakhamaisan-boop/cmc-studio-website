import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '../data/projects';

export default function Process() {
  return (
    <section id="process" className="relative bg-[#080808] py-24 text-[#F8F7F3] sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-editorial text-lg text-[#D6B75A] italic">
              05 — Our Workflow
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.025em] text-[#F8F7F3] sm:text-6xl">
              From Ideas to Reality.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F8F7F3]/75">
            Alur kerja enam tahap yang menjaga keselarasan visi dari diskusi pertama hingga hasil
            akhir dikirimkan.
          </p>
        </motion.div>

        {/* Responsive Timeline: Vertical on Mobile/Tablet, Horizontal Journey on Desktop */}
        <div className="relative mt-6">
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="pointer-events-none absolute top-6 right-0 left-0 hidden h-[1px] bg-[#F8F7F3]/20 lg:block"
            aria-hidden="true"
          />

          {/* Mobile / Tablet Vertical Connecting Line */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-6 w-[1px] bg-[#F8F7F3]/20 lg:hidden"
            aria-hidden="true"
          />

          <div className="grid gap-10 lg:grid-cols-6 lg:gap-7">
            {PROCESS_STAGES.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative flex items-start gap-5 lg:block"
              >
                {/* Stage Number Circle */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6B75A]/65 bg-[#080808] transition-colors duration-300 group-hover:border-[#F4E76E] group-hover:bg-[#D6B75A]">
                  <span className="font-editorial text-lg font-medium text-[#D6B75A] italic transition-colors group-hover:text-[#080808]">
                    {item.number}
                  </span>
                </div>

                <div className="pt-0.5 lg:pt-0">
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#F8F7F3] lg:mt-5">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F8F7F3]/75 lg:text-xs">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
