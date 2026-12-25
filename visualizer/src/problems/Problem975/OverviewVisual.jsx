export default function OverviewVisual() {
  return (
    <div className="ov-975" role="img" aria-label="Array positions jump alternately to the next larger or smaller value, odd and even jumps taking turns">
      <style>{`
        .ov-975 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-975 .arc { stroke-dasharray: 120; animation: ov975-a 4.5s linear infinite; }
        .ov-975 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov975-a { 0% { stroke-dashoffset: 120; } 60%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-975 .arc { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[10, 3, 6, 2, 9].map((v, i) => <g key={i}><rect x={14 + i * 52} y="70" width="34" height="24" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 52} y="87" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        <path className="arc" pathLength="120" d="M 31 68 Q 90 14 150 68" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <path className="arc" pathLength="120" d="M 150 68 Q 200 20 240 68" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="22" textAnchor="middle" fontSize="11" fill="var(--text-dim)">odd jump (blue), even jump (amber)</text>
      </svg>
      <p className="cap">Odd jumps go to the smallest larger value; even jumps go to the largest smaller one. Count the good start points.</p>
    </div>
  );
}
