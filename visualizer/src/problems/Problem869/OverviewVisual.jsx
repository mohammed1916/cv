export default function OverviewVisual() {
  return (
    <div className="ov-869" role="img" aria-label="Digits of a number shuffle, then their count signature is matched against each power of two">
      <style>{`
        .ov-869 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-869 .tile { animation: ov869-shuffle 4s ease-in-out infinite; }
        .ov-869 .t2 { animation-delay: 0.3s; } .ov-869 .t3 { animation-delay: 0.6s; }
        .ov-869 .pow { animation: ov869-hit 4s ease-in-out infinite; }
        .ov-869 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov869-shuffle { 0%, 100% { transform: translateX(0); } 40%, 60% { transform: translateX(24px); } }
        @keyframes ov869-hit { 0%, 60% { fill: var(--surface2); } 75%, 100% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-869 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['2', '1', '8'].map((d, i) => (
          <g key={d} className={'tile' + (i ? ' t' + (i + 1) : '')}>
            <rect x={14 + i * 34} y="10" width="28" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={28 + i * 34} y="30" textAnchor="middle" fontSize="13" fill="var(--text)">{d}</text>
          </g>
        ))}
        {[1, 2, 4, 8, 16].map((p, i) => (
          <g key={p}>
            <rect className="pow" x={14 + i * 50} y="72" width="42" height="28" rx="6" stroke="var(--border)" />
            <text x={35 + i * 50} y="91" textAnchor="middle" fontSize="11" fill="var(--text)">{p}</text>
          </g>
        ))}
      </svg>
      <p className="cap">Compare the digit counts with each power of two. A match means the digits can be rearranged.</p>
    </div>
  );
}
