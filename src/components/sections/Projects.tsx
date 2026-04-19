'use client';

import { motion, type Variants } from 'framer-motion';
import { PROJECTS } from '@/lib/data/portfolio';

const CATEGORY_COLORS: Record<string, string> = {
  'E-commerce': 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
  'Travel & Adventure': 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
  Bookstore: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
  'Media & News': 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
  Organization: 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400',
  Education: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
  Corporate: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
  Consulting: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
  Foundation: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
};

const CATEGORY_BORDER: Record<string, string> = {
  'E-commerce': 'group-hover:border-emerald-500/50',
  'Travel & Adventure': 'group-hover:border-sky-500/50',
  Bookstore: 'group-hover:border-amber-500/50',
  'Media & News': 'group-hover:border-purple-500/50',
  Organization: 'group-hover:border-teal-500/50',
  Education: 'group-hover:border-orange-500/50',
  Corporate: 'group-hover:border-slate-400/50',
  Consulting: 'group-hover:border-rose-500/50',
  Foundation: 'group-hover:border-indigo-500/50',
};

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const Projects = () => {
  return (
    <section
      id="projects"
      className="border-t border-slate-100 px-6 py-24 dark:border-slate-800/60"
    >
      <div className="mx-auto max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-emerald-500 uppercase"
        >
          03 — Projects
        </motion.span>

        <div className="mt-4 mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold text-slate-900 dark:text-white"
          >
            Things I&apos;ve built
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono text-sm text-slate-400 dark:text-slate-500"
          >
            {PROJECTS.length} live in production
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project, i) => {
            const borderColor =
              CATEGORY_BORDER[project.category] ?? 'group-hover:border-slate-400/50';
            const badgeColor = CATEGORY_COLORS[project.category] ?? CATEGORY_COLORS.Corporate;

            return (
              <motion.a
                key={project.name}
                variants={card}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`group dark:bg-dark-card relative flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 ${borderColor} overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30`}
              >
                {/* Watermark number */}
                <span className="pointer-events-none absolute -top-3 right-3 text-7xl font-black text-slate-100 transition-colors duration-300 select-none group-hover:text-emerald-100 dark:text-slate-800/70 dark:group-hover:text-emerald-900/30">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative flex items-start justify-between gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${badgeColor}`}
                  >
                    {project.category}
                  </span>
                  <span className="mt-0.5 shrink-0 text-slate-300 transition-colors duration-200 group-hover:text-emerald-500 dark:text-slate-700">
                    <ArrowIcon />
                  </span>
                </div>

                <div className="relative">
                  <h3 className="text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-emerald-500 dark:text-white dark:group-hover:text-emerald-400">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.description}
                  </p>
                </div>

                <p className="relative mt-auto truncate border-t border-slate-100 pt-2 text-xs text-slate-300 dark:border-slate-800 dark:text-slate-700">
                  {project.url.replace('https://', '')}
                </p>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
