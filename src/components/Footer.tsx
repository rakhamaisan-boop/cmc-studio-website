import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/services';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'AI Pre-Vis', href: '#pre-visualization' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] pt-20 pb-12 text-[#F8F7F3]">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-[#F8F7F3]/15 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="h-14 w-20 overflow-hidden bg-black p-1">
                <img
                  src="/assets/logo/cmc-logo.jpg"
                  alt="CMC STUDIO Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#F8F7F3]">
                  CMC STUDIO
                </p>
                <p className="font-editorial text-sm text-[#D6B75A] italic">
                  {STUDIO_CONTACT.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F8F7F3]/65">
              AI-Powered Creative Studio specializing in photography, videography, visual concept
              development, and digital content production in {STUDIO_CONTACT.serviceArea}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-4">
            <h3 className="font-editorial text-base text-[#D6B75A] italic">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F8F7F3]/75 transition-colors hover:text-[#F4E76E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-base text-[#D6B75A] italic">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[#F8F7F3]/75 transition-colors hover:text-[#F4E76E]"
                >
                  <span>Instagram {STUDIO_CONTACT.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[#F8F7F3]/75 transition-colors hover:text-[#F4E76E]"
                >
                  <span>TikTok {STUDIO_CONTACT.tiktokHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[#F8F7F3]/75 transition-colors hover:text-[#F4E76E]"
                >
                  <span>WhatsApp {STUDIO_CONTACT.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#F8F7F3]/55 sm:flex-row">
          <p>© 2026 CMC STUDIO. ALL RIGHTS RESERVED.</p>
          <p>{STUDIO_CONTACT.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
