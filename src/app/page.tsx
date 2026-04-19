import {
  Nav,
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Contact,
  Footer,
} from '@/components/sections';

const Blob = ({ className, gradient }: { className: string; gradient: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute rounded-full ${className}`}
    style={{ background: gradient }}
  />
);

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden">
        {/* ── Hero ── */}
        <div className="relative">
          <Blob
            className="top-0 -right-40 h-200 w-200"
            gradient="radial-gradient(circle, rgba(16,185,129,0.28) 0%, rgba(16,185,129,0.10) 38%, transparent 68%)"
          />
          <Blob
            className="bottom-0 -left-32 h-125 w-125"
            gradient="radial-gradient(circle, rgba(14,165,233,0.18) 0%, rgba(20,184,166,0.06) 45%, transparent 70%)"
          />
          <Hero />
        </div>

        {/* ── About — stronger slate-100 band ── */}
        <div className="relative bg-gray-200/20 dark:bg-white/2.5">
          {/* <Blob
            className="top-10 -left-48 h-155 w-155"
            gradient="radial-gradient(circle, rgba(14,165,233,0.22) 0%, rgba(20,184,166,0.08) 40%, transparent 68%)"
          /> */}
          <Blob
            className="top-0 -right-24 h-105 w-120"
            gradient="radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 65%)"
          />
          <About />
        </div>

        {/* ── Experience ── */}
        <div className="relative">
          <Blob
            className="top-12 -left-32 h-[560px] w-[560px]"
            gradient="radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 62%)"
          />
          <Blob
            className="bottom-0 left-1/4 h-[300px] w-[400px]"
            gradient="radial-gradient(ellipse, rgba(16,185,129,0.10) 0%, transparent 70%)"
          />
          <Experience />
        </div>

        {/* ── Projects — large section, more blobs ── */}
        <div className="relative bg-gray-200/20 dark:bg-white/2.5">
          <Blob
            className="top-0 left-1/2 h-120 w-135 -translate-y-1/2"
            gradient="radial-gradient(circle, rgba(16,185,129,0.20) 0%, rgba(16,185,129,0.06) 45%, transparent 70%)"
          />
          <Blob
            className="-right-32 bottom-20 h-125 w-125"
            gradient="radial-gradient(circle, rgba(14,165,233,0.16) 0%, transparent 65%)"
          />
          <Projects />
        </div>

        {/* ── Skills ── */}
        <div className="relative">
          <Blob
            className="-right-36 -bottom-10 h-130 w-130"
            gradient="radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 65%)"
          />
          <Blob
            className="top-12 -left-24 h-105 w-105"
            gradient="radial-gradient(circle, rgba(14,165,233,0.20) 0%, transparent 62%)"
          />
          <Skills />
        </div>

        {/* ── Contact ── */}
        <div className="relative bg-slate-100/70 dark:bg-white/2.5">
          <Blob
            className="top-8 -left-44 h-160 w-160"
            gradient="radial-gradient(circle, rgba(14,165,233,0.14) 0%, transparent 65%)"
          />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
