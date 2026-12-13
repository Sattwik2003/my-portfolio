import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {w}
    </motion.span>
  );
}

/** Scroll-linked word reveal (the "reading" effect common on Awwwards sites). */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const words = PROFILE.bio.split(' ');

  return (
    <section id="about" ref={ref} className="px-5 py-32 md:px-10 md:py-48">
      <p className="eyebrow mb-8">( About )</p>
      <p className="display max-w-6xl text-[clamp(2rem,5.2vw,5rem)] leading-[1.05]">
        {words.map((w, i) => (
          <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </section>
  );
}
