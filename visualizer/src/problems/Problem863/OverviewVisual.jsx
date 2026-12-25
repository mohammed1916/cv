export default function OverviewVisual() {
  return (
    <div className="ov-863" role="img" aria-label="A small tree with the target node pulsing outward in rings to nodes at distance k">
      <style>{`
        .ov-863 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-863 .ring { fill: none; stroke: var(--primary); stroke-width: 2; opacity: 0; transform-origin: 120px 30px; animation: ov863-ring 3s ease-out infinite; }
        .ov-863 .r2 { animation-delay: 1s; }
        .ov-863 .r3 { animation-delay: 2s; }
        .ov-863 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov863-ring { 0% { transform: scale(0.2); opacity: 0.9; } 100% { transform: scale(2.6); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-863 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <line x1="120" y1="30" x2="60" y2="70" stroke="var(--border)" strokeWidth="2" />
        <line x1="120" y1="30" x2="180" y2="70" stroke="var(--border)" strokeWidth="2" />
        <line x1="60" y1="70" x2="30" y2="112" stroke="var(--border)" strokeWidth="2" />
        <line x1="180" y1="70" x2="210" y2="112" stroke="var(--border)" strokeWidth="2" />
        <circle className="ring" cx="120" cy="30" r="10" />
        <circle className="ring r2" cx="120" cy="30" r="10" />
        <circle className="ring r3" cx="120" cy="30" r="10" />
        <circle cx="120" cy="30" r="12" fill="var(--primary)" />
        <circle cx="60" cy="70" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="180" cy="70" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="30" cy="112" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="210" cy="112" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <text x="120" y="34" textAnchor="middle" fontSize="10" fill="#fff">T</text>
      </svg>
      <p className="cap">Remember each node's parent, then spread a search out from the target for k levels.</p>
    </div>
  );
}
