export default function OverviewVisual() {
  return (
    <div className="ov-885" role="img" aria-label="A path spiralling outward clockwise from the centre, leg lengths growing, drawn only on cells inside the grid">
      <style>{`
        .ov-885 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-885 .spiral { stroke-dasharray: 400; stroke-dashoffset: 400; animation: ov885-draw 6s linear infinite; }
        .ov-885 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov885-draw { 0% { stroke-dashoffset: 400; } 90%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-885 .spiral { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => (
          <rect key={r + '' + c} x={30 + c * 36} y={8 + r * 24} width="32" height="20" rx="3" fill="var(--surface2)" stroke="var(--border)" />
        )))}
        <path className="spiral" pathLength="400" d="M 102 68 L 138 68 L 138 92 L 66 92 L 66 44 L 174 44 L 174 116 L 30 116" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
      </svg>
      <p className="cap">Walk right, down, left, up with growing legs. Record only the cells that land inside the grid.</p>
    </div>
  );
}
