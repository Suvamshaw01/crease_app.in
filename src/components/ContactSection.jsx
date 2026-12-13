import { motion } from 'framer-motion';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppIcon } from './Icons';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-[#F8F9FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12"
        >
          <span className="inline-block rounded-full bg-[#FEF9C3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#854D0E]">
            CHAT WITH US
          </span>

          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            READY TO GEAR UP?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#4B5563]">
            Have a team jersey requirement or a sportswear enquiry? Let&apos;s
            connect.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={SPORTSWEAR_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-pulse inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#16A34A] px-8 py-4 text-base font-bold text-white transition hover:scale-[1.02] hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>ENQUIRE ON WHATSAPP</span>
            </a>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
            GET MORE INFORMATION
          </p>
        </motion.div>
      </div>
    </section>
  );
}
