import { motion } from 'framer-motion';

const PILLARS = [
  {
    number: '01',
    title: 'Creative Direction',
    detail: 'Arahan visual yang matang dan disesuaikan dengan karakter setiap klien.',
  },
  {
    number: '02',
    title: 'Visual Storytelling',
    detail: 'Momen autentik yang dirangkai dengan pendekatan sinematik.',
  },
  {
    number: '03',
    title: 'AI Innovation',
    detail: 'Konsep visual dipetakan terlebih dahulu sebelum produksi dimulai.',
  },
  {
    number: '04',
    title: 'Visual Excellence',
    detail: 'Komposisi, pencahayaan, dan olah warna yang konsisten dan rapi.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#F1EEE7] py-24 text-[#080808] sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Magazine Portrait Spread */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden bg-[#080808]">
              <div className="aspect-[2/3] w-full overflow-hidden">
                <img
                  src="/assets/photography/100-2.png"
                  alt="Minimalist architectural couple photography on white stairs by CMC STUDIO"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[11px] text-[#F8F7F3]/75">
                <span className="font-editorial italic">Beyond the Frame</span>
                <span>Jakarta Outdoor Session</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-4"
          >
            <div className="flex items-center justify-between border-b border-[#080808]/15 pb-4">
              <span className="text-xs font-medium tracking-[0.16em] text-[#080808]/70 uppercase">
                01 — About The Studio
              </span>
              <span className="font-editorial text-base text-[#9A7B2C] italic">
                Jabodetabek, Indonesia
              </span>
            </div>

            <h2 className="font-display mt-8 text-4xl leading-[1.02] font-bold tracking-[-0.025em] text-[#080808] sm:text-6xl">
              We turn ideas into{' '}
              <span className="font-editorial font-normal italic">meaningful</span> visual stories.
            </h2>

            <div className="mt-8 grid gap-6 text-base leading-relaxed text-[#171717]/85 sm:grid-cols-2">
              <p>
                CMC STUDIO adalah studio kreatif berbasis AI yang berfokus pada fotografi,
                videografi, pengembangan konsep visual, dan produksi konten digital di wilayah
                Jabodetabek.
              </p>
              <p>
                Kami percaya setiap karya visual yang kuat berawal dari ide yang jelas. Melalui
                arahan kreatif dan AI pre-visualization, klien dapat memahami gambaran visualnya
                sebelum proses produksi berjalan.
              </p>
            </div>

            {/* Clean Typographic Pillars */}
            <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-[#080808]/15 pt-10 sm:grid-cols-2">
              {PILLARS.map((item) => (
                <div key={item.number} className="group">
                  <div className="flex items-baseline gap-3">
                    <span className="font-editorial text-2xl font-medium text-[#9A7B2C] italic">
                      {item.number}
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#080808]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#171717]/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
