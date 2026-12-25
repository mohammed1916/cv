export default function OverviewVisual() {
  return (
    <div className="ov-1020" role="img" aria-label="A land and sea grid; land cells connected to the border are removed, leaving only enclosed land counted">
      <style>{`
        .ov-1020 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1020 .inner { animation: ov1020-i 4s ease-in-out infinite; }
        .ov-1020 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1020-i { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1020 .inner { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => {
          const edge = r === 0 || c === 0 || r === 3 || c === 3;
          const land = !(r === 0 && c === 2);
          const inner = !edge && land;
          return <rect key={r + '' + c} className={inner ? 'inner' : ''} x={20 + c * 48} y={8 + r * 26} width="42" height="22" rx="3" fill={!land ? 'var(--bg, #f3f4f6)' : inner ? 'var(--primary)' : '#0f766e'} stroke="var(--border)" />;
        }))}
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">teal = edge-connected land; blue = enclosed</text>
      </svg>
      <p className="cap">Flood from every border land cell; whatever land remains unvisited is enclosed and counts.</p>
    </div>
  );
}
