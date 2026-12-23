import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PACKAGES } from '../data/services';

interface PackagesProps {
  onSelectPackage: (packageName: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  return (
    <section id="packages" className="relative bg-[#F1EEE7] py-24 text-[#080808] sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid gap-6 border-b border-[#080808]/15 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-editorial text-lg text-[#9A7B2C] italic">
              06 — Our Packages
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.025em] text-[#080808] sm:text-6xl">
              Find Your Creative Package.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#171717]/75 lg:col-span-5">
            Pilih kategori layanan yang paling sesuai dengan kebutuhan Anda. Setiap sesi disesuaikan
            melalui konsultasi langsung—hubungi kami untuk penawaran yang tepat.
          </p>
        </motion.div>

        {/* Editorial Horizontal Package List */}
        <div className="divide-y divide-[#080808]/15">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group grid items-center gap-6 py-9 transition-colors lg:grid-cols-12 lg:gap-10"
            >
              {/* Number + Name */}
              <div className="flex items-baseline gap-5 lg:col-span-4">
                <span className="font-editorial text-3xl text-[#9A7B2C] italic">
                  {pkg.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#080808] sm:text-3xl">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#9A7B2C]">{pkg.tagline}</p>
                </div>
              </div>

              {/* Description + Audience */}
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#171717]/80">{pkg.description}</p>
                <p className="mt-2.5 text-xs text-[#171717]/60">
                  <span className="font-semibold text-[#080808]">Cocok untuk:</span>{' '}
                  {pkg.suitableFor}
                </p>
              </div>

              {/* Action */}
              <div className="lg:col-span-3 lg:text-right">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#080808] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F8F7F3] uppercase transition-colors duration-300 hover:bg-[#D6B75A] hover:text-[#080808]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
