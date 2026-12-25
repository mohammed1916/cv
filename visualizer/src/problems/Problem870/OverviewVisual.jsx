export default function OverviewVisual() {
  return (
    <div className="ov-870" role="img" aria-label="Two sorted rows: each of your values is matched to a rival value that it beats, or sacrifices against the strongest">
      <style>{`
        .ov-870 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-870 .win { animation: ov870-win 4s ease-in-out infinite; }
        .ov-870 .w2 { animation-delay: 1.3s; }
        .ov-870 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov870-win { 0%, 100% { stroke-opacity: 0.2; } 30%, 80% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-870 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 120" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[2, 5, 8].map((v, i) => <rect key={'a' + i} x={20 + i * 50} y="16" width="40" height="28" rx="5" fill="var(--primary)" />)}
        {[3, 6, 9].map((v, i) => <rect key={'b' + i} x={20 + i * 50} y="76" width="40" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" />)}
        <line className="win" x1="40" y1="44" x2="40" y2="76" stroke="#0f766e" strokeWidth="3" />
        <line className="win w2" x1="140" y1="44" x2="190" y2="76" stroke="#b45309" strokeWidth="3" />
        <text x="130" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">your sorted values (top) vs rivals (bottom)</text>
      </svg>
      <p className="cap">Beat the weakest rival you can; spend a weak value where you cannot win.</p>
    </div>
  );
}
