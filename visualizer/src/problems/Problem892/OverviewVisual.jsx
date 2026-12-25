export default function OverviewVisual() {
  return (
    <div className="ov-892" role="img" aria-label="Stacks of unit cubes: top and bottom faces are counted per column, and faces hidden between neighbours are removed">
      <style>{`
        .ov-892 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-892 .hide { animation: ov892-hide 4.5s ease-in-out infinite; }
        .ov-892 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov892-hide { 0%, 40% { opacity: 0; } 60%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-892 * { animation: none !important; } .ov-892 .hide { opacity: 1; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 1, 2].map((h, c) => Array.from({ length: h }).map((_, r) => (
          <rect key={c + '' + r} x={30 + c * 60} y={96 - (r + 1) * 18} width="50" height="16" rx="3" fill="var(--primary)" opacity={0.5 + r * 0.15} stroke="var(--border)" />
        )))}
        <rect className="hide" x="82" y="64" width="8" height="32" fill="#b45309" />
        <rect className="hide" x="140" y="78" width="8" height="18" fill="#b45309" />
        <text x="140" y="114" textAnchor="middle" fontSize="11" fill="var(--text-dim)">amber = faces touching a neighbour (not exposed)</text>
      </svg>
      <p className="cap">Each column adds two top and bottom faces, plus its side faces. Shared sides between neighbours cancel out.</p>
    </div>
  );
}
