export default function HeroChrome({ chrome, opacity }) {
  return (
    <div className="hero-chrome" style={{ opacity }} aria-hidden="true">
      <span className="chrome-mark tl">+</span>
      <span className="chrome-mark tr">+</span>
      <span className="chrome-mark bl">+</span>
      <span className="chrome-mark br">+</span>

      <div className="hm hm-tl">
        <span className="hm-name">{chrome.name}</span>
        <span className="hm-role">{chrome.role}</span>
      </div>

      <div className="hm hm-tr">{chrome.year}</div>
      <div className="hm hm-bl">{chrome.motto}</div>
      <div className="hm hm-right">{chrome.location}</div>
    </div>
  );
}
