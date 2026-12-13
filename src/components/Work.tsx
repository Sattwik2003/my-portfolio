import { motion, motionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useMedia } from './useMedia';

// a pinned card must fit the screen, otherwise its buttons hide behind the next one
const CAN_STACK = '(min-width: 768px) and (min-height: 600px), (min-height: 720px)';

export const TINT: Record<string, string> = {
  'bharat-estates': '#f1e3c2',
  'elan-atelier': '#f6d5dc',
  'redefiners-hq': '#dfe4d3',
};

const BASE = 5.5; // rem: pin offset of the first card
const STEP = 1.1; // rem: visible tab height of each earlier card
const SHRINK = 0.03; // each card in front makes the ones behind 3% narrower
const pinPx = (i: number) => (BASE + i * STEP) * 16;

/** Card j reports how far it has travelled into its pin position (0 → 1). */
function Card({ p, i, arrivals, stack }: { p: ProjectItem; i: number; arrivals: MotionValue<number>[]; stack: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', `start ${pinPx(i)}px`] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => arrivals[i].set(v));

  // Scale = 1 minus a step for every card that has arrived in front of this one.
  // Same rule for all six; the last card simply has nothing in front, so it stays at 1.
  const scale = useTransform(arrivals.slice(i + 1), (v) => 1 - SHRINK * (v as number[]).reduce((a, b) => a + b, 0));

  return (
    <div ref={ref} className={stack ? 'sticky' : ''} style={{ top: `${BASE + i * STEP}rem` }}>
      <motion.article
        style={{ scale: stack ? scale : 1, backgroundColor: TINT[p.id] }}
        className="grid origin-top gap-5 overflow-hidden rounded-3xl border border-ink p-5 md:grid-cols-[1.1fr_1fr] md:gap-8 md:p-8 lg:h-[min(32rem,calc(100svh-11rem))] lg:p-10"
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between font-mono text-xs">
            <span>
              {p.index} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <span>{p.year}</span>
          </div>
          <h3 className="display mt-3 text-[clamp(2.25rem,10.5vw,3rem)] md:mt-6 md:text-[clamp(3rem,min(6vw,13svh),6rem)]">{p.title}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wide">{p.discipline}</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed md:mt-5 md:text-base">{p.summary}</p>
          <ul className="mt-5 hidden space-y-1.5 text-sm md:block [@media(max-height:760px)]:hidden">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="text-accent">↳</span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 md:pt-6">
            <a href={`#/project/${p.id}`} className="rounded-full bg-ink px-4 py-1.5 text-xs text-paper transition-colors hover:bg-accent">
              Read more <span aria-hidden>→</span>
            </a>
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="rounded-full border border-ink px-4 py-1.5 text-xs transition-colors hover:bg-ink hover:text-paper">
                {p.linkLabel ?? 'Visit live site'} <span aria-hidden>↗</span>
              </a>
            )}
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-ink px-3 py-1 font-mono text-xs">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="order-first min-h-0 overflow-hidden md:order-none md:self-center lg:min-h-64 lg:self-stretch rounded-2xl border border-ink bg-card">
          <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2">
            <i className="h-2 w-2 rounded-full bg-accent" />
            <i className="h-2 w-2 rounded-full border border-ink" />
            <i className="h-2 w-2 rounded-full border border-ink" />
          </div>
          <a href={`#/project/${p.id}`} className="group block aspect-video overflow-hidden lg:aspect-auto lg:h-[calc(100%-2.1rem)]" aria-label={`Read about ${p.title}`}>
            <img
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </a>
        </div>
      </motion.article>
    </div>
  );
}

export function Work() {
  const stack = useMedia(CAN_STACK);
  const arrivals = useMemo(() => PROJECTS.map(() => motionValue(0)), []);

  return (
    <section id="work" className={`relative z-0 px-5 pt-20 md:px-10 md:pt-28 ${stack ? '-mb-[42rem]' : 'pb-16'}`}>
      <div className="mb-14 flex items-end justify-between">
        <h2 className="display text-[clamp(3.5rem,11vw,10rem)]">
          Selected <em className="text-accent">work</em>
        </h2>
        <p className="eyebrow hidden pb-4 md:block">(0{PROJECTS.length}) 2026</p>
      </div>
      <div className="space-y-6">
        {PROJECTS.map((p, i) => (
          <Card key={p.id} p={p} i={i} arrivals={arrivals} stack={stack} />
        ))}
        {/* Real element (not padding): sticky cards only travel inside the parent's content box,
            so this keeps the whole stack pinned until the dark section has covered it. */}
        {stack && <div className="h-[42rem]" aria-hidden />}
      </div>
    </section>
  );
}
