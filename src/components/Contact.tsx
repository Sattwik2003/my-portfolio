import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/** Button that is gently pulled toward the cursor. */
function Magnet({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={onClick}
      className="flex h-32 w-32 items-center justify-center rounded-full bg-accent text-center font-mono text-xs text-white md:h-40 md:w-40"
    >
      {children}
    </motion.button>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="bg-ink px-5 pb-8 pt-28 text-paper md:px-10 md:pt-40">
      <p className="eyebrow mb-6 !text-paper/60">( Contact )</p>
      <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <h2 className="display text-[clamp(4rem,13vw,12rem)]">
          Let’s make
          <br />
          <em className="text-accent">something.</em>
        </h2>
        <Magnet onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</Magnet>
      </div>

      <a
        href={`mailto:${PROFILE.email}`}
        className="mt-12 block break-words border-t border-paper/30 pt-6 display text-[clamp(1.15rem,5.3vw,3.75rem)] transition-colors hover:text-accent"
      >
        {PROFILE.email.split('@')[0]}
        <wbr />@{PROFILE.email.split('@')[1]}
      </a>
      <div className="mt-4 flex flex-wrap justify-between gap-2 font-mono text-xs text-paper/60">
        <a href={`tel:${PROFILE.phoneRaw}`} className="hover:text-paper">
          {PROFILE.phone}
        </a>
        <span>{PROFILE.location}</span>
      </div>

      <footer className="mt-16 flex items-center justify-between border-t border-paper/20 pr-14 pt-5 md:mt-24 md:pr-20 font-mono text-xs text-paper/60">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a href="#top" className="hover:text-paper">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
