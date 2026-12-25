export default function OverviewVisual() {
  return (
    <div className="ov-1028" role="img" aria-label="A preorder string where dashes give each value's depth; a stack of ancestors rebuilds the tree">
      <style>{`
        .ov-1028 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1028 .push { animation: ov1028-p 4.5s ease-in-out infinite; }
        .ov-1028 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1028-p { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1028 .push { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="28" fontSize="12" fill="var(--text)">1-2--3---4-5</text>
        {[['1', 0], ['2', 1], ['3', 2], ['4', 3]].map(([v, d], i) => <g key={v} className="push" style={{ animationDelay: i * 0.2 + 's' }}><rect x={14 + d * 60} y={44 + i * 12} width="46" height="16" rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={37 + d * 60} y={56 + i * 12} textAnchor="middle" fontSize="10" fill="var(--text)">{v}</text></g>)}
        <text x="180" y="88" fontSize="11" fill="var(--text-dim)">depth = number of dashes</text>
      </svg>
      <p className="cap">Count the dashes for depth; keep a stack of ancestors and attach each node under the nearest shallower one.</p>
    </div>
  );
}
