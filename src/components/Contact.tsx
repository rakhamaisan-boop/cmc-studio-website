import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, AlertCircle, Send } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/services';

interface ContactProps {
  preselectedService?: string;
}

const SERVICE_GROUP = [
  'Photography',
  'Video Production',
  'AI Pre-Visualization',
  'Content Creation',
];

const PACKAGE_GROUP = [
  'Basic Photoshoot',
  'Personal Branding',
  'UMKM Branding',
  'Custom Photoshoot',
];

const ALL_OPTIONS = [...SERVICE_GROUP, ...PACKAGE_GROUP];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  // Construct local date to prevent UTC timezone shift
  const localDate = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(localDate);
}

export default function Contact({ preselectedService }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Photography');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  useEffect(() => {
    if (preselectedService && ALL_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setWhatsappOpened(false);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Nama lengkap wajib diisi.';
    if (!email.trim()) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Mohon masukkan format email yang valid.';
    }
    if (!phone.trim()) {
      nextErrors.phone = 'Nomor WhatsApp wajib diisi.';
    } else if (phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Mohon masukkan nomor WhatsApp yang valid.';
    }
    if (!service) nextErrors.service = 'Silakan pilih layanan atau paket.';
    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description = 'Mohon jelaskan deskripsi project minimal 10 karakter.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setWhatsappOpened(false);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedDate = formatIndonesianDate(preferredDate);

    const detailLines = [
      `Layanan/Paket: ${service}`,
      ...(formattedDate ? [`Tanggal Pilihan: ${formattedDate}`] : []),
    ];

    const messageLines = [
      'Halo CMC STUDIO!',
      '',
      'Saya ingin berkonsultasi mengenai layanan CMC STUDIO.',
      '',
      'DATA PELANGGAN',
      '',
      `Nama: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Nomor WhatsApp: ${phone.trim()}`,
      '',
      'DETAIL PERMINTAAN',
      '',
      ...detailLines,
      '',
      'Deskripsi Project:',
      description.trim(),
      '',
      'Saya ingin mengetahui informasi lebih lanjut mengenai layanan dan penawaran dari CMC STUDIO.',
      '',
      'Terima kasih!',
    ];

    const encodedMessage = encodeURIComponent(messageLines.join('\n'));
    const waLink = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodedMessage}`;

    const openedWindow = window.open(waLink, '_blank', 'noopener,noreferrer');
    if (openedWindow) {
      setWhatsappOpened(true);
    } else {
      window.location.href = waLink;
    }
  };

  return (
    <section id="contact" className="relative bg-[#171717] py-24 text-[#F8F7F3] sm:py-32">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <span className="font-editorial text-lg text-[#D6B75A] italic">
              07 — Get In Touch
            </span>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.025em] text-[#F8F7F3] sm:text-6xl">
              Let&apos;s Connect.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#F8F7F3]/75 sm:text-base">
              Ceritakan kebutuhan sesi foto, video, atau konten Anda. Formulir ini akan langsung
              menyiapkan pesan konsultasi ke WhatsApp resmi CMC STUDIO.
            </p>

            {/* Clean Typographic Contact Channels */}
            <div className="mt-12 divide-y divide-[#F8F7F3]/15 border-t border-b border-[#F8F7F3]/15">
              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#F4E76E]"
              >
                <div>
                  <span className="block text-xs text-[#F8F7F3]/55">WhatsApp</span>
                  <span className="font-display mt-0.5 block text-lg font-semibold">
                    {STUDIO_CONTACT.whatsappDisplay}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#D6B75A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#F4E76E]"
              >
                <div>
                  <span className="block text-xs text-[#F8F7F3]/55">Instagram</span>
                  <span className="font-display mt-0.5 block text-lg font-semibold">
                    {STUDIO_CONTACT.instagramHandle}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#D6B75A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={STUDIO_CONTACT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#F4E76E]"
              >
                <div>
                  <span className="block text-xs text-[#F8F7F3]/55">TikTok</span>
                  <span className="font-display mt-0.5 block text-lg font-semibold">
                    {STUDIO_CONTACT.tiktokHandle}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#D6B75A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="py-5">
                <span className="block text-xs text-[#F8F7F3]/55">Service Area</span>
                <span className="font-display mt-0.5 block text-lg font-semibold">
                  {STUDIO_CONTACT.serviceArea}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Spacious Editorial Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:pl-6">
              <div className="grid gap-8 sm:grid-cols-2">
                {/* Full Name / Nama Lengkap */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium text-[#F8F7F3]/80"
                  >
                    Full Name / Nama Lengkap <span className="text-[#D6B75A]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Nama lengkap Anda"
                    className="mt-2 w-full border-b border-[#F8F7F3]/25 bg-transparent py-3 text-base text-[#F8F7F3] placeholder-[#F8F7F3]/35 transition-colors focus:border-[#D6B75A] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-[#F8F7F3]/80">
                    Email <span className="text-[#D6B75A]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="email@anda.com"
                    className="mt-2 w-full border-b border-[#F8F7F3]/25 bg-transparent py-3 text-base text-[#F8F7F3] placeholder-[#F8F7F3]/35 transition-colors focus:border-[#D6B75A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* WhatsApp Number / Nomor WhatsApp */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-[#F8F7F3]/80">
                    WhatsApp Number / Nomor WhatsApp <span className="text-[#D6B75A]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+62 812-xxxx-xxxx"
                    className="mt-2 w-full border-b border-[#F8F7F3]/25 bg-transparent py-3 text-base text-[#F8F7F3] placeholder-[#F8F7F3]/35 transition-colors focus:border-[#D6B75A] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Interested Service or Package */}
                <div>
                  <label htmlFor="service" className="block text-xs font-medium text-[#F8F7F3]/80">
                    Interested Service or Package / Layanan atau Paket yang Diminati{' '}
                    <span className="text-[#D6B75A]">*</span>
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors({ ...errors, service: undefined });
                    }}
                    className="mt-2 w-full border-b border-[#F8F7F3]/25 bg-[#171717] py-3 text-base text-[#F8F7F3] transition-colors focus:border-[#D6B75A] focus:outline-none"
                  >
                    <optgroup label="SERVICES" className="bg-[#080808] text-[#D6B75A]">
                      {SERVICE_GROUP.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#171717] text-[#F8F7F3]">
                          {opt}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="PACKAGES" className="bg-[#080808] text-[#D6B75A]">
                      {PACKAGE_GROUP.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#171717] text-[#F8F7F3]">
                          {opt}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.service && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Date / Tanggal Pilihan */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs font-medium text-[#F8F7F3]/80"
                  >
                    Preferred Date / Tanggal Pilihan
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-2 w-full border-b border-[#F8F7F3]/25 bg-transparent py-3 text-base text-[#F8F7F3] transition-colors focus:border-[#D6B75A] focus:outline-none"
                  />
                </div>

                {/* Project Description / Deskripsi Project */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="block text-xs font-medium text-[#F8F7F3]/80"
                  >
                    Project Description / Deskripsi Project{' '}
                    <span className="text-[#D6B75A]">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors({ ...errors, description: undefined });
                    }}
                    placeholder="Ceritakan konsep, lokasi di Jabodetabek, atau referensi visual yang Anda bayangkan..."
                    className="mt-2 w-full resize-none border-b border-[#F8F7F3]/25 bg-transparent py-3 text-base text-[#F8F7F3] placeholder-[#F8F7F3]/35 transition-colors focus:border-[#D6B75A] focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>
              </div>

              {whatsappOpened && (
                <div
                  role="status"
                  className="border-l-2 border-[#D6B75A] bg-[#080808]/60 px-4 py-3 text-xs text-[#F4E76E]"
                >
                  Jendela konsultasi WhatsApp telah dibuka dengan detail permintaan Anda.
                </div>
              )}

              <button
                type="submit"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#D6B75A] px-8 py-4 text-xs font-bold tracking-[0.16em] text-[#080808] uppercase transition-colors duration-300 hover:bg-[#F4E76E] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Inquiry via WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
