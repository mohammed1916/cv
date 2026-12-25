export default function OverviewVisual() {
  return (
    <div className="ov-1004" role="img" aria-label="A row of bits with a window that grows while it holds at most k zeros and shrinks from the left when it holds more">
      <style>{`
        .ov-1004 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1004 .win { animation: ov1004-w 5s ease-in-out infinite; }
        .ov-1004 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1004-w { 0% { transform: translateX(0); } 100% { transform: translateX(96px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1004 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 1, 0, 1, 0, 0, 1, 1].map((b, i) => <g key={i}><rect x={12 + i * 32} y="30" width="28" height="26" rx="4" fill={b ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" /><text x={26 + i * 32} y="48" textAnchor="middle" fontSize="12" fill={b ? '#fff' : 'var(--text)'}>{b}</text></g>)}
        <rect className="win" x="10" y="22" width="96" height="40" rx="7" fill="none" stroke="#b45309" strokeWidth="2.5" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">window holds at most k zeros</text>
      </svg>
      <p className="cap">Extend the window to the right; when it holds more than k zeros, move its left edge until it is valid again.</p>
    </div>
  );
}
