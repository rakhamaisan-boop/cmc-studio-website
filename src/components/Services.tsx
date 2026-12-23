import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [photography, video, aiPreVis, content] = SERVICES;

  return (
    <section id="services" className="relative bg-[#080808] py-24 text-[#F8F7F3] sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid gap-6 border-b border-[#F8F7F3]/15 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-editorial text-lg text-[#D6B75A] italic">02 — What We Do</span>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.025em] text-[#F8F7F3] sm:text-6xl">
              Our Creative Services.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#F8F7F3]/75 lg:col-span-5">
            Empat layanan terpadu untuk mahasiswa, pemilik UMKM, personal brand, dan kreator di
            Jabodetabek—dari konsep awal hingga hasil akhir siap tayang.
          </p>
        </motion.div>

        {/* SERVICE 01 — PHOTOGRAPHY: Dominant Image-Led Feature */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="grid items-center gap-10 border-b border-[#F8F7F3]/15 py-16 lg:grid-cols-12 lg:gap-14"
        >
          <div className="overflow-hidden bg-[#171717] lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={photography.image}
                alt={photography.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="font-editorial text-3xl text-[#D6B75A] italic">
              {photography.number}
            </span>
            <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8F7F3] sm:text-4xl">
              {photography.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F8F7F3]/75">
              {photography.description}
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#F8F7F3]/85">
              {photography.offerings.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#D6B75A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectService('Photography')}
              className="group mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#D6B75A] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F4E76E] uppercase transition-colors hover:text-white"
            >
              <span>Inquire Photography</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.article>

        {/* SERVICE 02 — VIDEO PRODUCTION: Cinematic Letterbox & Film Sprocket Composition */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="grid items-center gap-10 border-b border-[#F8F7F3]/15 py-16 lg:grid-cols-12 lg:gap-14"
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <span className="font-editorial text-3xl text-[#D6B75A] italic">{video.number}</span>
            <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8F7F3] sm:text-4xl">
              {video.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F8F7F3]/75">{video.description}</p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#F8F7F3]/85">
              {video.offerings.map((item) => (
                <span key={item} className="border-b border-[#F8F7F3]/20 pb-1">
                  {item}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectService('Video Production')}
              className="group mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#D6B75A] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F4E76E] uppercase transition-colors hover:text-white"
            >
              <span>Inquire Video Production</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Cinematic Film Strip Visual (No Fake Video Deliverables) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative overflow-hidden bg-[#171717] p-4 sm:p-6">
              <div className="film-sprockets mb-4 h-3 w-full opacity-55" aria-hidden="true" />
              <div className="relative flex aspect-[21/9] flex-col items-center justify-center border border-[#F8F7F3]/15 bg-[#080808] px-6 text-center">
                <div className="light-leak-yellow pointer-events-none absolute inset-0 opacity-60" />
                <p className="font-editorial relative text-2xl text-[#F8F7F3] italic sm:text-4xl">
                  Rhythm, Motion &amp; Narrative Pacing
                </p>
                <p className="relative mt-2 text-xs tracking-[0.2em] text-[#D6B75A] uppercase">
                  16:9 Cinema · 9:16 Reels · Event Highlights
                </p>
              </div>
              <div className="film-sprockets mt-4 h-3 w-full opacity-55" aria-hidden="true" />
            </div>
          </div>
        </motion.article>

        {/* SERVICE 03 — AI PRE-VISUALIZATION: Minimalist Editorial Storytelling Strip */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="border-b border-[#F8F7F3]/15 py-16"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <span className="font-editorial text-3xl text-[#D6B75A] italic">
                {aiPreVis.number}
              </span>
              <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8F7F3] sm:text-4xl">
                {aiPreVis.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F7F3]/75">
                {aiPreVis.description}
              </p>
              <button
                type="button"
                onClick={() => onSelectService('AI Pre-Visualization')}
                className="group mt-7 inline-flex min-h-[44px] items-center gap-2 border-b border-[#D6B75A] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F4E76E] uppercase transition-colors hover:text-white"
              >
                <span>Plan Your Concept</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  step: 'I',
                  label: 'AI Moodboard',
                  text: 'Menyatukan palet warna, atmosfer cahaya, dan referensi gaya sebelum pemotretan.',
                },
                {
                  step: 'II',
                  label: 'Pose References',
                  text: 'Menentukan sudut kamera, postur, dan gestur agar sesi berjalan nyaman dan terarah.',
                },
                {
                  step: 'III',
                  label: 'Storyboard',
                  text: 'Menyusun alur adegan dan daftar bidikan sehingga tidak ada momen penting yang terlewat.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between bg-[#171717] p-6"
                >
                  <span className="font-editorial text-3xl text-[#D6B75A] italic">
                    {item.step}
                  </span>
                  <div className="mt-8">
                    <h4 className="font-display text-lg font-bold text-[#F8F7F3]">
                      {item.label}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#F8F7F3]/70">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        {/* SERVICE 04 — CONTENT CREATION: Authentic CMC STUDIO Branding & Typography Composition */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="grid items-center gap-10 pt-16 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-5">
            <span className="font-editorial text-3xl text-[#D6B75A] italic">{content.number}</span>
            <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F8F7F3] sm:text-4xl">
              {content.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F8F7F3]/75">{content.description}</p>

            <ul className="mt-6 space-y-2 text-xs text-[#F8F7F3]/85">
              {content.offerings.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-[1px] w-4 bg-[#D6B75A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onSelectService('Content Creation')}
              className="group mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#D6B75A] pb-1 text-xs font-semibold tracking-[0.14em] text-[#F4E76E] uppercase transition-colors hover:text-white"
            >
              <span>Start Content Production</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Authentic Branding-Led Editorial Composition (Uses Official CMC STUDIO Poster + Typography) */}
          <div className="lg:col-span-7">
            <div className="relative grid items-center gap-6 overflow-hidden bg-[#171717] p-6 sm:grid-cols-12 sm:p-8">
              <div className="light-leak-yellow pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative flex justify-center sm:col-span-5">
                <div className="aspect-[3/4] w-48 overflow-hidden bg-[#080808] shadow-2xl sm:w-full">
                  <img
                    src="/assets/branding/poster-cmc-studio.jpg"
                    alt="CMC STUDIO Official Brand Poster for Content Creation"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <div className="relative space-y-4 sm:col-span-7">
                <span className="font-editorial text-sm text-[#D6B75A] italic">
                  Digital Brand Presence
                </span>
                <p className="font-display text-2xl leading-tight font-bold text-[#F8F7F3] sm:text-3xl">
                  Visuals designed for{' '}
                  <span className="font-editorial font-normal text-[#F4E76E] italic">
                    social storytelling
                  </span>{' '}
                  &amp; brand recall.
                </p>
                <p className="text-xs leading-relaxed text-[#F8F7F3]/70">
                  Dari konten di balik layar (BTS) hingga materi promosi Instagram dan TikTok,
                  setiap aset disusun selaras dengan identitas brand Anda.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-[#D6B75A]">
                  <span className="border border-[#D6B75A]/35 px-2.5 py-1">Instagram</span>
                  <span className="border border-[#D6B75A]/35 px-2.5 py-1">TikTok</span>
                  <span className="border border-[#D6B75A]/35 px-2.5 py-1">UMKM &amp; Creators</span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
