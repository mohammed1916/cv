export default function OverviewVisual() {
  return (
    <div className="ov-994" role="img" aria-label="A grid of fresh and rotten cells; rot spreads to neighbouring fresh cells one minute at a time in waves">
      <style>{`
        .ov-994 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-994 .wave { animation: ov994-w 4s ease-in-out infinite; }
        .ov-994 .w2 { animation-delay: 1s; } .ov-994 .w3 { animation-delay: 2s; }
        .ov-994 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov994-w { 0%, 100% { fill: var(--surface2); } 40%, 90% { fill: #b45309; } }
        @media (prefers-reduced-motion: reduce) { .ov-994 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => {
          const d = Math.abs(r - 1) + Math.abs(c - 0);
          return <rect key={r + '' + c} className={'wave' + (d === 0 ? '' : ' w' + Math.min(d + 1, 3))} x={20 + c * 50} y={12 + r * 36} width="40" height="30" rx="5" stroke="var(--border)" fill="var(--surface2)" />;
        }))}
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">rot spreads one cell per minute</text>
      </svg>
      <p className="cap">Start the search from every rotten cell at once and advance level by level; the last level reached is the answer.</p>
    </div>
  );
}
