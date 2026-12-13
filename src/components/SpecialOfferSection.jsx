import { motion } from 'framer-motion';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppIcon } from './Icons';

export function SpecialOfferSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="special-offer"
      aria-label="Special First Order Offer"
      className="scroll-mt-20 bg-white pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-3xl border border-blue-400/30 bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#1E40AF] p-8 text-center text-white shadow-[0_20px_50px_-15px_rgba(29,78,216,0.42)] sm:p-12"
        >
          <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            SPECIAL FIRST ORDER OFFER
          </span>

          <h2 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            GET 7% OFF
          </h2>

          <p className="mt-2 font-heading text-lg font-bold tracking-wide text-white/95 sm:text-2xl">
            ON YOUR FIRST ORDER!
          </p>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-blue-100">
            READY TO GEAR UP? Ask us anything on WhatsApp.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={SPORTSWEAR_CONFIG.whatsapp.claimOfferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-[#1D4ED8] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-sm transition hover:scale-[1.02] hover:bg-[#1E3A8A]"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#FACC15]" />
              <span>CLAIM MY OFFER</span>
            </a>

            <a
              href={SPORTSWEAR_CONFIG.whatsapp.chatOptionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-sm sm:text-base font-bold text-white transition hover:scale-[1.02] hover:bg-white/20"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
