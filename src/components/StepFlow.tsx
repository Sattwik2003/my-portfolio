import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Zip } from './Zip';
import { SpaceBackground } from './SpaceBackground';
import { roadGeom, useInRoad } from './zipState';

const STEPS = [
  { t: 'Discover', d: 'Goals, audience, constraints. I ask the boring questions first so the interesting work lands.', out: 'Brief & scope' },
  { t: 'Define', d: 'Structure, content and flows mapped on paper: what the page says, in what order, and why.', out: 'Sitemap & wireframes' },
  { t: 'Design', d: 'Type, colour and motion principles set once as tokens, then applied everywhere.', out: 'Design system' },
  { t: 'Develop', d: 'Typed React components, real data, accessible by default. Backend where the product needs one.', out: 'Working build' },
  { t: 'Deliver', d: 'Performance pass, reduced-motion checks, cross-device QA, then launch and iterate.', out: 'Live product' },
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Leg = [number, number, number, number]; // [pull out of A, pull into B, sideways bulge at A, at B]
type Layout = { xs: number[]; rows: number[]; legs: Leg[] };

/** A fresh, random route every load. Planets get random x-positions and row heights, each leg its own
 *  bulge. Layouts that zig-zag in a strict left/right pattern or are too narrow are thrown away. */
function makeLayout(n: number): Layout {
  let best: Layout | null = null;
  for (let tries = 0; tries < 60; tries++) {
    const xs = [rand(0.08, 0.5)];
    while (xs.length < n) {
      let c = rand(0.08, 0.62);
      for (let k = 0; k < 20 && !(Math.abs(c - xs[xs.length - 1]) >= 0.14 && Math.abs(c - xs[xs.length - 1]) <= 0.46); k++) c = rand(0.08, 0.62);
      xs.push(c);
    }
    const dirs = xs.slice(1).map((x, i) => x > xs[i]);
    const alternating = dirs.every((d, i) => i === 0 || d !== dirs[i - 1]);
    const spread = Math.max(...xs) - Math.min(...xs);
    const rows = xs.map(() => Math.round(rand(240, 330)));
    const legs: Leg[] = xs.slice(1).map(() => {
      let k1 = rand(0.78, 0.95);
      let k2 = rand(0.78, 0.95);
      if (k1 + k2 > 1.75) {
        k1 *= 0.92;
        k2 *= 0.92;
      }
      return [k1, k2, rand(-70, 15), rand(-90, 70)]; // bulge at A leans away from A's text
    });
    best = { xs, rows, legs };
    if (!alternating && spread >= 0.3) return best;
  }
  return best!;
}
const ROW_MOBILE = 250;

type Pt = { x: number; y: number };

/** Five hand-built planets, one per step. 76px, flat colour plus a shaded crescent. */
function Planet({ k }: { k: number }) {
  const R = 22;
  const c = 38;
  const crescent = `M ${c} ${c - R} A ${R} ${R} 0 0 1 ${c} ${c + R} A ${R * 0.62} ${R} 0 0 0 ${c} ${c - R} Z`;
  const base = ['#b9b5ab', '#f0a65a', '#e8d29a', '#4f8ff0', '#e04f2e'][k];
  return (
    <svg viewBox="0 0 76 76" className="h-full w-full" aria-hidden>
      <clipPath id={`pl${k}`}>
        <circle cx={c} cy={c} r={R} />
      </clipPath>
      {k === 2 && <ellipse cx={c} cy={c} rx={36} ry={9} fill="none" stroke="#f4f1ea" strokeWidth={3} transform={`rotate(-18 ${c} ${c})`} opacity={0.55} />}
      <circle cx={c} cy={c} r={R} fill={base} />
      <g clipPath={`url(#pl${k})`}>
        {k === 0 && (
          <>
            <circle cx={30} cy={30} r={5} fill="#9c978c" />
            <circle cx={46} cy={40} r={7} fill="#9c978c" />
            <circle cx={33} cy={47} r={3.5} fill="#9c978c" />
          </>
        )}
        {k === 1 && (
          <>
            <rect x={14} y={27} width={48} height={5} fill="#d9833a" />
            <rect x={14} y={38} width={48} height={7} fill="#d9833a" />
            <rect x={14} y={49} width={48} height={4} fill="#fbd3a0" />
          </>
        )}
        {k === 2 && <rect x={14} y={34} width={48} height={5} fill="#cfb676" />}
        {k === 3 && (
          <>
            <path d="M24 28 q8 -6 14 2 q-2 8 -10 8 q-6 -2 -4 -10Z" fill="#5fbf7a" />
            <path d="M42 44 q8 -4 10 4 q-4 6 -10 2Z" fill="#5fbf7a" />
          </>
        )}
        {k === 4 && (
          <>
            <circle cx={32} cy={33} r={4} fill="#f08a62" />
            <circle cx={46} cy={46} r={6} fill="#b83b1e" />
            <circle cx={30} cy={48} r={3} fill="#b83b1e" />
          </>
        )}
      </g>
      <path d={crescent} fill="#141413" opacity={0.3} />
      {k === 2 && (
        <path d={`M ${c - 35} ${c + 3} A 36 9 0 0 0 ${c + 35} ${c - 3}`} fill="none" stroke="#f4f1ea" strokeWidth={3} transform={`rotate(-18 ${c} ${c}) translate(0 3)`} opacity={0.9} />
      )}
      {k === 4 && (
        <g>
          <line x1={38} y1={16} x2={38} y2={2} stroke="#f4f1ea" strokeWidth={2} />
          <path d="M38 2 L50 6 L38 10Z" fill="#f4f1ea" />
        </g>
      )}
    </svg>
  );
}

const LINES = [
  "Hi, I'm Zip! Scroll and I'll show you how an idea ships.",
  'Discover: we start with the boring questions.',
  'Define: structure and flow before any pixels.',
  'Design: tokens first, then reuse them everywhere.',
  'Develop: typed, accessible, real data.',
  'Deliver! Shipped. Got another idea?',
];

/** Roadmap: an SVG path that draws itself on scroll, with a marker riding its tip. */
export function StepFlow() {
  const reduce = useReducedMotion();
  const inRoad = useInRoad();
  const box = useRef<HTMLDivElement>(null);
  const pathEl = useRef<SVGPathElement>(null);
  const [w, setW] = useState(0);
  const wide = w >= 768;
  const [layout] = useState(() => makeLayout(STEPS.length));
  const rows = wide ? layout.rows : layout.rows.map(() => ROW_MOBILE);
  const h = rows.reduce((a, b) => a + b, 0);

  useLayoutEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Node positions: a zig-zag on desktop, a single left rail on mobile.
  const pts: Pt[] = useMemo(
    () =>
      STEPS.map((_, i) => ({
        x: wide ? w * layout.xs[i] : 40,
        y: rows.slice(0, i).reduce((a, b) => a + b, 0) + rows[i] / 2,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [w, wide],
  );

  const d = useMemo(() => {
    if (!w) return '';
    let s = `M ${pts[0].x} 0 L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      // Long vertical tangents at both ends: the line hugs each planet and only sweeps
      // sideways in the gap between rows, so it never cuts through a write-up.
      const dy = b.y - a.y;
      const [k1, k2, o1, o2] = wide ? layout.legs[i - 1] : [0.9, 0.9, 0, 0];
      s += ` C ${a.x + o1} ${a.y + dy * k1} ${b.x + o2} ${b.y - dy * k2} ${b.x} ${b.y}`;
    }
    return s;
  }, [pts, w]);

  useLayoutEffect(() => {
    roadGeom.start = { x: pts[0].x, y: 0 };
    roadGeom.end = { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
  }, [pts]);

  // How far along the path (0–1) each node sits, so a step lights up when the line reaches it.
  const [marks, setMarks] = useState<number[]>([]);
  useLayoutEffect(() => {
    const p = pathEl.current;
    if (!p || !d) return;
    const len = p.getTotalLength();
    const out = pts.map((pt) => {
      let lo = 0;
      let hi = len;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        if (p.getPointAtLength(mid).y < pt.y) lo = mid;
        else hi = mid;
      }
      return hi / len;
    });
    setMarks(out);
  }, [d, pts]);

  const { scrollYProgress } = useScroll({ target: box, offset: ['start 65%', 'end 70%'] });
  const prog = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);
  const heading = useMotionValue(180);
  const [active, setActive] = useState(-1);
  const [side, setSide] = useState<1 | -1>(1);

  const place = (v: number) => {
    const p = pathEl.current;
    if (!p || !d) return;
    const len = p.getTotalLength();
    const at = Math.max(0, Math.min(1, v)) * len;
    const pt = p.getPointAtLength(at);
    dotX.set(pt.x);
    dotY.set(pt.y);
    setSide(pt.x > w / 2 ? -1 : 1); // keep the bubble on the open side
    // nose follows the direction of travel (art is drawn nose-up, so +90°)
    const ahead = p.getPointAtLength(Math.min(len, at + 2));
    const behind = p.getPointAtLength(Math.max(0, at - 2));
    if (ahead.x !== behind.x || ahead.y !== behind.y) {
      heading.set((Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI + 90);
    }
  };

  // put Zip on the path as soon as it exists, not only after the first scroll tick
  useLayoutEffect(() => {
    place(prog.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d]);

  useMotionValueEvent(prog, 'change', (v) => {
    place(v);
    let a = -1;
    marks.forEach((m, i) => {
      if (v >= m - 0.002) a = i;
    });
    setActive(a);
  });

  const on = (i: number) => reduce || i <= active;

  return (
    <section id="process" className="relative z-10 rounded-t-[2.5rem] bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <SpaceBackground />
      <div className="relative mb-10 max-w-5xl">
        <p className="eyebrow mb-4 !text-paper/60">( Step flow )</p>
        <h2 className="display text-[clamp(3.5rem,9vw,8.5rem)]">
          How an idea <em className="text-accent">ships.</em>
        </h2>
      </div>

      <div id="roadmap" ref={box} className="relative" style={{ height: h }}>
        {w > 0 && (
          <svg className="absolute inset-0 overflow-visible" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
            <path d={d} fill="none" stroke="rgba(244,241,234,.18)" strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
            <motion.path
              ref={pathEl}
              d={d}
              fill="none"
              stroke="#e04f2e"
              strokeWidth={4}
              strokeLinecap="round"
              style={{ pathLength: reduce ? 1 : prog }}
            />
          </svg>
        )}

        {/* Zip rides the tip of the line */}
        {!reduce && w > 0 && inRoad && (
          <>
            <motion.span
              style={{ x: dotX, y: dotY, rotate: heading }}
              className="pointer-events-none absolute left-0 top-0 z-20 -ml-[27px] -mt-[30px]"
              aria-hidden
            >
              <Zip />
            </motion.span>
            {/* speech bubble: follows Zip but never rotates */}
            <motion.div style={{ x: dotX, y: dotY }} className="pointer-events-none absolute left-0 top-0 z-30 hidden md:block" role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  style={side === 1 ? { left: 44 } : { right: 44 }}
                  className="absolute -top-14 w-52 rounded-2xl border border-paper/30 bg-paper px-3 py-2 text-sm leading-snug text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,.6)]"
                >
                  <span className="mb-0.5 block font-mono text-[10px] uppercase text-accent">Zip</span>
                  {LINES[active + 1]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </>
        )}

        {w > 0 &&
          STEPS.map((s, i) => {
            const pt = pts[i];
            const lit = on(i);
            return (
              <div key={s.t}>
                <div style={{ left: pt.x, top: pt.y }} className="absolute z-10 -ml-[38px] -mt-[38px] h-[76px] w-[76px]">
                  {/* landing ripple */}
                  <motion.span
                    animate={lit ? { scale: [1, 2.2], opacity: [0.7, 0] } : { opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="absolute inset-2 rounded-full border-2 border-accent"
                  />
                  <motion.div
                    animate={lit ? { scale: [0.88, 1.2, 1], filter: 'grayscale(0) brightness(1)' } : { scale: 0.88, filter: 'grayscale(1) brightness(0.55)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <Planet k={i} />
                  </motion.div>
                  <span className="absolute -bottom-1 -right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-paper px-1 font-mono text-[10px] text-ink">
                    0{i + 1}
                  </span>
                </div>

                <motion.div
                  animate={{ opacity: lit ? 1 : 0.3, y: lit ? 0 : 12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    top: pt.y,
                    left: pt.x + (wide ? 62 : 56),
                    ...(wide ? { width: Math.min(400, w - pt.x - 86) } : { right: 0 }),
                  }}
                  className="absolute -translate-y-1/2"
                >
                  <h3 className="display text-[clamp(2.25rem,4vw,3.75rem)]">{s.t}</h3>
                  <p className="mt-2 max-w-sm text-sm text-paper/65">{s.d}</p>
                  <p className="mt-3 inline-block rounded-full border border-paper/40 px-3 py-1 font-mono text-xs">→ {s.out}</p>
                </motion.div>
              </div>
            );
          })}
      </div>
    </section>
  );
}
