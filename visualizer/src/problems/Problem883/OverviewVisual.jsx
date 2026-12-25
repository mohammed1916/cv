export default function OverviewVisual() {
  return (
    <div className="ov-883" role="img" aria-label="A stack of unit cubes casting shadows from the top, front and side, each shadow filling in turn">
      <style>{`
        .ov-883 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-883 .sh { animation: ov883-shade 6s ease-in-out infinite; }
        .ov-883 .s2 { animation-delay: 2s; } .ov-883 .s3 { animation-delay: 4s; }
        .ov-883 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov883-shade { 0%, 5% { opacity: 0.1; } 20%, 30% { opacity: 1; } 40%, 100% { opacity: 0.1; } }
        @media (prefers-reduced-motion: reduce) { .ov-883 * { animation: none !important; } .ov-883 .sh { opacity: 1; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[[0, 0], [1, 0], [0, 1]].map(([x, y], i) => (
          <rect key={i} x={30 + x * 26} y={60 - y * 26} width="24" height="24" rx="3" fill="var(--surface2)" stroke="var(--border)" />
        ))}
        <rect className="sh" x="130" y="26" width="72" height="72" rx="3" fill="var(--primary)" />
        <rect className="sh s2" x="210" y="26" width="48" height="72" rx="3" fill="#b45309" />
        <text x="166" y="112" textAnchor="middle" fontSize="10" fill="var(--text-dim)">top shadow · side shadow</text>
      </svg>
      <p className="cap">Count the footprint seen from each direction: the tallest column in each row or column sets its shadow.</p>
    </div>
  );
}
