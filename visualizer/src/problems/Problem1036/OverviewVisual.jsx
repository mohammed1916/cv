export default function OverviewVisual() {
  return (
    <div className="ov-1036" role="img" aria-label="A huge grid with blocked cells; two capped searches from each corner decide whether a path can escape the enclosure">
      <style>{`
        .ov-1036 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1036 .search { animation: ov1036-s 4s ease-in-out infinite; }
        .ov-1036 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1036-s { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1036 .search { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <rect x="20" y="10" width="200" height="90" rx="4" fill="var(--surface2)" stroke="var(--border)" />
        {[[40, 20], [60, 20], [80, 20], [40, 40], [40, 60], [40, 80]].map(([x, y], i) => <rect key={i} x={x} y={y} width="16" height="16" fill="#b45309" />)}
        <circle className="search" cx="28" cy="98" r="5" fill="var(--primary)" />
        <circle className="search" cx="212" cy="18" r="5" fill="var(--primary)" />
        <text x="120" y="112" textAnchor="middle" fontSize="10" fill="var(--text-dim)">cap the search at a few hundred steps</text>
      </svg>
      <p className="cap">Search from source and target with a step cap; if either reaches far enough out, the escape is possible.</p>
    </div>
  );
}
