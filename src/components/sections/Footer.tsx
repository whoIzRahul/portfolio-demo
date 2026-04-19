import { PERSON } from '@/lib/data/portfolio';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-100 px-6 py-8 dark:border-slate-800/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-400 dark:text-slate-600">
          © {new Date().getFullYear()}{' '}
          <span className="font-medium text-slate-600 dark:text-slate-400">rahuley</span>. Built
          with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${PERSON.email}`}
            className="text-sm text-slate-400 transition-colors hover:text-emerald-500 dark:text-slate-600 dark:hover:text-emerald-400"
          >
            Email
          </a>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 transition-colors hover:text-emerald-500 dark:text-slate-600 dark:hover:text-emerald-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
