'use client';

import { motion, type Variants } from 'framer-motion';
import { PERSON } from '@/lib/data/portfolio';

const INFO_CARDS = [
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Based in',
    value: PERSON.location,
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    label: 'Currently',
    value: 'Softup LLC',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: 'Experience',
    value: '3+ Years',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    label: 'Education',
    value: 'Computer Science',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    label: 'Specialty',
    value: 'Full-Stack Web',
  },
  {
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    label: 'Projects Shipped',
    value: '13+',
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const About = () => {
  return (
    <section id="about" className="border-t border-slate-100 px-6 py-24 dark:border-slate-800/60">
      <div className="mx-auto max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-emerald-500 uppercase"
        >
          01 — About
        </motion.span>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Left — Story */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-3xl leading-snug font-bold text-slate-900 dark:text-white"
            >
              I write code that ships <br />
              <span className="text-emerald-500">to production.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400"
            >
              <p>
                I started out as a backend intern at Websoft, writing Node.js APIs and learning
                database design from the ground up. Then joined Softup LLC as a fullstack developer,
                where I now own complete project delivery — from architecture decisions to
                deployment.
              </p>
              <p>
                My work spans e-commerce platforms, news portals, nonprofit websites, and consulting
                firms. Most clients are based in Nepal and the Nepali diaspora community. I care
                about fast load times, clean code, and interfaces that don&apos;t frustrate users.
              </p>
              <p>
                When I&apos;m not shipping something, I&apos;m reading about frontend architecture,
                developer tooling, or exploring side projects.
              </p>
            </motion.div>
          </div>

          {/* Right — Info cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-3"
          >
            {INFO_CARDS.map((card) => (
              <motion.div
                key={card.label}
                variants={item}
                whileHover={{ scale: 1.03, y: -2 }}
                transition={{ duration: 0.2 }}
                className="group dark:bg-dark-card flex cursor-default flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:hover:border-emerald-500/30"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:bg-emerald-900/20">
                  {card.icon}
                </span>
                <div>
                  <p className="mb-0.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                    {card.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {card.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
