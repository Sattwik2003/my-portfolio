import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const LINKS = [
  ['Story', '#story'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['Craft', '#craft'],
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav className="relative flex w-full max-w-3xl items-center justify-between rounded-full border border-line bg-card/80 py-2 pl-5 pr-2 shadow-[0_6px_30px_-12px_rgba(21,20,17,.25)] backdrop-blur-md">
        <a href="#top" className="display text-2xl">
          {PROFILE.shortMark}
        </a>
        <ul className="hidden gap-7 text-sm md:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="text-muted transition-colors hover:text-ink">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="nav-menu"
          className="ml-auto mr-2 min-h-11 rounded-full border border-line px-4 text-sm md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        {open && (
          <ul id="nav-menu" className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-ink bg-card p-2 md:hidden">
            {LINKS.map(([l, h]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-2xl px-4 text-lg active:bg-paper-2">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        )}
        <a
          href="#contact"
          className="rounded-full bg-ink px-4 py-2 text-sm text-paper transition-colors hover:bg-accent"
        >
          Say hello
        </a>
        <motion.div
          style={{ scaleX }}
          className="absolute inset-x-8 bottom-0 h-px origin-left bg-accent"
        />
      </nav>
    </header>
  );
}
