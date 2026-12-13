import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppIcon } from './Icons';

const CATEGORIES = [
  {
    id: 'custom-jerseys',
    title: 'Custom Cricket Jerseys',
    description:
      'Tailored match jerseys designed around your team colours, patterns, and squad identity.',
    image: '/images/cat-custom-jerseys.jpg',
    tag: 'Matchwear',
  },
  {
    id: 'team-kits',
    title: 'Cricket Team Kits',
    description:
      'Complete coordinated kits combining jerseys, trousers, and accessories for the full squad.',
    image: '/images/cat-team-kits.jpg',
    tag: 'Full Squad',
  },
  {
    id: 'practice-wear',
    title: 'Cricket Practice Wear',
    description:
      'Comfortable athletic tops and practice tees built for nets, warm-ups, and training days.',
    image: '/images/cat-practice-wear.jpg',
    tag: 'Nets & Drills',
  },
  {
    id: 'training-apparel',
    title: 'Cricket Training Apparel',
    description:
      'Warm-up layers, training tops, and travel-ready sportswear for active cricket teams.',
    image: '/images/cat-training-apparel.jpg',
    tag: 'Training',
  },
];

export function ProductCategories() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="jerseys"
      className="scroll-mt-20 border-y border-slate-200/70 bg-[#F8F9FB] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-block rounded-full bg-[#FEF9C3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#854D0E]">
              Our Collection
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Cricket Sportswear Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#4B5563]">
              Explore match-ready jerseys, full team kits, and everyday practice
              apparel made for cricket squads.
            </p>
          </div>

          <a
            href={SPORTSWEAR_CONFIG.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#6D28D9] transition hover:text-[#5B21B6]"
          >
            <span>Enquire for Team Orders</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C4B5FD] hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F3F5]">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#6D28D9] shadow-sm backdrop-blur-sm">
                  {category.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#111827]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={SPORTSWEAR_CONFIG.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A34A] transition hover:text-[#15803D]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>ENQUIRE ON WHATSAPP</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
