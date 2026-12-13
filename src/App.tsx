import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { ScrollStory } from './components/ScrollStory';
import { Work } from './components/Work';
import { StepFlow } from './components/StepFlow';
import { Craft } from './components/Craft';
import { Contact } from './components/Contact';
import { Discuss } from './components/Discuss';
import { Guide } from './components/Guide';
import { Preloader } from './components/Preloader';
import { StartProject } from './components/StartProject';
import { ProjectPage } from './components/ProjectPage';

/** Tiny hash router: `#/start`, `#/project/<id>`; anything else is the one-page portfolio. */
function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

export function App() {
  const [ready, setReady] = useState(false);
  const hash = useRoute();
  const projectId = hash.startsWith('#/project/') ? hash.slice('#/project/'.length) : null;
  const route = projectId !== null ? 'project' : hash === '#/start' ? 'start' : 'home';

  // New pages start at the top. Coming back to "#work" etc. waits for the section to exist.
  useEffect(() => {
    if (route !== 'home') {
      window.scrollTo(0, 0);
      return;
    }
    const h = window.location.hash;
    if (h.length < 2 || h.startsWith('#/')) return;
    const t = setTimeout(() => document.getElementById(h.slice(1))?.scrollIntoView(), 50);
    return () => clearTimeout(t);
  }, [route, projectId]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15 });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a || a.getAttribute('href')!.startsWith('#/')) return; // route links navigate natively
      const el = document.querySelector(a.getAttribute('href')!);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement);
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence>{!ready && <Preloader onDone={() => setReady(true)} />}</AnimatePresence>
      {route === 'project' ? (
        <ProjectPage key={projectId} id={projectId!} />
      ) : route === 'start' ? (
        <StartProject />
      ) : (
        <>
          <Nav />
          <Guide />
          <main>
            <Hero ready={ready} />
            <Manifesto />
            <ScrollStory />
            <Work />
            <StepFlow />
            <Craft />
            <Discuss />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}

export default App;
