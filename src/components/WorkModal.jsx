import { useEffect } from 'react';
import { CONTACT } from '../data/profile';

export default function WorkModal({ item, labels, onClose }) {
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

        {item.cover && (
          <div className="wk-detail-banner">
            <img src={item.cover} alt={item.name} />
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
          </div>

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
    </>
  );
}
