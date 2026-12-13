import { motion } from 'framer-motion';
import { Layers, Palette, ShieldCheck, Users } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HIGHLIGHTS = [
  {
    icon: Palette,
    title: 'Custom Team Designs',
    description:
      'Every team has its own style. Choose your colour combinations, collar styles, and layout tailored for your squad.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Cricket Looks',
    description:
      'Clean silhouettes and sharp athletic finishing so your team steps onto the pitch looking unified and confident.',
  },
  {
    icon: Layers,
    title: 'Comfortable Sportswear',
    description:
      'Practical cuts made for batting, bowling, and fielding across long match days and intense practice sessions.',
  },
  {
    icon: Users,
    title: 'Team Identity & Matching Kits',
    description:
      'Keep your entire squad aligned with coordinated match jerseys, practice tees, and matching cricket training apparel.',
  },
];

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full bg-[#F5F3FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
            Why Choose Our Sportswear
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            MADE FOR YOUR TEAM.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
            Thoughtfully designed cricket apparel focused on team unity, comfort,
            and clean matchday presentation.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#DDD6FE] hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#6D28D9]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
