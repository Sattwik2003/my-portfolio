import { CAPABILITIES, EXPERIENCES, PROFILE } from '../data/portfolioData';

const WORDS = ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'PHP', 'MySQL', 'Firebase', 'REST APIs', 'Chart.js', 'Vite'];

export function Craft() {
  const loop = [...WORDS, ...WORDS];
  return (
    <section id="craft">
      {/* marquee */}
      <div className="overflow-hidden border-y border-ink py-5" aria-hidden>
        <div className="marquee-track">
          {loop.map((w, i) => (
            <span key={i} className="display flex items-center whitespace-nowrap text-6xl md:text-8xl">
              {w}
              <span className="mx-8 text-3xl text-accent md:text-5xl">✱</span>
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-16 px-5 pb-12 pt-20 md:grid-cols-2 md:px-10 md:pb-10 md:pt-28">
        {/* capabilities */}
        <div>
          <p className="eyebrow mb-6">( Capabilities )</p>
          <div className="space-y-10">
            {CAPABILITIES.map((g) => (
              <div key={g.category}>
                <h3 className="display mb-3 text-4xl">{g.category}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li
                      key={it.name}
                      className="group flex items-baseline justify-between border-t border-line py-3 transition-colors hover:bg-card"
                    >
                      <span className="transition-transform group-hover:translate-x-2">{it.name}</span>
                      <span className="font-mono text-xs text-muted">{it.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* experience */}
        <div>
          <p className="eyebrow mb-6">( Experience & education )</p>
          <ol className="space-y-8">
            {EXPERIENCES.map((e) => (
              <li key={e.role + e.organization} className="border-t border-ink pt-4">
                <p className="eyebrow">{e.period}</p>
                <h3 className="display mt-2 text-4xl">{e.role}</h3>
                <p className="mt-1 text-sm">
                  {e.url ? (
                    <a href={e.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent">
                      {e.organization}
                    </a>
                  ) : (
                    e.organization
                  )}{' '}
                  — <span className="text-muted">{e.location}</span>
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{e.description}</p>
              </li>
            ))}
            {PROFILE.education.map((ed) => (
              <li key={ed.degree} className="border-t border-ink pt-4">
                <p className="eyebrow">{ed.period}</p>
                <h3 className="display mt-2 text-4xl">{ed.degree}</h3>
                <p className="mt-1 text-sm">
                  {ed.institution} — <span className="text-muted">{ed.location}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
