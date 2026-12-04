/**
 * Crisp institutional vector brand marks for Yanis's companies & institutions.
 */
export default function OrgLogo({ org, size = 40 }) {
  switch (org) {
    case 'bnp':
      // BNP Paribas iconic emerald green square with stylized 4-swallow flight curve
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="BNP Paribas"
        >
          <defs>
            <linearGradient id="bnpGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00a86b" />
              <stop offset="55%" stopColor="#00915a" />
              <stop offset="100%" stopColor="#006b42" />
            </linearGradient>
          </defs>
          <rect width="44" height="44" rx="9" fill="url(#bnpGrad)" />
          {/* 4 stylized flying stars/birds along upward arc */}
          <path
            d="M8.5 29.5c2.2-1.2 4.3-1.4 6.2-.7-1.6-.9-2.8-2.2-3.4-3.7.4 1.6-.6 3.2-2.8 4.4Z"
            fill="#ffffff"
          />
          <path
            d="M15.8 23.2c2.5-1.5 5.1-1.9 7.6-1.1-2-1.1-3.5-2.6-4.2-4.6.4 2-.9 4-3.4 5.7Z"
            fill="#ffffff"
          />
          <path
            d="M23.5 16.8c2.6-1.4 5.3-1.6 7.8-.7-2.1-1.2-3.6-2.7-4.4-4.7.4 2-.9 3.9-3.4 5.4Z"
            fill="#ffffff"
          />
          <path
            d="M31.4 12.2c2-.9 4-.9 5.8-.2-1.5-.9-2.5-2-3.1-3.4.3 1.4-.6 2.7-2.7 3.6Z"
            fill="#ffffff"
          />
          <text
            x="22"
            y="38.2"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="0.9"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            BNP
          </text>
        </svg>
      );

    case 'bpce':
      // Groupe BPCE signature deep plum-violet with dynamic white crescent/loop mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Groupe BPCE"
        >
          <defs>
            <linearGradient id="bpceGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6c3299" />
              <stop offset="100%" stopColor="#421c66" />
            </linearGradient>
          </defs>
          <rect width="44" height="44" rx="9" fill="url(#bpceGrad)" />
          {/* Iconic BPCE stylized ribbon circle */}
          <path
            d="M22 8.5c-4.9 0-8.8 3.6-8.8 8.1 0 3.7 2.6 6.8 6.2 7.8-2.3-1.4-3.7-3.9-3.7-6.8 0-4.1 3.1-7.4 7.1-7.4 3.4 0 6.2 2.4 6.8 5.6.3-4.1-3-7.3-7.6-7.3Z"
            fill="#ffffff"
          />
          <path
            d="M29.6 15.2c.6 3.5-1.5 6.8-4.8 7.9-1.9.6-4 .4-5.7-.4 1.6 1.6 4.1 2.4 6.6 1.8 4-1 6.4-4.9 5.4-8.8-.3-1.1-.8-2-1.5-2.8.1.8.1 1.5 0 2.3Z"
            fill="#ffd9b3"
          />
          <text
            x="22"
            y="36.8"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            BPCE
          </text>
        </svg>
      );

    case 'ece':
      // ECE Paris Engineering School teal-navy badge
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ECE Paris"
        >
          <defs>
            <linearGradient id="eceGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00738c" />
              <stop offset="100%" stopColor="#09384a" />
            </linearGradient>
          </defs>
          <rect width="44" height="44" rx="9" fill="url(#eceGrad)" />
          <rect
            x="4"
            y="4"
            width="36"
            height="36"
            rx="6"
            stroke="rgba(255,217,179,0.35)"
            strokeWidth="1"
          />
          <text
            x="22"
            y="24.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="1.1"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            ECE
          </text>
          <text
            x="22"
            y="34.5"
            textAnchor="middle"
            fill="#ffd9b3"
            fontSize="5.8"
            fontWeight="600"
            letterSpacing="1.6"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            PARIS
          </text>
        </svg>
      );

    case 'qrt':
      // QRT (Qube Research & Technologies) sleek obsidian + gold isometric cube mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="QRT — Qube Research & Technologies"
        >
          <rect width="44" height="44" rx="9" fill="#12161f" />
          <rect
            x="1.5"
            y="1.5"
            width="41"
            height="41"
            rx="8"
            stroke="rgba(255,217,179,0.45)"
            strokeWidth="1.2"
          />
          {/* Isometric wireframe cube */}
          <path
            d="M22 7.5L31 12.6V22.8L22 27.9L13 22.8V12.6L22 7.5Z"
            stroke="#ffd9b3"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M22 7.5V17.7M22 17.7L31 12.6M22 17.7L13 12.6" stroke="#ffd9b3" strokeWidth="1.2" />
          <text
            x="22"
            y="37.5"
            textAnchor="middle"
            fill="#f4f1ea"
            fontSize="7.4"
            fontWeight="700"
            letterSpacing="1.4"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            QRT
          </text>
        </svg>
      );

    case 'mandify':
      // Mandify minimalist dark-gold geometric M emblem
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Mandify"
        >
          <rect width="44" height="44" rx="9" fill="#161b26" />
          <rect
            x="1.5"
            y="1.5"
            width="41"
            height="41"
            rx="8"
            stroke="rgba(244,241,234,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M11 31V13L22 24L33 13V31"
            stroke="#ffd9b3"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      // CPGE Lycée Gustave Eiffel · Bordeaux
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="CPGE PTSI"
        >
          <rect width="44" height="44" rx="9" fill="#f4f1ea" />
          <path
            d="M22 9L14.5 29H18.4L20.1 24H23.9L25.6 29H29.5L22 9ZM21 20.8L22 17.6L23 20.8H21Z"
            fill="#141a26"
          />
          <text
            x="22"
            y="37.8"
            textAnchor="middle"
            fill="#141a26"
            fontSize="6.4"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="Helvetica Neue, Inter, sans-serif"
          >
            PTSI
          </text>
        </svg>
      );
  }
}
