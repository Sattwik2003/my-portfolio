import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { CAPABILITIES, PROFILE } from '../data/portfolioData';

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, ready }: { children: string; delay: number; ready: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.02em]">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: ready ? 0 : '110%' }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function LocalClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: PROFILE.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="flex items-center gap-2 rounded-full border border-ink px-4 py-2 font-mono text-xs tabular-nums">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      West Bengal · {t} IST
    </p>
  );
}

/** Spinning ring of text around an arrow that jumps to the contact section. */
function HelloBadge({ size = 'h-56 w-56' }: { size?: string }) {
  const text = 'SAY HELLO • LET’S WORK TOGETHER • ';
  return (
    <a href="#contact" aria-label="Say hello: jump to contact" className={`group relative block shrink-0 ${size}`}>
      <motion.svg viewBox="0 0 220 220" className="absolute inset-0" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 22, ease: 'linear' }} aria-hidden>
        <defs>
          <path id="ring" d="M110 110 m-88 0 a88 88 0 1 1 176 0 a88 88 0 1 1 -176 0" />
        </defs>
        <text fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#141413">
          <textPath href="#ring" textLength="548" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      <span className="absolute left-1/2 top-1/2 flex h-[43%] w-[43%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-300 group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="h-[38%] w-[38%] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-10 pt-32 md:px-10">
      {/* right column: fills the space beside the name with things worth reading */}
      <motion.div style={{ y: yFast }} className="absolute right-5 top-[15%] hidden w-[min(25vw,24rem)] lg:block md:right-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
          className="flex flex-col items-end gap-8"
        >
          <LocalClock />
          <HelloBadge />
          <div className="w-full [@media(max-height:800px)]:hidden">
            <p className="eyebrow mb-2">Currently building with</p>
            <ul>
              {CAPABILITIES[0].items.map((it) => (
                <li key={it.name} className="flex items-baseline justify-between gap-4 border-t border-line py-2 text-sm">
                  <span>{it.name}</span>
                  <span className="font-mono text-[11px] text-muted">{it.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* small screens: the right column's clock and badge move above the name */}
      <div className="mb-auto flex items-center justify-between gap-4 lg:hidden [@media(max-height:620px)]:hidden">
        <LocalClock />
        <HelloBadge size="h-32 w-32 md:h-44 md:w-44" />
      </div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.2 }} className="eyebrow mb-6 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
        {PROFILE.availability}
      </motion.p>

      <h1 className="display text-[clamp(4.5rem,min(20vw,29svh),19rem)]">
        <Line delay={0.1} ready={ready}>Sattwik</Line>
        <span className="block overflow-hidden pb-[0.12em] text-accent">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: ready ? 0 : '110%' }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
          >
            Panja
          </motion.span>
        </span>
      </h1>

      <div className="mt-10 grid items-end gap-8 border-t border-ink pt-5 md:grid-cols-[1fr_auto]">
        <p className="max-w-xl pr-10 text-lg leading-snug md:pr-0 md:text-xl">
          {PROFILE.title} from {PROFILE.location}. I build considered interfaces where{' '}
          <strong className="font-bold underline decoration-accent decoration-2 underline-offset-4">motion has a reason.</strong>
        </p>
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          Scroll
          <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            ↓
          </motion.span>
        </div>
      </div>
    </section>
  );
}
