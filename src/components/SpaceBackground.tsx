import { useEffect, useRef } from 'react';

type Star = { x: number; y: number; r: number; depth: number; phase: number; speed: number; hue: string };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const HUES = ['244,241,234', '244,241,234', '244,241,234', '255,196,150', '170,200,255'];

/** Twinkling, parallaxing starfield + faint nebula + occasional shooting star. Canvas 2D, pauses off-screen. */
export function SpaceBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    const meteors: Meteor[] = []; // several can streak at once
    let nextMeteor = 600;
    let raf = 0;
    let visible = false;
    let last = performance.now();

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(420, Math.round((w * h) / 4500));
      stars = Array.from({ length: n }, () => {
        const depth = Math.random() ** 2; // many far, few near
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.4 + depth * 1.4,
          depth: 0.15 + depth * 0.85,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.8,
          hue: HUES[Math.floor(Math.random() * HUES.length)],
        };
      });
    };

    const draw = (now: number) => {
      const dt = now - last;
      last = now;
      ctx.clearRect(0, 0, w, h);
      const top = cv.getBoundingClientRect().top;
      const t = now / 1000;

      for (const s of stars) {
        // nearer stars slide further as you scroll: that's the depth cue
        let y = (s.y + top * s.depth * 0.25) % h;
        if (y < 0) y += h;
        const tw = still ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.fillStyle = `rgba(${s.hue},${(tw * (0.35 + s.depth * 0.65)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!still) {
        nextMeteor -= dt;
        if (nextMeteor <= 0) {
          // every 0.8–2.4s, and now and then a pair
          const count = Math.random() < 0.25 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            meteors.push({ x: Math.random() * w * 0.9 + w * 0.1, y: Math.random() * h * 0.55, vx: -0.6 - Math.random() * 0.6, vy: 0.35 + Math.random() * 0.35, life: 1 });
          }
          nextMeteor = 800 + Math.random() * 1600;
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          const len = 120 + (i % 3) * 25;
          const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * len, m.y - m.vy * len);
          g.addColorStop(0, `rgba(244,241,234,${0.9 * m.life})`);
          g.addColorStop(1, 'rgba(244,241,234,0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * len, m.y - m.vy * len);
          ctx.stroke();
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= dt / 1000;
          if (m.life <= 0) meteors.splice(i, 1);
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    build();
    draw(performance.now());

    const ro = new ResizeObserver(() => {
      build();
      draw(performance.now());
    });
    ro.observe(cv);

    // only animate while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[2.5rem]" aria-hidden>
      {/* nebula: two soft washes, kept dim so text stays high-contrast */}
      <div
        className="absolute -left-[10%] top-[8%] h-[55%] w-[60%] opacity-40"
        style={{ background: 'radial-gradient(closest-side, rgba(224,79,46,.30), transparent)' }}
      />
      <div
        className="absolute -right-[10%] top-[45%] h-[60%] w-[65%] opacity-40"
        style={{ background: 'radial-gradient(closest-side, rgba(92,110,235,.28), transparent)' }}
      />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
