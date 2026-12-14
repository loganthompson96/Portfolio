import styles from './JobArt.module.css';

const INK = 'var(--ink)';
const STRIPES = Array.from({ length: 8 }, (_, i) => ({ x: 24 + i * 26.5, fill: i % 2 === 0 ? '#E4472B' : '#FFFFFF' }));
const PRODUCE = ['#FF7A59', '#FDC700', '#7BC67B', '#FF7A59'];

function Produce({ x }) {
  return PRODUCE.map((fill, k) => <circle key={k} cx={x + 10 + k * 13} cy={128 - (k % 2) * 3} r="6" fill={fill} />);
}

/** A grocery store front, for WinCo. */
function Store() {
  return (
    <svg className={styles.art} viewBox="0 0 260 170" role="img" aria-label="A grocery store">
      <path d="M8 156 L 252 156" stroke={INK} strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
      <path d="M100 44 V 58 M 160 44 V 58" stroke={INK} strokeWidth="4" />
      <rect x="80" y="14" width="100" height="30" rx="8" fill={INK} />
      <path d="M100 29 H 160" stroke="#FDC700" strokeWidth="5" strokeLinecap="round" />
      <rect x="30" y="66" width="200" height="90" fill="#FFFFFF" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {STRIPES.map((s) => (
        <rect key={s.x} x={s.x} y="56" width="26.5" height="22" fill={s.fill} />
      ))}
      <rect x="24" y="56" width="212" height="22" fill="none" stroke={INK} strokeWidth="4" />
      {STRIPES.map((s) => (
        <path key={s.x} d={`M${s.x} 78 a13.25 11 0 0 0 26.5 0 Z`} fill={s.fill} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      ))}
      <rect x="44" y="98" width="58" height="40" rx="4" fill="#9FD3FF" stroke={INK} strokeWidth="4" />
      <Produce x={44} />
      <rect x="158" y="98" width="58" height="40" rx="4" fill="#9FD3FF" stroke={INK} strokeWidth="4" />
      <Produce x={158} />
      <rect x="112" y="98" width="36" height="58" fill="#9FD3FF" stroke={INK} strokeWidth="4" />
      <circle cx="140" cy="128" r="3" fill={INK} />
    </svg>
  );
}

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 112)`}>
      <g className={styles.spin}>
        <circle r="20" fill={INK} />
        <circle r="9" fill="#FFFFFF" />
        <path d="M-9 0 H 9 M 0 -9 V 9" stroke={INK} strokeWidth="3" />
      </g>
    </g>
  );
}

/** A car on the move, for American Credit Acceptance's auto lending. */
function Car() {
  return (
    <svg className={styles.art} viewBox="0 0 260 150" role="img" aria-label="A car">
      <path d="M8 134 L 252 134" stroke={INK} strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
      <path d="M4 78 H 22 M 0 94 H 16" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <g className={styles.bob}>
        <path
          d="M30 108 L 30 90 C 30 82, 36 78, 44 76 L 78 70 L 104 44 C 108 40, 114 38, 120 38 L 176 38 C 184 38, 190 42, 194 48 L 212 72 L 226 76 C 234 78, 238 84, 238 92 L 238 108 Z"
          fill="#FF7A59"
          stroke={INK}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path d="M114 50 L 94 72 L 146 72 L 146 50 Z" fill="#9FD3FF" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M156 50 L 156 72 L 202 72 L 188 52 C 186 50, 184 50, 182 50 Z" fill="#9FD3FF" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M151 76 L 151 104" stroke={INK} strokeWidth="3" />
        <rect x="226" y="84" width="12" height="8" rx="3" fill="#FDC700" stroke={INK} strokeWidth="3" />
      </g>
      <Wheel x={80} />
      <Wheel x={196} />
    </svg>
  );
}

const ART = { store: Store, car: Car };

export default function JobArt({ kind }) {
  const Art = ART[kind];
  return Art ? <Art /> : null;
}
