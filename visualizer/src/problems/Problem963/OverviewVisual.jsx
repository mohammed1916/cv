export default function OverviewVisual() {
  return (
    <div className="ov-963" role="img" aria-label="Four points form a rectangle at any tilt; two perpendicular edges from one corner must close with a fourth point">
      <style>{`
        .ov-963 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-963 .tilt { transform-origin: 120px 60px; animation: ov963-t 6s ease-in-out infinite; }
        .ov-963 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov963-t { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(18deg); } }
        @media (prefers-reduced-motion: reduce) { .ov-963 .tilt { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <g className="tilt"><polygon points="120,30 170,30 170,80 120,80" fill="none" stroke="var(--primary)" strokeWidth="2.5" /></g>
        {[[120, 30], [170, 30], [170, 80], [120, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="var(--primary)" />)}
        <text x="120" y="112" textAnchor="middle" fontSize="11" fill="var(--text-dim)">rectangles can be tilted</text>
      </svg>
      <p className="cap">Pick a corner and two arms; if the fourth corner exists, the area is the arms' length product.</p>
    </div>
  );
}
