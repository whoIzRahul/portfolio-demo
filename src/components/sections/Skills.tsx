'use client';

import { motion, type Variants } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiGit,
  SiDocker,
  SiLinux,
  SiFigma,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

type TechItem = {
  name: string;
  icon: React.ReactNode;
  color: string;
};

type SkillGroup = {
  group: string;
  items: TechItem[];
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff' },
      { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { name: 'Redux', icon: <SiRedux />, color: '#764ABC' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
      { name: 'Express', icon: <SiExpress />, color: '#9CA3AF' },
      { name: 'GraphQL', icon: <SiGraphql />, color: '#E10098' },
      { name: 'REST APIs', icon: <TbApi />, color: '#F59E0B' },
    ],
  },
  {
    group: 'Database',
    items: [
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791' },
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'Prisma', icon: <SiPrisma />, color: '#A78BFA' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
      { name: 'Linux', icon: <SiLinux />, color: '#FCC624' },
      { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
    ],
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } },
};

export const Skills = () => {
  return (
    <section id="skills" className="border-t border-slate-100 px-6 py-24 dark:border-slate-800/60">
      <div className="mx-auto max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest text-emerald-500 uppercase"
        >
          04 — Skills
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 mb-12 text-3xl font-bold text-slate-900 dark:text-white"
        >
          Tech I work with
        </motion.h2>

        <div className="space-y-10">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
            >
              <p className="mb-4 text-xs font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500">
                {group.group}
              </p>

              <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                className="flex flex-wrap gap-3"
              >
                {group.items.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={chip}
                    whileHover={{ y: -4, scale: 1.06 }}
                    transition={{ duration: 0.18 }}
                    className="group dark:bg-dark-card flex min-w-20 cursor-default flex-col items-center gap-2.5 rounded-2xl border border-slate-100 bg-gray-200/45 px-5 py-4 transition-all duration-200 hover:border-slate-300 hover:bg-slate-100 hover:shadow-lg hover:shadow-black/5 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/60 dark:hover:shadow-black/20"
                    style={{ '--tech-color': tech.color } as React.CSSProperties}
                  >
                    <p
                      className="text-[28px] transition-all duration-200"
                      style={{ color: tech.color }}
                    >
                      {tech.icon}
                    </p>
                    <p className="text-[11px] font-semibold whitespace-nowrap text-slate-500 transition-colors group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300">
                      {tech.name}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 max-w-xl border-t border-slate-100 pt-10 text-sm text-slate-500 dark:border-slate-800/60 dark:text-slate-500"
        >
          I pick tools based on what the project needs. Comfortable learning new stacks when the
          situation calls for it.
        </motion.p>
      </div>
    </section>
  );
};
