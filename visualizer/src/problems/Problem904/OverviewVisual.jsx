export default function OverviewVisual() {
  return (
    <div className="ov-904" role="img" aria-label="A row of fruit tiles with a window that expands and shrinks while keeping at most two fruit types">
      <style>{`
        .ov-904 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-904 .win { animation: ov904-win 5s ease-in-out infinite; }
        .ov-904 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov904-win { 0% { transform: translateX(0); width: 100px; } 50% { transform: translateX(72px); width: 100px; } 100% { transform: translateX(72px); width: 100px; } }
        @media (prefers-reduced-motion: reduce) { .ov-904 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', 'b', 'a', 'a', 'c', 'b', 'a'].map((f, i) => (
          <g key={i}>
            <rect x={12 + i * 36} y="30" width="30" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" />
            <text x={27 + i * 36} y="51" textAnchor="middle" fontSize="13" fill="var(--text)">{f}</text>
          </g>
        ))}
        <rect className="win" x="8" y="24" width="100" height="42" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the window holds at most two fruit kinds</text>
      </svg>
      <p className="cap">Grow the window rightward; when a third kind enters, shrink from the left until only two remain.</p>
    </div>
  );
}
