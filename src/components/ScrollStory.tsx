import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { CAPABILITIES, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolioData';
import { Zip } from './Zip';

const INK = '#141413';
const ACCENT = '#e04f2e';
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

const CHAPTERS = [
  {
    title: 'Curious',
    caption: 'Looking closer',
    body: 'It begins with taking things apart: how a page loads, why an animation feels right, what makes an interface calm instead of loud.',
    facts: [
      ['How pages actually load', 'performance'],
      ['Why motion feels right', 'timing'],
      ['Calm over loud', 'restraint'],
    ],
  },
  {
    title: 'Crafted',
    caption: 'Type, space, motion',
    body: 'Type, spacing and motion are decisions, not decoration. I build components that are accessible first and expressive second.',
    facts: CAPABILITIES[0].items.map((i) => [i.name, i.role]),
  },
  {
    title: 'Connected',
    caption: 'Front meets back',
    body: 'Beautiful fronts need honest backends. PHP and MySQL for relational work, Firebase when things need to sync in real time.',
    facts: CAPABILITIES[2].items.map((i) => [i.name, i.role]),
  },
  {
    title: 'Shipped',
    caption: 'Out the door',
    body: `${PROJECTS.length} projects shipped, ${EXPERIENCES.length} roles spanning product development and internships, a B.Tech at ${PROFILE.education[0].institution} wrapping up in 2026, and an M.Tech in Data Science at ${PROFILE.education[1].institution} starting next.`,
    facts: EXPERIENCES.map((e) => [e.organization, e.role]),
  },
];
const N = CHAPTERS.length;

/* ---------- scenes: each draws itself from its own 0–1 progress `t` ---------- */

/** 1. A lens sweeps a dot grid; dots under it swell and turn vermilion. */
function SceneCurious({ t }: { t: number }) {
  const lx = 70 + 260 * t;
  const ly = 80 + 240 * t;
  const dots = [];
  for (let r = 0; r < 11; r++)
    for (let c = 0; c < 11; c++) {
      const x = 30 + c * 34;
      const y = 30 + r * 34;
      const d = Math.hypot(x - lx, y - ly);
      const near = d < 78;
      const k = near ? 1 + (1 - d / 78) * 2.2 : 1;
      dots.push(<circle key={`${r}-${c}`} cx={x} cy={y} r={2.6 * k} fill={near ? ACCENT : INK} opacity={near ? 1 : 0.28} />);
    }
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {dots}
      <circle cx={lx} cy={ly} r={84} fill="none" stroke={INK} strokeWidth={3} />
      <line x1={lx + 60} y1={ly + 60} x2={lx + 110} y2={ly + 110} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    </svg>
  );
}

/** 2. A specimen whose weight climbs with scroll, with type guides drawn around it. */
function SceneCrafted({ t }: { t: number }) {
  const wght = Math.round(300 + 500 * t);
  const guide = (y: number, label: string) => (
    <g key={label}>
      <line x1={20} x2={380} y1={y} y2={y} stroke={INK} strokeWidth={1} strokeDasharray="3 5" opacity={0.45} />
      <text x={382} y={y - 3} fontSize={9} textAnchor="end" fontFamily="JetBrains Mono, monospace" fill={INK} opacity={0.6}>
        {label}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {guide(98, 'cap height')}
      {guide(150, 'x-height')}
      {guide(250, 'baseline')}
      <text x={22} y={250} fontSize={220} fontFamily="Bricolage Grotesque, sans-serif" fontWeight={wght} letterSpacing={-8} fill={INK}>
        A<tspan fill={ACCENT}>a</tspan>
      </text>
      <text x={24} y={300} fontSize={13} fontFamily="JetBrains Mono, monospace" fill={INK}>
        wght {wght}
      </text>
      <rect x={24} y={312} width={352} height={3} fill={INK} opacity={0.15} />
      <rect x={24} y={312} width={352 * t} height={3} fill={ACCENT} />
      {[ACCENT, INK, '#ffd9c7', '#d9e4ff'].map((c, i) => (
        <circle key={c} cx={40 + i * 34} cy={354} r={12} fill={c} stroke={INK} strokeWidth={1.2} opacity={clamp01(t * 5 - i * 0.6)} />
      ))}
    </svg>
  );
}

/** 3. A system map: front end, API, server, database, realtime. Lines draw in turn. */
function SceneConnected({ t }: { t: number }) {
  const nodes = [
    { id: 'React', x: 70, y: 90 },
    { id: 'REST', x: 200, y: 200 },
    { id: 'PHP', x: 330, y: 90 },
    { id: 'MySQL', x: 330, y: 320 },
    { id: 'Firebase', x: 70, y: 320 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [1, 4],
  ];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {edges.map(([a, b], i) => {
        const p = clamp01(t * 4.4 - i);
        const A = nodes[a];
        const B = nodes[b];
        return (
          <g key={i}>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={INK} strokeWidth={1} opacity={0.2} />
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={ACCENT} strokeWidth={3.5} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
            {p > 0 && p < 1 && <circle cx={A.x + (B.x - A.x) * p} cy={A.y + (B.y - A.y) * p} r={6} fill={INK} />}
          </g>
        );
      })}
      {nodes.map((n, i) => {
        const lit = i === 0 || t * 4.4 > (i === 1 ? 0.9 : i === 2 ? 1.9 : i === 3 ? 2.9 : 3.9);
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={38} fill={lit ? ACCENT : '#fbfaf6'} stroke={INK} strokeWidth={1.5} />
            <text x={n.x} y={n.y + 4} fontSize={12} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fill={lit ? '#fff' : INK}>
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const TINTS = ['#f1e3c2', '#f6d5dc', '#dfe4d3'];

/** 4. The projects stack up as full-width rows while Zip lifts off above them.
 *  Rows and container-relative type mean the names fit at any stage size. */
function SceneShipped({ t }: { t: number }) {
  return (
    <div className="@container flex h-full w-full flex-col gap-3">
      <div className="relative min-h-0 flex-1">
        <div className="absolute left-1/2 h-[min(4.25rem,100%)] -translate-x-1/2" style={{ bottom: `calc((100% - min(4.25rem, 100%)) * ${t})` }}>
          <Zip className="h-full w-auto" />
        </div>
      </div>
      <ul className="flex flex-col gap-[2cqw]">
        {PROJECTS.map((p, i) => {
          const k = clamp01(t * 4 - i * 0.8);
          return (
            <li
              key={p.id}
              style={{ backgroundColor: TINTS[i % TINTS.length], opacity: k, transform: `translateY(${(1 - k) * 36}px)` }}
              className="flex items-center gap-[4cqw] rounded-xl border border-ink px-[4cqw] py-[2.5cqw]"
            >
              <span className="font-mono text-[clamp(.65rem,2.6cqw,.8rem)]">{p.index}</span>
              <span className="display min-w-0 text-[clamp(1rem,7cqw,2.25rem)] leading-tight">{p.title}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const SCENES = [SceneCurious, SceneCrafted, SceneConnected, SceneShipped];

/** Pinned scroll story: one sticky stage, a different scene per chapter, driven by scroll progress. */
export function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  const [t, setT] = useState(0); // progress inside the current chapter, 0–1
  const [all, setAll] = useState(0);

  useMotionValueEvent(p, 'change', (v) => {
    const x = clamp01(v) * N;
    const a = Math.min(N - 1, Math.floor(x));
    setActive(a);
    setT(clamp01(x - a));
    setAll(v);
  });

  const ch = CHAPTERS[active];
  const Scene = SCENES[active];

  return (
    <section id="story" ref={ref} className="relative h-[440vh] bg-paper-2">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-5 pb-4 pt-20 md:px-10 md:pb-6 md:pt-24">
        <div className="mb-4 flex items-center justify-between">
          <p className="eyebrow">( Scroll story )</p>
          <p className="eyebrow tabular-nums">
            0{active + 1} / 0{N}
          </p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 md:grid md:grid-cols-[1.05fr_1fr] md:items-center md:gap-14">
          {/* copy */}
          <div className="min-h-0 md:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="display text-[clamp(2.5rem,min(11vw,17svh),9.5rem)]">
                  {ch.title}
                  <span className="text-accent">.</span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:mt-5 md:text-lg [@media(max-height:700px)]:md:text-sm">{ch.body}</p>
                <ul className="mt-4 flex max-w-md flex-wrap gap-2 md:mt-6 md:block [@media(max-height:700px)]:hidden">
                  {ch.facts.map(([a, b]) => (
                    <li key={a} className="rounded-full border border-line px-3 py-1 text-xs md:flex md:items-baseline md:justify-between md:gap-4 md:rounded-none md:border-0 md:border-t md:px-0 md:py-2 md:text-sm">
                      <span>{a}</span>
                      <span className="hidden font-mono text-[11px] text-muted md:inline">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* stage */}
          <div className="relative order-first mx-auto h-[min(34svh,80vw)] w-full shrink-0 overflow-hidden rounded-3xl border border-ink bg-card md:order-2 md:aspect-square md:h-auto md:max-w-[min(40vw,68svh)] [@media(max-height:500px)]:md:max-w-[46svh]">
            <AnimatePresence mode="wait">
              <motion.div key={active} className="absolute inset-0 p-5 pb-12" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.35 }}>
                <Scene t={t} />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex justify-between border-t border-ink bg-card px-4 py-2 font-mono text-xs">
              <span>{ch.caption}</span>
              <span>fig. 0{active + 1}</span>
            </div>
          </div>
        </div>

        {/* chapter rail: four labelled segments that fill as you go */}
        <div className="mt-4 grid grid-cols-4 gap-3 pr-14 md:mt-5 md:pr-16">
          {CHAPTERS.map((c, i) => {
            const fill = clamp01(all * N - i);
            return (
              <div key={c.title} className={`${i === active ? 'text-ink' : 'text-muted'} ${i > 1 ? 'flex flex-col items-end md:block' : ''}`}>
                <div className="mb-2 h-[3px] w-full bg-line">
                  <div className="h-full bg-accent" style={{ width: `${fill * 100}%` }} />
                </div>
                <p className={`whitespace-nowrap font-mono text-[11px] ${i === active ? '' : 'invisible md:visible'}`}>
                  0{i + 1} {c.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
