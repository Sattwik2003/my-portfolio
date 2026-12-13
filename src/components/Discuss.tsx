import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

/** Huge, slow marquee line. Sits above the ribbon so the rope passes behind the letters. */
function Marquee() {
  const unit = (
    <>
      <span className="display whitespace-nowrap text-[clamp(5rem,17vw,16rem)]">Got a project in mind?</span>
      <span className="mx-8 text-4xl text-accent md:text-7xl">✱</span>
    </>
  );
  return (
    <div className="absolute inset-x-0 top-[23%] z-10 -translate-y-1/2 overflow-hidden md:top-1/2" aria-hidden>
      <div className="marquee-track marquee-track--slow items-center">
        {unit}
        {unit}
        {unit}
        {unit}
      </div>
    </div>
  );
}

/**
 * The looping ribbon: one thick rope that rises from the bottom-left, laps the button in a full
 * circle, crosses itself and shoots off to the top-right. Drawn as the section scrolls in.
 *
 * Geometry (viewBox 1440×760, loop centred on 720,380, r 150): the tail arrives tangent at the
 * bottom of the circle, the path goes round 390° counter-clockwise, and leaves tangent at 60°
 * so the exit is a clean diagonal.
 */
const ROPE = 'M -80 800 C 120 680 360 530 600 530 L 720 530 A 150 150 0 0 0 720 230 A 150 150 0 0 0 720 530 A 150 150 0 0 0 795 510 L 1500 103';

function LoopRibbon({ progress }: { progress: ReturnType<typeof useSpring> }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 z-0 h-full w-full" aria-hidden>
      <motion.path
        d={ROPE}
        fill="none"
        stroke="#e04f2e"
        strokeWidth={46}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pathLength: reduce ? 1 : progress }}
      />
    </svg>
  );
}

/** Round call-to-action at the centre of the loop. The paper-coloured border cuts a clean gap in the rope. */
function RoundCTA({ text, href }: { text: string; href: string }) {
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.96 }}
      className="group absolute left-1/2 top-1/2 z-20 flex h-[clamp(9.5rem,15vw,15rem)] w-[clamp(9.5rem,15vw,15rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border-[12px] border-paper bg-accent text-center"
    >
      <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-out group-hover:translate-y-0" aria-hidden />
      <span className="relative flex flex-col items-center gap-2 text-ink transition-colors duration-300 group-hover:text-paper">
        <span className="display text-2xl leading-none md:text-3xl">{text}</span>
        <svg viewBox="0 0 24 24" className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </motion.a>
  );
}

export function Discuss() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'center 0.45'] });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.6 });

  return (
    <section
      id="discuss"
      ref={ref}
      className="relative h-[30rem] overflow-hidden bg-paper md:h-[min(74vh,44rem)]"
      aria-labelledby="discuss-heading"
    >
      <h2 id="discuss-heading" className="sr-only">
        Got a project in mind?
      </h2>
      <LoopRibbon progress={progress} />
      <Marquee />
      <RoundCTA text="Start a project" href="#/start" />
    </section>
  );
}
