import { motion, useScroll, useSpring } from 'framer-motion';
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav className="flex w-full max-w-3xl items-center justify-between rounded-full border border-line bg-card/80 py-2 pl-5 pr-2 shadow-[0_6px_30px_-12px_rgba(21,20,17,.25)] backdrop-blur-md">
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
