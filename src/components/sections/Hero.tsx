'use client';

import { motion, type Variants } from 'framer-motion';
import { PERSON, BIO } from '@/lib/data/portfolio';

/* ── Syntax tokens ── */
const kw = (t: string) => <span className="text-purple-400">{t}</span>;
const prop = (t: string) => <span className="text-emerald-400">{t}</span>;
const str = (t: string) => <span className="text-amber-300">{t}</span>;
const num = (t: string) => <span className="text-orange-400">{t}</span>;
const bool = (t: string) => <span className="text-sky-400">{t}</span>;
const muted = (t: string) => <span className="text-slate-500">{t}</span>;
const varName = (t: string) => <span className="text-sky-300">{t}</span>;

const CODE_LINES = [
  <>
    {kw('const')} {varName('developer')} {muted('= {')}{' '}
  </>,
  <>
    &nbsp;&nbsp;{prop('name')}
    {muted(':')} {str('"Rahul"')}
    {muted(',')}
  </>,
  <>
    &nbsp;&nbsp;{prop('role')}
    {muted(':')} {str('"Fullstack Developer"')}
    {muted(',')}
  </>,
  <>
    &nbsp;&nbsp;{prop('location')}
    {muted(':')} {str('"Kathmandu, Nepal"')}
    {muted(',')}
  </>,
  <>
    &nbsp;&nbsp;{prop('experience')}
    {muted(':')} {str('"3+ years"')}
    {muted(',')}
  </>,
  <>
    &nbsp;&nbsp;{prop('projects')}
    {muted(':')} {num('13')}
    {muted(',')}
  </>,
  <>
    &nbsp;&nbsp;{prop('stack')}
    {muted(': [')}
    {str('"React"')}
    {muted(', ')}
    {str('"Next.js"')}
    {muted(', ')}
    {str('"Node.js"')}
    {muted('],')}
  </>,
  <>
    &nbsp;&nbsp;{prop('available')}
    {muted(':')} {bool('true')}
    {muted(',')}
  </>,
  <>{muted('}')}</>,
];

const lineVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.6 } },
};

const heroLeft: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fadeSlide: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col justify-center px-6 pt-24 pb-16">
      <div className="relative mx-auto w-full max-w-5xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_420px] lg:gap-20">
          {/* ── Left — copy ── */}
          <motion.div variants={heroLeft} initial="hidden" animate="visible">
            <motion.div variants={fadeSlide} className="mb-7 flex items-center gap-2.5">
              <span className="pulse-glow h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium tracking-wide text-emerald-500">
                Available for work
              </span>
            </motion.div>

            <motion.h1
              variants={fadeSlide}
              className="mb-5 text-5xl leading-[1.04] font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-[4.5rem] dark:text-white"
            >
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                Rahul
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.65 }}
                  className="absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full bg-emerald-500"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeSlide}
              className="mb-6 text-xl font-medium text-slate-500 sm:text-2xl dark:text-slate-400"
            >
              {PERSON.title}
            </motion.p>

            <motion.p
              variants={fadeSlide}
              className="mb-10 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
            >
              {BIO}
            </motion.p>

            <motion.div variants={fadeSlide} className="mb-14 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-colors hover:bg-emerald-600"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                Message me →
              </a>
            </motion.div>

            <motion.div
              variants={fadeSlide}
              className="flex items-center gap-8 text-sm text-slate-500"
            >
              {[
                { value: '3+', label: 'years exp.' },
                { value: '13+', label: 'projects' },
                { value: '2', label: 'companies' },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-8">
                  <div>
                    <span className="block text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </span>
                    <span className="text-xs">{stat.label}</span>
                  </div>
                  {i < 2 && <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right — code window ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            {/* Window chrome */}
            <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0d1117] shadow-2xl shadow-black/20">
              <div className="flex items-center gap-2 border-b border-slate-700/50 bg-slate-800/70 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-xs text-slate-500">developer.ts</span>
              </div>

              {/* Code body */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="px-6 py-5 font-mono text-sm leading-7 text-slate-300"
              >
                {CODE_LINES.map((line, i) => (
                  <motion.div key={i} variants={lineVariants}>
                    <span className="mr-4 inline-block w-4 text-right text-xs text-slate-600 select-none">
                      {i + 1}
                    </span>
                    {line}
                    {i === CODE_LINES.length - 1 && (
                      <span className="cursor-blink ml-0.5 inline-block h-4 w-2 bg-emerald-400 align-middle" />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Floating badge below window */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.4 }}
              className="dark:bg-dark-card mt-4 ml-auto flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow dark:border-slate-800"
            >
              <span className="pulse-glow h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Open to opportunities
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
