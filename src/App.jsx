import { useCallback, useEffect, useState } from 'react';
import { CONTACT, COPY } from './data/profile';
import HeroScene from './scene/HeroScene';
import NoiseOverlay from './components/NoiseOverlay';
import HeroChrome from './components/HeroChrome';
import OrgLogo from './components/OrgLogo';
import ResumeTimeline from './components/ResumeTimeline';
import WorksGallery from './components/WorksGallery';
import WorkModal from './components/WorkModal';

export default function App() {
  const [lang, setLang] = useState('fr');
  const [ready, setReady] = useState(false);
  const [activeStage, setActiveStage] = useState('hero');
  const [activePoint, setActivePoint] = useState('');
  const [selectedWork, setSelectedWork] = useState(null);
  const [scrollState, setScrollState] = useState({
    heroOpacity: 1,
    heroBlur: 0,
    heroShift: 0,
    chromeOpacity: 1,
    scrimOpacity: 0,
    railOpacity: 0,
    fogAlpha: 0,
  });

  const t = COPY[lang];

  const handleReady = useCallback(() => {
    setTimeout(() => setReady(true), 240);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 900;

      // Hero fade & blur
      const heroProgress = Math.min(Math.max(y / (vh * 0.65), 0), 1);
      const heroOpacity = 1 - heroProgress;
      const heroBlur = heroProgress * 8;
      const heroShift = -heroProgress * 28;
      const chromeOpacity = Math.max(0, 1 - heroProgress * 1.15);

      // Scrim & frosted right rail ramp in during Résumé
      const resumeEl = document.getElementById('resume');
      const worksEl = document.getElementById('works');
      let scrimOpacity = Math.min(Math.max((y - vh * 0.25) / (vh * 0.55), 0), 1);
      let railOpacity = Math.min(Math.max((y - vh * 0.35) / (vh * 0.55), 0), 1);
      let fogAlpha = Math.min(Math.max((y - vh * 0.3) / (vh * 0.8), 0), 0.34);

      let nextStage = 'hero';
      let nextPoint = '';

      if (worksEl) {
        const worksTop = worksEl.getBoundingClientRect().top;
        if (worksTop < vh * 0.65) {
          const intoWorks = Math.min(Math.max((vh * 0.65 - worksTop) / (vh * 0.45), 0), 1);
          fogAlpha = 0.34 + intoWorks * 0.6;
          railOpacity = Math.max(0, 1 - intoWorks * 1.4);
          scrimOpacity = Math.max(0.35, 1 - intoWorks * 0.65);
          nextStage = 'works';
        }
      }

      if (nextStage !== 'works' && resumeEl) {
        const entries = Array.from(resumeEl.querySelectorAll('[data-point]'));
        let closestId = '';
        let closestDist = Infinity;
        const focusY = vh * 0.42;

        entries.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const mid = rect.top + Math.min(rect.height * 0.22, 120);
          const dist = Math.abs(mid - focusY);
          if (rect.top < vh * 0.78 && rect.bottom > vh * 0.1 && dist < closestDist) {
            closestDist = dist;
            closestId = el.getAttribute('data-point') || '';
          }
        });

        if (closestId) {
          nextStage = closestId;
          nextPoint = closestId;
        }
      }

      setActiveStage(nextStage);
      setActivePoint(nextPoint);
      setScrollState({
        heroOpacity,
        heroBlur,
        heroShift,
        chromeOpacity,
        scrimOpacity,
        railOpacity,
        fogAlpha,
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Initial preloader */}
      <div className={`loading-screen${ready ? ' is-done' : ''}`} aria-hidden={ready}>
        <svg className="loading-spinner" viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="#ffd9b3"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="82 48"
          />
        </svg>
        <div className="loading-label">Yanis Kharbouch · 2026</div>
      </div>

      {/* Layered fixed WebGL & editorial atmosphere */}
      <HeroScene activeStage={activeStage} onReady={handleReady} />
      <div className="scrim" style={{ '--scrim-opacity': scrollState.scrimOpacity }} />
      <div className="hero-gradient" />
      <div className="glass-rail" style={{ '--rail-opacity': scrollState.railOpacity }} />
      <div className="stage-fog" style={{ '--fog-alpha': scrollState.fogAlpha }} />

      {/* Editorial inset chrome */}
      <HeroChrome chrome={t.chrome} opacity={scrollState.chromeOpacity} />

      {/* Film grain WebGL overlay */}
      <NoiseOverlay />

      {/* Top-right controls: LinkedIn + Language Toggle */}
      <div className="top-controls">
        <a
          className="ctrl-pill icon-link"
          href={CONTACT.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
        </a>
        <a
          className="ctrl-pill icon-link"
          href={`mailto:${CONTACT.email}`}
          aria-label="Email"
          title={CONTACT.email}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>
        <button
          type="button"
          className="ctrl-pill lang-toggle"
          onClick={() => setLang((prev) => (prev === 'fr' ? 'en' : 'fr'))}
          aria-label="Toggle language"
        >
          {t.langSwitch}
        </button>
      </div>

      {/* Scrollable editorial document */}
      <main className="content">
        <section className="hero" id="hero">
          <div
            className="hero-inner"
            style={{
              opacity: scrollState.heroOpacity,
              filter: `blur(${scrollState.heroBlur}px)`,
              transform: `translate3d(0, ${scrollState.heroShift}px, 0)`,
            }}
          >
            <h1 className="about-title">{t.hero.title}</h1>
            <p className="about-body">{t.hero.body}</p>
            <div className="hero-orgs" aria-label="Expériences et formation">
              <span className="hero-org-pill">
                <OrgLogo org="bnp" size={22} />
                <span>BNP Paribas</span>
              </span>
              <span className="hero-org-pill">
                <OrgLogo org="bpce" size={22} />
                <span>Groupe BPCE</span>
              </span>
              <span className="hero-org-pill">
                <OrgLogo org="qrt" size={22} />
                <span>QRT × ENS · Top 1%</span>
              </span>
              <span className="hero-org-pill">
                <OrgLogo org="ece" size={22} />
                <span>ECE Paris</span>
              </span>
            </div>
            <div className="scroll-cue" aria-hidden="true">
              <span className="scroll-cue-label">{t.hero.scroll}</span>
              <div className="scroll-cue-track">
                <span className="scroll-cue-dot" />
              </div>
            </div>
          </div>
        </section>

        <ResumeTimeline
          title={t.resumeTitle}
          entries={t.timeline}
          activePoint={activePoint}
          lang={lang}
        />

        <WorksGallery works={t.works} lang={lang} onSelectWork={setSelectedWork} />
      </main>

      <WorkModal
        item={selectedWork}
        lang={lang}
        labels={{ close: t.works.close, visitLinkedin: t.works.visitLinkedin }}
        onClose={() => setSelectedWork(null)}
      />
    </>
  );
}
