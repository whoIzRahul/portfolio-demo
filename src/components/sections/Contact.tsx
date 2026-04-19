'use client';

import { motion } from 'framer-motion';
import { PERSON } from '@/lib/data/portfolio';

const ArrowUpRight = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const LINKS = [
  {
    label: 'Send an email',
    value: PERSON.email,
    href: `mailto:${PERSON.email}`,
    description: 'Best for project inquiries & opportunities',
  },
  {
    label: 'View on GitHub',
    value: 'github.com/whoIzRahul',
    href: PERSON.github,
    description: 'Browse my open-source work & activity',
    external: true,
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="border-t border-slate-100 px-6 py-24 dark:border-slate-800/60">
      <div className="mx-auto max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-emerald-500 uppercase"
        >
          05 — Contact
        </motion.span>

        <div className="mt-8 grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_auto] lg:gap-24">
          {/* Left — headline */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mb-6 text-4xl leading-[1.08] font-bold text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Have an idea?
              <br />
              <span className="text-emerald-500">Let&apos;s talk.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-400"
            >
              Whether it&apos;s a freelance project, a full-time role, or just a question — my inbox
              is open. I read every message and reply to most of them.
            </motion.p>
          </div>

          {/* Right — contact links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4 lg:min-w-[340px]"
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link.value}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group dark:bg-dark-card flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-slate-800 dark:hover:border-emerald-500/50"
              >
                <div className="overflow-hidden">
                  <p className="mb-1 text-[10px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
                    {link.label}
                  </p>
                  <p className="truncate font-semibold text-slate-900 transition-colors duration-200 group-hover:text-emerald-500 dark:text-white">
                    {link.value}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                    {link.description}
                  </p>
                </div>
                <span className="text-slate-300 transition-colors duration-200 group-hover:text-emerald-500 dark:text-slate-600">
                  <ArrowUpRight />
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom — subtle tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-sm text-slate-400 dark:text-slate-600"
        >
          Based in Kathmandu, Nepal · Available for remote work worldwide
        </motion.p>
      </div>
    </section>
  );
};
