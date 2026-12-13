import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { TINT } from './Work';

const ease = [0.22, 1, 0.36, 1] as const;

/** One page per project, at `#/project/<id>`. All content comes from portfolioData. */
export function ProjectPage({ id }: { id: string }) {
  const i = PROJECTS.findIndex((x) => x.id === id);
  const p = PROJECTS[i];

  useEffect(() => {
    const before = document.title;
    if (p) document.title = `${p.title} — ${PROFILE.name}`;
    return () => {
      document.title = before;
    };
  }, [p]);

  const header = (
    <header className="flex items-center justify-between py-6">
      <a href="#/" className="display text-3xl">
        {PROFILE.shortMark}
      </a>
      <a href="#work" className="font-mono text-xs underline underline-offset-4 hover:text-accent">
        ← All work
      </a>
    </header>
  );

  if (!p)
    return (
      <div className="min-h-screen bg-paper px-5 md:px-10">
        {header}
        <h1 className="display mt-20 text-6xl">That project isn’t here.</h1>
        <a href="#work" className="mt-6 inline-block underline underline-offset-4">
          See all work
        </a>
      </div>
    );

  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <article className="min-h-screen bg-paper">
      <div className="px-5 md:px-10">
        {header}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="display mt-8 text-[clamp(3.5rem,11vw,11rem)]"
        >
          {p.title}
        </motion.h1>

        <dl className="mt-8 grid items-start gap-6 border-t border-ink pt-5 md:grid-cols-[1.4fr_1.6fr_0.5fr_auto]">
          <div>
            <dt className="eyebrow mb-1">What it is</dt>
            <dd>{p.discipline}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-1">Built with</dt>
            <dd>{p.stack.join(', ')}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-1">Year</dt>
            <dd>{p.year}</dd>
          </div>
          {p.url && (
            <a href={p.url} target="_blank" rel="noreferrer" className="justify-self-start rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-accent">
              {p.linkLabel ?? 'Visit live site'} <span aria-hidden>↗</span>
            </a>
          )}
        </dl>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease }}
        className="mx-5 mt-12 rounded-3xl border border-ink p-4 md:mx-10 md:p-12"
        style={{ backgroundColor: TINT[p.id] }}
      >
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-ink bg-card">
          <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2">
            <i className="h-2 w-2 rounded-full bg-accent" />
            <i className="h-2 w-2 rounded-full border border-ink" />
            <i className="h-2 w-2 rounded-full border border-ink" />
          </div>
          <img src={p.image} alt={`${p.title} screenshot`} width={1600} height={900} className="block h-auto w-full" />
        </div>
      </motion.div>

      <div className="space-y-20 px-5 py-20 md:px-10 md:py-28">
        <p className="display max-w-5xl text-[clamp(2rem,4.4vw,4rem)] leading-[1.05]">{p.summary}</p>

        <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <h2 className="display mb-3 text-4xl">The challenge</h2>
            <p className="max-w-prose leading-relaxed">{p.challenge}</p>
          </div>
          <div>
            <h2 className="display mb-3 text-4xl">How it’s built</h2>
            <p className="max-w-prose leading-relaxed">{p.architecture}</p>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {p.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="display mb-4 text-3xl">{sec.heading}</h2>
              <ul>
                {sec.points.map((pt) => (
                  <li key={pt} className="border-t border-line py-3 text-sm leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <a href={`#/project/${next.id}`} className="group block border-t border-ink px-5 py-14 transition-colors hover:bg-ink hover:text-paper md:px-10">
        <p className="font-mono text-xs">Next project</p>
        <p className="display mt-3 text-[clamp(2.5rem,8vw,8rem)]">
          {next.title} <span className="inline-block text-accent transition-transform group-hover:translate-x-4">→</span>
        </p>
      </a>
    </article>
  );
}
