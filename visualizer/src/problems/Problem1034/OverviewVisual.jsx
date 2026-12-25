export default function OverviewVisual() {
  return (
    <div className="ov-1034" role="img" aria-label="A grid of coloured cells; the connected block of the start colour is found, and only the cells on its edge are recoloured">
      <style>{`
        .ov-1034 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1034 .edge { animation: ov1034-e 4s ease-in-out infinite; }
        .ov-1034 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1034-e { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1034 .edge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => {
          const inBlock = r >= 1 && r <= 2 && c >= 1 && c <= 2;
          const edge = inBlock && (r === 1 || r === 2 || c === 1 || c === 2) && (r === 1 || c === 1);
          return <rect key={r + '' + c} className={edge ? 'edge' : ''} x={20 + c * 50} y={8 + r * 24} width="44" height="20" rx="3" fill={inBlock ? '#b45309' : 'var(--surface2)'} stroke="var(--border)" />;
        }))}
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">only border cells of the block change colour</text>
      </svg>
      <p className="cap">Flood-fill the component; recolour only the cells that touch the grid edge or a different colour.</p>
    </div>
  );
}
