import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const INTRO_STORAGE_KEY = 'cmc_studio_intro_seen';

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(INTRO_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const duration = shouldReduceMotion ? 450 : 1650;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Ignore storage restrictions
      }
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion, onComplete]);

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cmc-loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] px-6"
          aria-label="CMC Studio intro"
          role="status"
        >
          {/* Subtle golden ambient lighting */}
          <div
            className="pointer-events-none absolute inset-0 gold-ambient-glow opacity-75"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative mb-6 w-48 sm:w-56">
              <img
                src="/assets/logo/cmc-logo.jpg"
                alt="CMC STUDIO Official Logo"
                className="h-auto w-full object-contain mix-blend-lighten"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.25, duration: 0.5 }}
              className="font-display text-[11px] font-semibold tracking-[0.35em] text-[#D6B75A] uppercase"
            >
              Where Intelligence Meets Aesthetics
            </motion.p>

            {/* Minimal loading bar */}
            <div className="mt-8 h-[1px] w-44 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full bg-gradient-to-r from-[#D6B75A]/40 via-[#F4E76E] to-[#D6B75A]"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={handleDismiss}
            className="absolute bottom-8 text-[11px] tracking-[0.25em] text-[#B7B7B7]/70 uppercase transition-colors hover:text-[#D6B75A]"
          >
            Enter Studio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
