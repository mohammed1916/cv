export default function OverviewVisual() {
  return (
    <div className="ov-941" role="img" aria-label="Bars of heights: the array must rise to one peak and then fall, with each step checked for direction">
      <style>{`
        .ov-941 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-941 .bar { transform-origin: bottom; animation: ov941-bar 4s ease-in-out infinite; }
        .ov-941 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov941-bar { 0%, 100% { transform: scaleY(0.7); } 50% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) { .ov-941 .bar { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[2, 4, 6, 8, 5, 3, 1].map((h, i) => <rect key={i} className="bar" style={{ animationDelay: i * 0.15 + 's' }} x={14 + i * 36} y={100 - h * 9} width="28" height={h * 9} rx="4" fill={i === 3 ? '#b45309' : 'var(--primary)'} />)}
        <text x="140" y="16" textAnchor="middle" fontSize="11" fill="var(--text-dim)">strict rise, one peak, strict fall</text>
      </svg>
      <p className="cap">Walk up while the array strictly rises, then down while it strictly falls. Any flat step or extra turn fails.</p>
    </div>
  );
}
