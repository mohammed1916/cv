export default function OverviewVisual() {
  return (
    <div className="ov-1008" role="img" aria-label="A preorder sequence of values fills a binary search tree; each value is placed inside the range set by its ancestors">
      <style>{`
        .ov-1008 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1008 .place { opacity: 0; animation: ov1008-p 5s ease-in-out infinite; }
        .ov-1008 .p2 { animation-delay: 1.3s; } .ov-1008 .p3 { animation-delay: 2.6s; }
        .ov-1008 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1008-p { 0%, 10% { opacity: 0; } 30%, 80% { opacity: 1; } 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-1008 .place { opacity: 1; animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="24" fontSize="12" fill="var(--text)">preorder: 8, 5, 1, 7, 10</text>
        <circle cx="140" cy="48" r="11" fill="var(--primary)" /><text x="140" y="52" textAnchor="middle" fontSize="10" fill="#fff">8</text>
        <g className="place"><circle cx="90" cy="82" r="11" fill="var(--surface2)" stroke="var(--border)" /><text x="90" y="86" textAnchor="middle" fontSize="10" fill="var(--text)">5</text></g>
        <g className="place p2"><circle cx="190" cy="82" r="11" fill="var(--surface2)" stroke="var(--border)" /><text x="190" y="86" textAnchor="middle" fontSize="10" fill="var(--text)">10</text></g>
        <g className="place p3"><circle cx="60" cy="100" r="9" fill="var(--surface2)" stroke="var(--border)" /></g>
      </svg>
      <p className="cap">Each new value descends from the root, staying within the bounds its ancestors set, then attaches as a leaf.</p>
    </div>
  );
}
