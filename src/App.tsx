import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft } from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import type { Content } from './types';
import Header from './components/Header';
import { applyLanguage, effectiveLanguage } from './lib/i18n';
import { PageLoader, reducedMotion } from './components/Motion';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';

export default function App() {
  const [content] = useState<Content>(portfolioData);
  const [route, setRoute] = useState(window.location.pathname);
  const [loading, setLoading] = useState(true);
  const overlay = useRef<HTMLDivElement>(null);
  const navigating = useRef(false);
  const entranceDelay = useRef(loading ? 0.82 : 0);
  useEffect(() => {
    const pop = () => {
      entranceDelay.current = 0;
      flushSync(() => setRoute(window.location.pathname));
      const target = window.location.hash
        ? document.getElementById(window.location.hash.slice(1))
        : null;
      if (target) target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', pop);
    return () => {
      window.removeEventListener('popstate', pop);
    };
  }, []);
  useEffect(() => {
    document.title = route.startsWith('/admin')
      ? `${content.profile.brand}. / Studio`
      : `${content.profile.name} - ${content.profile.role}`;
  }, [content.profile, route]);
  const navigate = useCallback((to: string) => {
    if (navigating.current) return;
    const target = new URL(to, window.location.origin);
    if (target.pathname === window.location.pathname) {
      if (target.hash)
        document
          .querySelector(target.hash)
          ?.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth' });
      else window.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
      return;
    }
    const apply = () => {
      entranceDelay.current = 0;
      window.history.pushState({}, '', target.pathname + target.hash);
      // Render halaman tujuan secara sinkron supaya elemen hash sudah ada
      // sebelum overlay mulai membuka — scroll terjadi dalam satu langkah,
      // tanpa jeda yang membuat halaman Beranda terlihat sesaat.
      flushSync(() => setRoute(target.pathname));
      const hashTarget = target.hash
        ? document.getElementById(target.hash.slice(1))
        : null;
      if (hashTarget) hashTarget.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        document.getElementById('main-content')?.focus({ preventScroll: true }),
      );
    };
    if (reducedMotion() || !overlay.current) {
      apply();
      return;
    }
    navigating.current = true;
    const overlayEl = overlay.current;
    // Animasi overlay memakai rAF sendiri (bukan gsap.ticker) karena
    // Motion.tsx menonaktifkan lag-smoothing GSAP (butuh Lenis), yang membuat
    // tween GSAP "mengejar" waktu saat render halaman memblokir thread.
    // Delta per-frame di-cap: frame berat dihitung sebagai satu frame biasa,
    // sehingga animasi tidak pernah melompat.
    const easeInOut = (t: number) => (t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (1 - t) ** 4);
    const animate = (from: number, to: number, duration: number, delay: number, done: () => void) => {
      let acc = -delay;
      let last = 0;
      const step = (now: number) => {
        const dt = last ? now - last : 16;
        last = now;
        acc += dt > 60 ? 16 : dt;
        if (acc < 0) {
          requestAnimationFrame(step);
          return;
        }
        const p = Math.min(acc / duration, 1);
        overlayEl.style.transform = `translateY(${from + (to - from) * easeInOut(p)}%)`;
        if (p < 1) requestAnimationFrame(step);
        else done();
      };
      requestAnimationFrame(step);
    };
    // Fase naik (tutup layar) → apply() (render blokir thread sebentar, layar
    // tetap tertutup penuh) → fase keluar (buka layar) dimulai setelahnya.
    animate(100, 0, 500, 0, () => {
      apply();
      animate(0, -100, 650, 50, () => {
        overlayEl.style.transform = 'translateY(100%)';
        navigating.current = false;
      });
    });
  }, []);
  const [visitorLang, setVisitorLang] = useState('');
  const language = effectiveLanguage(content.settings);
  useEffect(() => {
    applyLanguage(language);
  }, [language, visitorLang]);
  const slug = route.startsWith('/projects/')
    ? route.slice('/projects/'.length).replace(/\/$/, '')
    : '';
  const project = content.projects.find((item) => item.slug === slug);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>
      {route === '/' && (
        <Header
          profile={content.profile}
          copy={content.copy}
          isHome={true}
          navigate={navigate}
          language={content.settings?.languageMode ? language : undefined}
          onLanguage={setVisitorLang}
        />
      )}
      <div id="main-content" tabIndex={-1}>
        {route === '/' ? (
          <Portfolio content={content} navigate={navigate} entranceDelay={entranceDelay.current} />
        ) : project ? (
          <ProjectDetail key={project.id} project={project} content={content} navigate={navigate} />
        ) : (
          <main className="not-found">
            <span className="eyebrow">404 / A SMALL DETOUR</span>
            <h1>
              Nothing here.
              <br />
              Plenty to explore.
            </h1>
            <a
              className="button primary"
              href="/"
              onClick={(event) => {
                event.preventDefault();
                navigate('/');
              }}
            >
              <ArrowLeft size={16} />
              Back to home
            </a>
          </main>
        )}
      </div>
      {loading && (
        <PageLoader
          brand={content.profile.brand}
          caption={content.copy.loadingCaption}
          onComplete={() => setLoading(false)}
        />
      )}
      <div className="page-transition-shell" aria-hidden="true">
        <div ref={overlay} className="page-transition" />
      </div>
    </>
  );
}
