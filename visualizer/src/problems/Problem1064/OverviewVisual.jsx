export default function OverviewVisual() {
  return (
    <div className="ov-1064" role="img" aria-label="A sorted array where a binary search halves the range until it finds the index whose value equals the index">
      <style>{`
        .ov-1064 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1064 .lo { animation: ov1064-l 4s steps(3, end) infinite; }
        .ov-1064 .hi { animation: ov1064-h 4s steps(3, end) infinite; }
        .ov-1064 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1064-l { 0% { transform: translateX(0); } 100% { transform: translateX(80px); } }
        @keyframes ov1064-h { 0% { transform: translateX(0); } 100% { transform: translateX(-40px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1064 .lo, .ov-1064 .hi { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[-3, 0, 2, 4, 6, 9].map((v, i) => <g key={i}><rect x={14 + i * 42} y="34" width="34" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 42} y="52" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text><text x={31 + i * 42} y="76" textAnchor="middle" fontSize="9" fill="var(--text-dim)">{i}</text></g>)}
        <polygon className="lo" points="20,24 28,14 12,14" fill="var(--primary)" />
        <polygon className="hi" points="250,24 258,14 242,14" fill="#b45309" />
        <text x="140" y="96" textAnchor="middle" fontSize="11" fill="var(--text-dim)">value above index: search left; below: search right</text>
      </svg>
      <p className="cap">Since values strictly increase, compare value with index at the middle and move the bounds accordingly.</p>
    </div>
  );
}
