import { motion } from 'framer-motion';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppIcon } from './Icons';

export function CustomJerseysSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="teamwear" className="scroll-mt-20 bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF] px-6 py-12 sm:px-12 sm:py-16"
        >
          {/* Warm Yellow Corner Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#FACC15]/25"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF9C3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#854D0E] ring-1 ring-[#FDE047]/80">
                Custom Team Jerseys
              </span>

              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                YOUR TEAM. YOUR COLOURS. YOUR IDENTITY.
              </h2>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#374151]">
                Create a unique cricket jersey design for your team. Get in
                touch to discuss your requirements.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <a
                href={SPORTSWEAR_CONFIG.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-pulse inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#16A34A] px-7 py-4 text-base font-bold text-white transition hover:scale-[1.02] hover:bg-[#15803D]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>ENQUIRE ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
