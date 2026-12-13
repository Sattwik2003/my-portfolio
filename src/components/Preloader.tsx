import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const MIN_MS = 1500; // never flash: always show at least this long
const MAX_MS = 5000; // never trap: give up waiting after this long

const status = (p: number) =>
  p >= 100 ? 'Liftoff' : p >= 70 ? 'Ready for launch' : p >= 35 ? 'Checking systems' : 'Fuelling up';


const BODY = 'M24 1 C37 12 39 30 35 43 L13 43 C9 30 11 12 24 1Z';
const TOP = 1; // y of the nose
const BOTTOM = 43; // y of the base

/** The progress meter: a big rocket that fills with fuel from the base up, with a gauge beside it. */
function FuelRocket({ pct }: { pct: number }) {
  const level = BOTTOM - (BOTTOM - TOP) * (pct / 100);
  const shake = (pct / 100) * 2.2;
  return (
    <motion.svg
      viewBox="-16 -2 64 66"
      className="h-[min(58svh,34rem,55vw)] w-auto shrink-0 overflow-visible portrait:h-[min(46svh,34rem,80vw)]"
      aria-hidden
      animate={pct > 8 ? { x: [0, -shake, shake, -shake * 0.6, 0] } : { x: 0 }}
      transition={{ repeat: Infinity, duration: 0.18 }}
    >
      <defs>
        <clipPath id="fuel">
          <rect x={-2} y={level} width={52} height={64 - level} />
        </clipPath>
      </defs>

      {/* gauge: ticks every 10%, labels at 0 / 50 / 100 */}
      {Array.from({ length: 11 }, (_, k) => {
        const y = BOTTOM - ((BOTTOM - TOP) * k) / 10;
        const major = k % 5 === 0;
        return (
          <g key={k}>
            <line x1={major ? -14 : -12} x2={-9} y1={y} y2={y} stroke="#141413" strokeWidth={0.5} opacity={major ? 1 : 0.4} />
            {major && (
              <text x={-15} y={y - 1} fontSize={2.4} fontFamily="JetBrains Mono, monospace" fill="#141413" textAnchor="start">
                {k * 10}
              </text>
            )}
          </g>
        );
      })}
      {/* level marker */}
      <path d={`M-8 ${level} L-4.5 ${level - 1.4} L-4.5 ${level + 1.4}Z`} fill="#e04f2e" />

      {/* flame grows with fuel */}
      {pct > 3 && (
        <motion.g style={{ scaleY: 0.35 + (pct / 100) * 1.5, originY: 0 }}>
          <motion.path
            d="M18 43 L24 61 L30 43Z"
            fill="#ffb454"
            style={{ originY: 0 }}
            animate={{ scaleY: [1, 1.35, 0.9, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 0.4 }}
          />
        </motion.g>
      )}

      <path d="M13 32 L3 45 L13 42Z M35 32 L45 45 L35 42Z" fill="#e04f2e" stroke="#141413" strokeWidth={0.9} strokeLinejoin="round" />
      <path d={BODY} fill="#eae5d9" />
      <path d={BODY} fill="#e04f2e" clipPath="url(#fuel)" />
      <path d={BODY} fill="none" stroke="#141413" strokeWidth={1.1} />

      {/* face */}
      <circle cx={16.5} cy={27} r={2.6} fill="#fff" opacity={0.35} />
      <circle cx={31.5} cy={27} r={2.6} fill="#fff" opacity={0.35} />
      <motion.g
        style={{ originY: '22px' }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ repeat: Infinity, duration: 3.6, times: [0, 0.9, 0.94, 0.98, 1] }}
      >
        <circle cx={19} cy={22} r={4.4} fill="#fff" stroke="#141413" strokeWidth={0.8} />
        <circle cx={29} cy={22} r={4.4} fill="#fff" stroke="#141413" strokeWidth={0.8} />
        <circle cx={19} cy={21} r={2} fill="#141413" />
        <circle cx={29} cy={21} r={2} fill="#141413" />
      </motion.g>
      <path d={pct >= 100 ? 'M19 30 Q24 38 29 30Z' : 'M20 31 Q24 35.5 28 31'} fill={pct >= 100 ? '#141413' : 'none'} stroke="#141413" strokeWidth={1.1} strokeLinecap="round" />
    </motion.svg>
  );
}

/** Counts up while fonts and the page really load, then lifts away like a curtain. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'; // no scrolling behind the curtain
    const release = () => {
      document.documentElement.style.overflow = '';
    };

    const loaded = new Promise<void>((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', () => res(), { once: true });
    });
    let ready = false;
    Promise.all([document.fonts?.ready ?? Promise.resolve(), loaded]).then(() => (ready = true));

    if (reduce) {
      Promise.all([document.fonts?.ready ?? Promise.resolve(), loaded]).then(() => {
        release();
        done.current();
      });
      return release;
    }

    const t0 = performance.now();
    let last = t0;
    let p = 0;
    let raf = 0;
    let finished = false;
    const tick = (now: number) => {
      const el = now - t0;
      const dt = now - last;
      last = now;
      const crawl = 88 * (1 - Math.pow(1 - Math.min(el / 3000, 1), 3)); // eases towards 88 while waiting
      const target = (ready && el >= MIN_MS) || el >= MAX_MS ? 100 : crawl;
      p += (target - p) * Math.min(1, dt * 0.006);
      if (target === 100 && p > 99.4) p = 100;
      setPct(p);
      if (p >= 100 && !finished) {
        finished = true;
        setTimeout(() => {
          release();
          done.current();
        }, 450);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      release();
    };
  }, [reduce]);

  if (reduce) return null;
  const n = Math.round(pct);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col rounded-b-[2.5rem] bg-paper px-5 py-6 md:px-10 md:py-8"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
      role="progressbar"
      aria-label="Loading"
      aria-valuenow={n}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="flex items-center justify-between">
        <span className="display text-3xl">SP.</span>
        <span className="eyebrow">Portfolio {new Date().getFullYear()}</span>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-between gap-6 py-4 portrait:flex-col-reverse portrait:justify-center">
        <motion.p exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.4 }} className="display text-[clamp(4rem,min(25vw,40svh),24rem)] leading-[0.8] tabular-nums">
          {n}
          <span className="text-accent">%</span>
        </motion.p>
        {/* the rocket is the gauge; on exit it blasts off ahead of the curtain */}
        <motion.div
          exit={{ y: '-140vh' }}
          transition={{ duration: 0.85, ease: [0.55, 0, 0.9, 0.45] }}
          className="mr-2 md:mr-[8vw] portrait:mr-0"
        >
          <FuelRocket pct={pct} />
        </motion.div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs">
        <span>{status(n)}</span>
        <span className="text-muted">Sattwik Panja</span>
      </div>
    </motion.div>
  );
}
