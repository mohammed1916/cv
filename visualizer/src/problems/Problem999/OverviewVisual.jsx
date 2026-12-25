export default function OverviewVisual() {
  return (
    <div className="ov-999" role="img" aria-label="A rook on a board sends rays in four directions; the first piece on each ray is counted if it is an enemy pawn">
      <style>{`
        .ov-999 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-999 .ray { stroke-dasharray: 60; stroke-dashoffset: 60; animation: ov999-r 4s ease-in-out infinite; }
        .ov-999 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov999-r { 0%, 10% { stroke-dashoffset: 60; } 50%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-999 .ray { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(c => <rect key={r + '' + c} x={10 + c * 13} y={6 + r * 13} width="11" height="11" fill={(r + c) % 2 ? 'var(--surface2)' : 'var(--bg, #f3f4f6)'} />))}
        <line className="ray" pathLength="60" x1="62" y1="54" x2="62" y2="6" stroke="var(--primary)" strokeWidth="2" />
        <line className="ray" pathLength="60" x1="62" y1="54" x2="62" y2="110" stroke="var(--primary)" strokeWidth="2" />
        <line className="ray" pathLength="60" x1="62" y1="54" x2="14" y2="54" stroke="var(--primary)" strokeWidth="2" />
        <line className="ray" pathLength="60" x1="62" y1="54" x2="114" y2="54" stroke="var(--primary)" strokeWidth="2" />
        <circle cx="62" cy="54" r="5" fill="#b45309" />
      </svg>
      <p className="cap">Send a ray in each direction; stop at the first piece and count it only if it is an enemy pawn.</p>
    </div>
  );
}
