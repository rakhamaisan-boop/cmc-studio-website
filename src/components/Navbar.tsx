import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'portfolio', label: 'PORTFOLIO', href: '#portfolio' },
  { id: 'process', label: 'OUR PROCESS', href: '#process' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#F8F7F3]/10 bg-[#080808]/92 py-3.5 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#080808]/75 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1300px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="CMC STUDIO Home"
        >
          <div className="h-9 w-13 overflow-hidden bg-black p-0.5">
            <img
              src="/assets/logo/cmc-logo.jpg"
              alt="CMC STUDIO"
              className="h-full w-full object-contain"
            />
          </div>
          <span className="font-display text-sm font-bold tracking-[0.12em] text-[#F8F7F3] transition-colors group-hover:text-[#D6B75A] sm:text-base">
            CMC STUDIO
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative py-1 text-xs font-medium tracking-[0.12em] transition-colors ${
                  isActive ? 'text-[#D6B75A]' : 'text-[#F8F7F3]/75 hover:text-[#F8F7F3]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#D6B75A]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="group hidden items-center gap-2 border-b border-[#D6B75A] pb-1 text-xs font-semibold tracking-[0.12em] text-[#F4E76E] uppercase transition-colors hover:text-[#F8F7F3] sm:inline-flex"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F7F3]/20 bg-[#171717] text-[#F8F7F3] transition-colors hover:border-[#D6B75A] hover:text-[#D6B75A] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#F8F7F3]/12 bg-[#080808]/98 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-[1300px] flex-col gap-1 px-6 py-6"
              aria-label="Mobile navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`flex items-center justify-between border-b border-[#F8F7F3]/10 py-3.5 text-sm font-medium tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#D6B75A]' : 'text-[#F8F7F3]/75 hover:text-[#F8F7F3]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-editorial text-xs text-[#D6B75A] italic">
                      {isActive ? 'Active' : '→'}
                    </span>
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="mt-5 flex items-center justify-center gap-2 bg-[#D6B75A] px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#080808] uppercase transition-colors hover:bg-[#F4E76E]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
