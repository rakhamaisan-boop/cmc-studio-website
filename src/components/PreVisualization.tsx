import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRE_VIS_STAGES } from '../data/projects';

export default function PreVisualization() {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <section
      id="pre-visualization"
      className="relative bg-[#F8F7F3] py-24 text-[#171717] sm:py-32"
    >
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-editorial text-lg text-[#9A7B2C] italic">
              04 — Our Innovation
            </span>
            <h2 className="font-display mt-2 text-4xl leading-[1.02] font-bold tracking-[-0.025em] text-[#080808] sm:text-6xl">
              Visualize{' '}
              <span className="font-editorial font-normal italic">before</span> you create.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#171717]/80 sm:text-base lg:col-span-5">
            Setiap visual yang kuat dimulai dari gambaran yang jelas. Pendekatan AI
            pre-visualization kami menerjemahkan ide Anda menjadi referensi visual sebelum sesi
            produksi berlangsung.
          </p>
        </motion.div>

        {/* Three-Stage Editorial Narrative */}
        <div className="relative mt-16 lg:mt-20">
          {/* Subtle connecting horizontal rule on desktop */}
          <div
            className="pointer-events-none absolute top-9 right-0 left-0 hidden h-[1px] bg-[#080808]/15 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-14">
            {PRE_VIS_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;

              return (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className="group relative cursor-pointer"
                >
                  {/* Stage Numeral Node */}
                  <div className="relative flex items-center gap-4">
                    <span
                      className={`font-editorial inline-flex h-18 w-18 items-center justify-center rounded-full border text-3xl italic transition-all duration-300 ${
                        isActive
                          ? 'border-[#080808] bg-[#080808] text-[#F4E76E]'
                          : 'border-[#080808]/20 bg-[#F8F7F3] text-[#080808] group-hover:border-[#080808]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="text-xs font-medium tracking-[0.14em] text-[#9A7B2C] uppercase">
                      {stage.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display mt-7 text-2xl font-bold tracking-tight text-[#080808] sm:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
                    {stage.description}
                  </p>
                  <p className="font-editorial mt-4 border-l-2 border-[#D6B75A] pl-3.5 text-base text-[#171717]/75 italic">
                    {stage.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
