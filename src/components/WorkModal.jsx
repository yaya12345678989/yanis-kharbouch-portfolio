import { useEffect } from 'react';
import { CONTACT } from '../data/profile';
import { HULL_CHAPTERS, HULL_REPO_URL } from '../data/hullProjects';

export default function WorkModal({ item, labels, lang, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const hullList = item.hullRange
    ? HULL_CHAPTERS.filter((c) => c.chapter >= item.hullRange[0] && c.chapter <= item.hullRange[1])
    : [];

  return (
    <>
      <div className="wk-detail-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="wk-detail" role="dialog" aria-modal="true" aria-label={item.name}>
        <button
          type="button"
          className="wk-detail-close"
          onClick={onClose}
          aria-label={labels.close}
        >
          ✕
        </button>

        {(item.chartImg || item.cover) && (
          <div className="wk-detail-banner">
            <img src={item.chartImg || item.cover} alt={item.name} />
          </div>
        )}

        <div className="wk-detail-body">
          <div className="wk-detail-kicker">{item.kicker}</div>
          <h2 className="wk-detail-title">{item.name}</h2>
          <p className="wk-detail-sub">{item.subtitle}</p>

          <div className="wk-badges">
            {item.metric && <span className="wk-badge is-metric">{item.metric}</span>}
            {item.badges
              ?.filter((badge) => badge !== item.metric)
              .map((badge) => (
                <span className="wk-badge" key={badge}>
                  {badge}
                </span>
              ))}
          </div>

          <div className="wk-divider" />

          <div className="wk-md">
            {item.sections?.map((sec, idx) => (
              <div key={idx}>
                {sec.heading && <h2>{sec.heading}</h2>}
                {sec.paragraphs?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.quote && <blockquote>{sec.quote}</blockquote>}
              </div>
            ))}

            {hullList.length > 0 && (
              <div className="hull-chapter-grid">
                {hullList.map((ch) => (
                  <div className="hull-ch-card" key={ch.chapter}>
                    <div className="hull-ch-head">
                      <span className="hull-ch-no">CH. {String(ch.chapter).padStart(2, '0')}</span>
                      <span className="hull-ch-date">{ch.data_date}</span>
                    </div>
                    <h3 className="hull-ch-title">
                      {lang === 'en' ? ch.title_en : ch.title_fr}
                    </h3>
                    <div className="hull-ch-metrics">
                      {Object.entries(ch.metrics).map(([k, v]) => (
                        <div className="hull-ch-metric" key={k}>
                          <span className="hull-ch-k">{k}</span>
                          <span className="hull-ch-v">{v}</span>
                        </div>
                      ))}
                    </div>
                    <p className="hull-ch-note">{ch.takeaway_fr}</p>
                    <a
                      className="hull-ch-link"
                      href={`${HULL_REPO_URL}/blob/main/${ch.script}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ch.script} ↗
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="wk-modal-actions">
            {hullList.length > 0 && (
              <a
                className="wk-detail-link"
                href={HULL_REPO_URL}
                target="_blank"
                rel="noreferrer"
              >
                {lang === 'en' ? 'View all 37 Python projects on GitHub' : 'Voir les 37 projets Python sur GitHub'} ↗
              </a>
            )}
            <a
              className="wk-detail-link"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              {labels.visitLinkedin} ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
