import { motion } from 'framer-motion';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

// Edit these to change what the brief offers.
const SERVICES = ['Custom web platform', 'E-commerce storefront', 'Interactive portfolio', 'Dashboard / web app', 'Maintenance & retainers'];
const BUDGETS = ['< ₹50k / $600', '₹50k – ₹1.5L / $1.8k', '₹1.5L – ₹4L / $5k', 'Custom retainer'];
const TIMELINES = ['In 2 weeks', 'Within a month', 'In 1–3 months', 'No rush'];

const sentence = 'text-[clamp(1.4rem,2.5vw,2.35rem)] font-medium leading-[2.15] tracking-[-0.03em]';
const field =
  'mx-1 inline-block min-w-[7ch] max-w-full border-b border-ink/30 bg-transparent px-1 align-baseline text-ink [field-sizing:content] placeholder:text-ink/35 focus:border-accent focus:outline-none';

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`mx-1 my-1 inline-block rounded-full border px-4 py-0.5 align-middle pointer-coarse:py-2 text-[0.72em] tracking-normal transition-colors ${
        on ? 'border-ink bg-ink text-paper' : 'border-ink/60 hover:border-accent hover:text-accent'
      }`}
    >
      {children}
    </button>
  );
}

const hello = (label: string, value: string, href?: string) => (
  <div className="min-w-0 [overflow-wrap:anywhere]">
    <p className="eyebrow mb-1">{label}</p>
    {href ? (
      <a href={href} className="text-sm underline underline-offset-4 hover:text-accent">
        {value}
      </a>
    ) : (
      <p className="text-sm">{value}</p>
    )}
  </div>
);

export function StartProject() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [site, setSite] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggle = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const missing: string[] = [];
    if (!name.trim()) missing.push('your name');
    if (!services.length) missing.push('what you need');
    if (!budget) missing.push('a budget');
    if (!/^\S+@\S+\.\S+$/.test(email)) missing.push('a valid email');
    if (message.trim().length < 10) missing.push('a few words about the project');
    setErrors(missing);
    if (missing.length) return;

    const body = [
      `Hi, I'm ${name}${company ? ` from ${company}` : ''}.`,
      `We need: ${services.join(', ')}.`,
      `Budget: ${budget}.${timeline ? ` We'd like it live ${timeline.toLowerCase()}.` : ''}`,
      '',
      message.trim(),
      '',
      `Reach me at: ${email}${phone ? ` / ${phone}` : ''}`,
      site ? `Current site: ${site}` : '',
    ]
      .filter((l, i, a) => l !== '' || a[i - 1] !== '')
      .join('\n');
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Project enquiry: ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-paper px-5 pb-24 md:px-10">
      <header className="flex items-center justify-between py-6">
        <a href="#/" className="display text-3xl">
          {PROFILE.shortMark}
        </a>
        <a href="#/" className="font-mono text-xs underline underline-offset-4 hover:text-accent">
          ← Back to portfolio
        </a>
      </header>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="display mt-6 text-[clamp(4rem,12.5vw,12rem)]"
      >
        Start a <span className="text-accent">project.</span>
      </motion.h1>

      <div className="mt-8 grid grid-cols-1 gap-5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
        {hello('Email', PROFILE.email, `mailto:${PROFILE.email}`)}
        {hello('WhatsApp', PROFILE.phone, `https://wa.me/91${PROFILE.phoneRaw}`)}
        {hello('Call', PROFILE.phone, `tel:+91${PROFILE.phoneRaw}`)}
        {hello('Studio', `${PROFILE.location} · Working worldwide`)}
      </div>

      <form onSubmit={submit} noValidate className="mt-20 max-w-[1500px]">
        <p className={sentence}>
          Hi, I’m{' '}
          <input aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} placeholder="your name" className={field} /> from{' '}
          <input aria-label="Your company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="your company" className={field} />. We need{' '}
          <span role="group" aria-label="What you need">
            {SERVICES.map((s) => (
              <Chip key={s} on={services.includes(s)} onClick={() => toggle(s)}>
                {s}
              </Chip>
            ))}
          </span>{' '}
          with a budget of{' '}
          <span role="group" aria-label="Budget">
            {BUDGETS.map((b) => (
              <Chip key={b} on={budget === b} onClick={() => setBudget(b)}>
                {b}
              </Chip>
            ))}
          </span>{' '}
          and we’d like it live{' '}
          <span role="group" aria-label="Timeline">
            {TIMELINES.map((t) => (
              <Chip key={t} on={timeline === t} onClick={() => setTimeline(timeline === t ? '' : t)}>
                {t}
              </Chip>
            ))}
          </span>
          . Reach me at{' '}
          <input aria-label="Your email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className={field} /> or{' '}
          <input aria-label="Your phone or WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="phone / WhatsApp" className={field} />. Our current site is{' '}
          <input aria-label="Your current site" value={site} onChange={(e) => setSite(e.target.value)} placeholder="yoursite.com" className={field} />.
        </p>

        <p className="mt-6 max-w-md font-mono text-[11px] leading-relaxed text-muted">
          Needed: your name, what you need, a budget, your email and a few words about the project. The rest is optional.
        </p>

        <label className="mt-14 block">
          <span className="eyebrow">// Tell us about the project</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            placeholder="What are you building, who is it for, and what does a win look like?"
            className="mt-3 block w-full resize-y border-b border-ink/30 bg-transparent py-2 text-xl placeholder:text-ink/35 focus:border-accent focus:outline-none md:text-2xl"
          />
        </label>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-lg text-paper transition-colors hover:bg-accent">
            Send brief
            <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <div aria-live="polite" className="text-sm">
            {errors.length > 0 && <p className="text-accent">Still needed: {errors.join(', ')}.</p>}
            {sent && !errors.length && (
              <p>
                Your email app should open with the brief ready to send. If it didn’t, write to{' '}
                <a className="underline underline-offset-4" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
