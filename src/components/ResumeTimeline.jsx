import { CONTACT } from '../data/profile';
import OrgLogo from './OrgLogo';

const BADGE_TO_ORG = {
  'is-prepa': 'prepa',
  'is-ece': 'ece',
  'is-bpce': 'bpce',
  'is-bnp': 'bnp',
  'is-qrt': 'qrt',
};

export default function ResumeTimeline({ title, entries, activePoint, lang }) {
  return (
    <section className="resume" id="resume">
      <div className="resume-col">
        <h2 className="resume-title">{title}</h2>
        <div className="timeline">
          {entries.map((entry) => {
            const isActive = activePoint === entry.id;
            const orgKey = BADGE_TO_ORG[entry.badgeClass] || 'prepa';
            return (
              <article
                key={entry.id}
                data-point={entry.id}
                className={`tl-entry${isActive ? ' is-active' : ''}`}
              >
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <div className="tl-period">{entry.period}</div>
                  <div className="tl-head">
                    <div className="tl-logo-wrap">
                      <OrgLogo org={orgKey} size={42} />
                      {orgKey === 'qrt' && <OrgLogo org="mandify" size={42} />}
                    </div>
                    <h3 className="tl-place">{entry.place}</h3>
                  </div>
                  <div className="tl-role">{entry.role}</div>
                  <ul className="tl-points">
                    {entry.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                  {entry.tags && (
                    <div className="tl-tags">
                      {entry.tags.map((tag) => (
                        <span className="tl-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {entry.showLinks && (
                    <div className="tl-actions">
                      <a
                        className="tl-social-btn"
                        href={CONTACT.linkedin}
                        target="_blank"
                        rel="noreferrer"
                      >
                        LinkedIn ↗
                      </a>
                      <a className="tl-social-btn" href={`mailto:${CONTACT.email}`}>
                        {lang === 'fr' ? 'Me contacter' : 'Email me'} ↗
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
