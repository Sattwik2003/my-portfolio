import { AnimatePresence, motion, useAnimationControls, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Zip } from './Zip';
import { useMedia } from './useMedia';
import { roadGeom, setInRoad, useInRoad } from './zipState';

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const KEY = 'zip-muted';

const TOUR = [
  { id: 'top', say: "Hey, I'm Zip, your guide. Want the tour?", next: ['About', '#about'] },
  { id: 'about', say: 'A quick intro. Keep scrolling, it gets more visual.', next: ['The story', '#story'] },
  { id: 'story', say: 'Four chapters, pinned in place. Scroll slowly and watch the shapes.', next: ['Selected work', '#work'] },
  { id: 'work', say: 'Three projects, stacked. Open any one for the full story.', next: ['How I work', '#process'] },
  { id: 'process', say: "Buckle up. I'm going on a trip down this road.", next: ['Craft', '#craft'] },
  { id: 'craft', say: 'Tools, roles and education, all in one place.', next: ['Contact', '#contact'] },
  { id: 'contact', say: 'Say hello! The orange button copies the email.', next: ['Back to top', '#top'] },
] as const;

/** Page-wide guide. Follows you, comments on each section, and points to the next stop. */
export function Guide() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(false);
  const roomy = useMedia('(min-width: 1280px) and (min-height: 760px)');
  const [flying, setFlying] = useState(false); // between the corner and the roadmap
  const onRoad = useInRoad(); // the roadmap's own Zip is in charge
  const rest = useRef<HTMLDivElement>(null);
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const gr = useMotionValue(0);
  const thrustRaw = useMotionValue(0);
  const thrust = useSpring(thrustRaw, { stiffness: 120, damping: 16 });
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem(KEY) === '1';
    } catch {
      return false; // storage blocked: just don't remember the choice
    }
  });
  const setMute = (v: boolean) => {
    setMuted(v);
    try {
      localStorage.setItem(KEY, v ? '1' : '0');
    } catch {
      /* ignore */
    }
  };
  const pinned = useRef(false);
  const ref = useRef<HTMLButtonElement>(null);
  const wiggle = useAnimationControls();
  const lx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ly = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });

  // Which section is in the middle of the screen?
  useEffect(() => {
    const els = TOUR.map((t) => document.getElementById(t.id));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setIdx(TOUR.findIndex((t) => t.id === e.target.id));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Flight plan, driven by scroll:
  //  corner -> start of the roadmap as it arrives, hand over to the roadmap's Zip,
  //  then last planet -> corner as the roadmap leaves.
  const { scrollY } = useScroll();
  const fly = () => {
    const road = document.getElementById('roadmap');
    if (!road || reduce) return;
    const r = road.getBoundingClientRect();
    const vh = window.innerHeight;
    const enter = ease(clamp01((vh - r.top) / (vh * 0.35)));
    const endY = r.top + roadGeom.end.y;
    const exit = ease(clamp01((vh * 0.4 - endY) / (vh * 0.4)));
    const road_ = enter >= 1 && exit <= 0;
    setInRoad(road_);
    setFlying(!road_ && enter > 0);

    const el = rest.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const cx = b.left + b.width / 2; // wrapper is not transformed, so this is the corner rest point
    const cy = b.top + b.height / 2;

    // Cubic bezier shaped like a real ascent.
    //  entry: lift off straight up from the right-hand corner, arc over towards the road,
    //         then drop nose-down onto its start (last control point sits right above it).
    //  exit:  leave the last planet nose-down, sweep round below the screen and dock
    //         into the corner nose-up (last control point sits right below it).
    type P = { x: number; y: number };
    const at = (q: P[], u: number): P => {
      const m = 1 - u;
      return {
        x: m * m * m * q[0].x + 3 * m * m * u * q[1].x + 3 * m * u * u * q[2].x + u * u * u * q[3].x,
        y: m * m * m * q[0].y + 3 * m * m * u * q[1].y + 3 * m * u * u * q[2].y + u * u * u * q[3].y,
      };
    };
    const slope = (q: P[], u: number): P => {
      const m = 1 - u;
      return {
        x: 3 * m * m * (q[1].x - q[0].x) + 6 * m * u * (q[2].x - q[1].x) + 3 * u * u * (q[3].x - q[2].x),
        y: 3 * m * m * (q[1].y - q[0].y) + 6 * m * u * (q[2].y - q[1].y) + 3 * u * u * (q[3].y - q[2].y),
      };
    };
    let curve: P[];
    let t: number;
    if (exit > 0) {
      const from = { x: r.left + roadGeom.end.x, y: endY };
      curve = [from, { x: from.x, y: from.y + vh * 0.3 }, { x: cx, y: cy + vh * 0.32 }, { x: cx, y: cy }];
      t = exit;
    } else {
      const to = { x: r.left + roadGeom.start.x, y: r.top + roadGeom.start.y };
      const run = cx - to.x; // horizontal distance to cover, right to left
      curve = [
        { x: cx, y: cy },
        { x: cx - run * 0.06, y: cy - vh * 0.36 }, // climb almost vertically
        { x: to.x + run * 0.12, y: to.y - vh * 0.4 }, // come over the top...
        to, // ...and drop in nose-down
      ];
      t = enter;
    }
    const pos = at(curve, t);
    const v = slope(curve, t);
    const ang = (Math.atan2(v.y, v.x) * 180) / Math.PI + 90; // art is nose-up
    gx.set(pos.x - cx);
    gy.set(pos.y - cy);
    gr.set(ang);
    thrustRaw.set(t > 0 && t < 1 ? 1 : 0);
  };
  useMotionValueEvent(scrollY, 'change', fly);
  useEffect(() => {
    fly();
    window.addEventListener('resize', fly);
    return () => window.removeEventListener('resize', fly);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // New section: wave, and speak for a few seconds.
  useEffect(() => {
    setOpen(roomy || pinned.current);
    if (!reduce) wiggle.start({ rotate: [0, -14, 12, -6, 0], transition: { duration: 0.7 } });
    if (pinned.current) return;
    const t = setTimeout(() => setOpen(false), 6000);
    return () => clearTimeout(t);
  }, [idx, reduce, wiggle, roomy]);

  // Eyes follow the cursor.
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const m = Math.max(1, Math.hypot(dx, dy));
      const k = Math.min(1, m / 240) * 1.8;
      lx.set((dx / m) * k);
      ly.set((dy / m) * k);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [reduce, lx, ly]);

  const step = TOUR[idx];

  if (muted)
    return (
      <button
        onClick={() => setMute(false)}
        className="fixed bottom-3 right-3 z-40 rounded-full border border-ink bg-card px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:bg-ink hover:text-paper md:bottom-5 md:right-6"
      >
        Show Zip
      </button>
    );

  return (
    <>
    <motion.aside
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.6 }}
      className="fixed bottom-3 right-3 z-40 flex flex-col items-end md:bottom-5 md:right-6"
      aria-label="Zip, your guide"
    >
      <AnimatePresence>
        {open && !flying && !onRoad && (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 4 }}
            transition={{ duration: 0.25 }}
            className="relative mb-2 w-[min(17rem,72vw)] origin-bottom-right rounded-2xl border border-ink bg-card p-3 text-sm leading-snug text-ink shadow-[0_10px_28px_-10px_rgba(21,20,17,.45)]"
            role="status"
            aria-live="polite"
          >
            <button
              onClick={() => {
                pinned.current = false;
                setOpen(false);
              }}
              aria-label="Close tip"
              className="absolute right-0 top-0 p-3 font-mono text-xs text-muted hover:text-ink"
            >
              ×
            </button>
            <span className="mb-0.5 block font-mono text-[10px] uppercase text-accent">Zip</span>
            <p className="pr-4">{step.say}</p>
            <div className="mt-2 flex items-center justify-between gap-2">
              <a href={step.next[1]} className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs text-paper transition-colors hover:bg-accent">
                Next stop: {step.next[0]} <span aria-hidden>→</span>
              </a>
              <button onClick={() => setMute(true)} className="font-mono text-[11px] text-muted underline underline-offset-2 hover:text-ink">
                Hide Zip
              </button>
            </div>
            <span className="absolute -bottom-[7px] right-8 h-3 w-3 rotate-45 border-b border-r border-ink bg-card" aria-hidden />
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={rest}>
        <motion.div
          style={{ x: gx, y: gy, rotate: gr, opacity: onRoad ? 0 : 1, pointerEvents: flying || onRoad ? 'none' : 'auto' }}
        >
          <motion.button
            ref={ref}
            animate={wiggle}
            whileHover={reduce ? undefined : { scale: 1.08 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            onClick={() => {
              pinned.current = !open;
              setOpen((o) => !o);
            }}
            aria-label={open ? 'Hide Zip’s tip' : 'Ask Zip for a tip'}
            aria-expanded={open}
            className="block rounded-full"
          >
            <Zip look={{ x: lx, y: ly }} thrust={thrust} className="h-[50px] w-[40px] md:h-[68px] md:w-[54px]" />
          </motion.button>
        </motion.div>
      </div>
    </motion.aside>
    </>
  );
}
