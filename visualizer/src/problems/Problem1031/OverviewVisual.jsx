export default function OverviewVisual() {
  return (
    <div className="ov-1031" role="img" aria-label="Two windows of fixed lengths placed on a row without overlapping; the best sum of the two is tracked as the scan goes">
      <style>{`
        .ov-1031 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1031 .w1 { animation: ov1031-a 5s ease-in-out infinite; }
        .ov-1031 .w2 { animation: ov1031-b 5s ease-in-out infinite; }
        .ov-1031 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1031-a { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes ov1031-b { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (prefers-reduced-motion: reduce) { .ov-1031 .w1, .ov-1031 .w2 { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={14 + i * 32} y="34" width="26" height="24" rx="4" fill="var(--surface2)" stroke="var(--border)" />)}
        <rect className="w1" x="14" y="26" width="96" height="40" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <rect className="w2" x="142" y="26" width="128" height="40" rx="6" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">two blocks that do not overlap</text>
      </svg>
      <p className="cap">Sweep left to right and remember the best earlier window, pairing it with each new window.</p>
    </div>
  );
}
