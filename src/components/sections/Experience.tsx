'use client';

import { motion } from 'framer-motion';
import { EXPERIENCE } from '@/lib/data/portfolio';

export const Experience = () => {
  return (
    <section
      id="experience"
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
          02 — Experience
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 mb-14 text-3xl font-bold text-slate-900 dark:text-white"
        >
          Where I&apos;ve worked
        </motion.h2>

        <div className="relative">
          {/* Timeline vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute top-2 bottom-2 left-5 w-px origin-top bg-gradient-to-b from-emerald-500 via-emerald-500/40 to-transparent"
          />

          <div className="space-y-0">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pb-14 pl-16 last:pb-0"
              >
                {/* Dot */}
                <div className="absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-500/10">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="group dark:bg-dark-card rounded-2xl border border-slate-100 bg-white p-6 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:hover:border-emerald-500/30"
                >
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-sm text-slate-500 dark:text-slate-400">at</span>
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-emerald-500 transition-colors hover:text-emerald-600"
                          >
                            {job.company} ↗
                          </a>
                        ) : (
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                            {job.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                      {job.period}
                    </span>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
