export default function OverviewVisual() {
  return (
    <div className="ov-902" role="img" aria-label="A digit set and a target number; each digit position counts the smaller choices and the shorter lengths add up">
      <style>{`
        .ov-902 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-902 .lit { animation: ov902-lit 4s ease-in-out infinite; }
        .ov-902 .l2 { animation-delay: 1.3s; } .ov-902 .l3 { animation-delay: 2.6s; }
        .ov-902 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov902-lit { 0%, 100% { opacity: 0.3; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-902 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="18" fontSize="11" fill="var(--text-dim)">allowed digits</text>
        {['1', '3', '5'].map((d, i) => <rect key={d} className={'lit' + (i ? ' l' + (i + 1) : '')} x={14 + i * 40} y="26" width="30" height="24" rx="5" fill="var(--primary)" />)}
        {['1', '3', '5'].map((d, i) => <text key={'t' + d} x={29 + i * 40} y="43" textAnchor="middle" fontSize="12" fill="#fff">{d}</text>)}
        <text x="10" y="80" fontSize="11" fill="var(--text-dim)">shorter lengths: add 3 + 9 + …</text>
        <text x="10" y="100" fontSize="11" fill="var(--text)">same length: one digit at a time, count smaller choices</text>
      </svg>
      <p className="cap">Count all shorter numbers first, then walk the target's digits and count how many choices stay below it.</p>
    </div>
  );
}
