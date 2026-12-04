import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../data/profile';
import OrgLogo from './OrgLogo';

const CARD_ORG = {
  '01': 'bnp',
  '02': 'qrt',
  '03': 'bpce',
  '04': 'mandify',
  '05': 'hull',
};

export default function WorksGallery({ works, lang, onSelectWork }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      if (window.innerWidth <= 640) {
        setTranslateX(0);
        setProgress(0);
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const maxShift = Math.max(track.scrollWidth - window.innerWidth, 0);
      setProgress(raw);
      setTranslateX(-raw * maxShift);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [works]);

  return (
    <section className="works" id="works" ref={sectionRef}>
      <div className="wk-gallery">
        <div className="wk-gallery-head">
          <h2 className="wk-gallery-title">{works.title}</h2>
          <span className="wk-gallery-sub">{works.subtitle}</span>
        </div>

        <div
          className="wk-track"
          ref={trackRef}
          style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
        >
          {works.categories.map((cat) => (
            <article className="wk-card" key={cat.no}>
              <div>
                <div className="wk-card-top">
                  <div>
                    <div className="wk-card-no-row">
                      <OrgLogo org={CARD_ORG[cat.no] || 'bnp'} size={34} />
                      <div className="wk-card-no">{cat.no}</div>
                    </div>
                    <h3 className="wk-card-title">{cat.title}</h3>
                    <p className="wk-card-tagline">{cat.tagline}</p>
                  </div>
                  <div className="wk-card-cover">
                    <img src={cat.cover} alt={cat.title} loading="lazy" />
                  </div>
                </div>

                <div className="wk-lines">
                  {cat.items.map((item) => (
                    <button
                      type="button"
                      className="wk-line-btn"
                      key={item.slug}
                      onClick={() => onSelectWork({ ...item, cover: cat.cover })}
                    >
                      <span className="wk-line-name">{item.name}</span>
                      <span className="wk-line-meta">
                        {item.metric && <span className="wk-line-num">{item.metric}</span>}
                        {item.tags?.map((tag, i) => (
                          <span key={tag}>
                            <span className="wk-line-sep">· </span>
                            <span className="wk-line-tag">{tag}</span>
                            {i < item.tags.length - 1 ? ' ' : ''}
                          </span>
                        ))}
                        <span className="wk-line-arrow" aria-hidden="true">
                          →
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {cat.footText && (
                <div className="wk-foot">
                  <strong>
                    {cat.footLabel}
                    {lang === 'fr' ? ' :' : ':'}
                  </strong>{' '}
                  {cat.footText}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="wk-footer-bar">
          <div className="wk-contact-mini">
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>·</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div className="wk-progress" aria-hidden="true">
            <div
              className="wk-progress-fill"
              style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }}
            />
          </div>
          <div className="wk-hint">{works.hint}</div>
        </div>
      </div>
    </section>
  );
}
