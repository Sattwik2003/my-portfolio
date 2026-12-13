import { motion, useTransform, useMotionValue, type MotionValue } from 'framer-motion';

type Look = { x: MotionValue<number>; y: MotionValue<number> };

/** Zip, the page's guide. Drawn nose-up. `look` nudges the pupils (eye tracking). */
export function Zip({ look, thrust, className = 'h-[68px] w-[54px]' }: { look?: Look; thrust?: MotionValue<number>; className?: string }) {
  const none = useMotionValue(0);
  const flame = useTransform(thrust ?? none, [0, 1], [1, 2.4]); // longer flame while flying
  return (
    <motion.svg viewBox="0 0 48 60" className={className} aria-hidden animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
      <motion.g style={{ scaleY: flame, originY: 0 }}>
        <motion.path
          d="M19 42 L24 58 L29 42Z"
          fill="#ffb454"
          style={{ originY: 0 }}
          animate={{ scaleY: [1, 1.5, 0.9, 1.4, 1] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />
      </motion.g>
      <path d="M13 32 L3 45 L13 42Z M35 32 L45 45 L35 42Z" fill="#e04f2e" stroke="#141413" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M24 1 C37 12 39 30 35 43 L13 43 C9 30 11 12 24 1Z" fill="#f4f1ea" stroke="#141413" strokeWidth={1.8} />
      <circle cx={16.5} cy={27} r={2.6} fill="#e04f2e" opacity={0.35} />
      <circle cx={31.5} cy={27} r={2.6} fill="#e04f2e" opacity={0.35} />
      <motion.g
        style={{ originY: '22px' }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ repeat: Infinity, duration: 3.6, times: [0, 0.9, 0.94, 0.98, 1] }}
      >
        <circle cx={19} cy={22} r={4.4} fill="#fff" stroke="#141413" strokeWidth={1.2} />
        <circle cx={29} cy={22} r={4.4} fill="#fff" stroke="#141413" strokeWidth={1.2} />
        <motion.circle cx={19} cy={21} r={2} fill="#141413" style={look} />
        <motion.circle cx={29} cy={21} r={2} fill="#141413" style={look} />
      </motion.g>
      <path d="M20 31 Q24 35.5 28 31" fill="none" stroke="#141413" strokeWidth={1.6} strokeLinecap="round" />
    </motion.svg>
  );
}
