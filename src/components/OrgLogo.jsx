/**
 * Official high-resolution vector brand logos for Yanis's institutions & firms.
 * Uses official SVG assets hosted in `public/logos/` with contrast-matched institutional plates.
 */
export default function OrgLogo({ org, size = 40 }) {
  const boxStyle = {
    width: size,
    height: size,
    borderRadius: size <= 26 ? 6 : 9,
  };

  switch (org) {
    case 'bnp':
      return (
        <span className="org-logo-plate is-bnp-plate" style={boxStyle} title="BNP Paribas">
          <img
            src="./logos/bnp_alt.svg"
            alt="BNP Paribas"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </span>
      );

    case 'bpce':
      // Official Groupe BPCE SVG has ~2.6:1 aspect ratio -> give crisp wide plate at timeline/card size!
      return (
        <span
          className="org-logo-plate is-light-plate"
          style={{
            width: size <= 26 ? Math.round(size * 1.75) : Math.round(size * 1.85),
            height: size,
            borderRadius: size <= 26 ? 6 : 9,
            padding: size <= 26 ? '2px 4px' : '4px 7px',
          }}
          title="Groupe BPCE"
        >
          <img
            src="./logos/bpce_fr.svg"
            alt="Groupe BPCE"
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          />
        </span>
      );

    case 'ece':
      return (
        <span
          className="org-logo-plate is-light-plate"
          style={{
            width: size <= 26 ? Math.round(size * 1.65) : Math.round(size * 1.75),
            height: size,
            borderRadius: size <= 26 ? 6 : 9,
            padding: size <= 26 ? '2px 4px' : '4px 7px',
          }}
          title="ECE Paris — Omnes Education"
        >
          <img
            src="./logos/ece_fr.svg"
            alt="ECE Paris"
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          />
        </span>
      );

    case 'qrt':
      return (
        <span className="org-logo-plate is-qrt-plate" style={boxStyle} title="QRT — Qube Research & Technologies">
          <img
            src="./logos/qrt_large.svg"
            alt="QRT"
            style={{ width: '82%', height: '82%', objectFit: 'contain', display: 'block' }}
          />
        </span>
      );

    case 'hull':
      return (
        <span className="org-logo-plate is-hull-plate" style={boxStyle} title="Hull 10e — 37 Projets Quant">
          <svg
            width={Math.round(size * 0.78)}
            height={Math.round(size * 0.78)}
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Hull 10e"
          >
            <path
              d="M5 26C10 25 13 13 18 11C23 9 26 21 31 19"
              stroke="#ffd9b3"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M5 29H31"
              stroke="rgba(244,241,234,0.35)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="11" r="2.4" fill="#ffd9b3" />
          </svg>
        </span>
      );

    case 'mandify':
      return (
        <span className="org-logo-plate is-dark-plate" style={boxStyle} title="Mandify">
          <svg
            width={Math.round(size * 0.68)}
            height={Math.round(size * 0.68)}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Mandify"
          >
            <path
              d="M5 25V7L16 18L27 7V25"
              stroke="#ffd9b3"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    default:
      // CPGE Lycée Gustave Eiffel · Bordeaux
      return (
        <span className="org-logo-plate is-light-plate" style={boxStyle} title="CPGE PTSI — Lycée Gustave Eiffel">
          <svg
            width={Math.round(size * 0.82)}
            height={Math.round(size * 0.82)}
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="CPGE PTSI"
          >
            <path
              d="M18 5L11.5 23.5H15L16.4 19.2H19.6L21 23.5H24.5L18 5ZM17.1 16.4L18 13.4L18.9 16.4H17.1Z"
              fill="#111827"
            />
            <text
              x="18"
              y="31.5"
              textAnchor="middle"
              fill="#111827"
              fontSize="6.4"
              fontWeight="700"
              letterSpacing="1"
              fontFamily="Helvetica Neue, Inter, sans-serif"
            >
              PTSI
            </text>
          </svg>
        </span>
      );
  }
}
