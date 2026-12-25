export default function OverviewVisual() {
  return (
    <div className="ov-971" role="img" aria-label="A tree compared against a sequence; the walk stops when a node does not match, and flips are counted">
      <style>{`
        .ov-971 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-971 .walk { animation: ov971-w 4.5s steps(3, end) infinite; }
        .ov-971 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov971-w { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-971 .walk { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 3, 2, 4].map((v, i) => <g key={i}><rect x={14 + i * 52} y="30" width="42" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={35 + i * 52} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <rect className="walk" x="10" y="24" width="50" height="40" rx="7" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">walk the tree in order; flip a node when the next expected value is on its other side</text>
      </svg>
      <p className="cap">Walk preorder with the sequence; a mismatch flips that node's children, which is recorded.</p>
    </div>
  );
}
