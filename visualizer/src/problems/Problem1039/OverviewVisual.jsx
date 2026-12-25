export default function OverviewVisual() {
  return (
    <div className="ov-1039" role="img" aria-label="A convex polygon is triangulated; each triangle costs the product of its corner values, and the cheapest total is chosen">
      <style>{`
        .ov-1039 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1039 .tri { animation: ov1039-t 4s ease-in-out infinite; }
        .ov-1039 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1039-t { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1039 .tri { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <polygon points="120,10 210,50 180,110 60,110 30,50" fill="none" stroke="var(--border)" strokeWidth="2" />
        <polygon className="tri" points="120,10 60,110 180,110" fill="var(--primary)" opacity="0.3" />
        <line x1="120" y1="10" x2="60" y2="110" stroke="var(--primary)" /><line x1="120" y1="10" x2="180" y2="110" stroke="var(--primary)" />
        <text x="120" y="118" textAnchor="middle" fontSize="11" fill="var(--text-dim)">sum of corner products per triangle</text>
      </svg>
      <p className="cap">For each base edge, choose the apex that gives the cheapest triangle, and combine the sub-polygons.</p>
    </div>
  );
}
