import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative scroll-mt-20 bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F3FF] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#6D28D9] ring-1 ring-[#DDD6FE]">
            <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
            Custom Cricket Apparel
          </span>

          <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            BUILT FOR THE GAME.
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#4B5563]">
            Premium Cricket Sportswear. Custom Team Jerseys. Made for Every
            Match.
          </p>
          <p className="mt-2 max-w-xl text-sm sm:text-base font-medium text-[#6D28D9]">
            Premium Cricket Sportswear for Teams That Play to Win.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SPORTSWEAR_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-pulse inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#16A34A] px-6 py-4 text-sm sm:text-base font-bold text-white transition hover:scale-[1.02] hover:bg-[#15803D] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>ENQUIRE ON WHATSAPP</span>
            </a>

            <a
              href={SPORTSWEAR_CONFIG.whatsapp.claimOfferUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <span>
                CLAIM MY OFFER – GET{' '}
                <span className="text-[#FACC15]">7% OFF</span>
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 text-sm text-[#4B5563]">
            <span>Want team kit details?</span>
            <a
              href={SPORTSWEAR_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-heading font-bold text-[#6D28D9] underline decoration-[#FACC15] decoration-2 underline-offset-4 transition hover:text-[#5B21B6]"
            >
              <span>CHAT WITH US</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Realistic Sportswear Photography */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F5F7] shadow-[0_20px_50px_-15px_rgba(17,24,39,0.14)]">
            <img
              src="/images/hero-cricket-jersey.jpg"
              alt="Custom cricket sportswear jersey designed for team matches"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                  Match-Ready Teamwear
                </p>
                <p className="text-sm font-medium text-[#111827]">
                  Custom Cricket Jerseys &amp; Squad Kits
                </p>
              </div>
              <a
                href={SPORTSWEAR_CONFIG.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF9C3] px-3.5 py-2 text-xs font-bold text-[#854D0E] ring-1 ring-[#FDE047] transition hover:bg-[#FEF08A]"
              >
                <span>GET MORE INFORMATION</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
