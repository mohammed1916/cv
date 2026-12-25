export default function OverviewVisual() {
  return (
    <div className="ov-983" role="img" aria-label="A day timeline with travel days marked; the cheapest set of one-day, seven-day and thirty-day passes covers each travel day">
      <style>{`
        .ov-983 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-983 .pass { animation: ov983-p 4.5s ease-in-out infinite; }
        .ov-983 .p2 { animation-delay: 1.5s; }
        .ov-983 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov983-p { 0%, 100% { opacity: 0.3; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-983 .pass { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={14 + i * 26} y="40" width="22" height="20" rx="4" fill={[0, 1, 4, 5, 8].includes(i) ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />)}
        <rect className="pass" x="14" y="22" width="26" height="14" rx="4" fill="#b45309" />
        <rect className="pass p2" x="116" y="22" width="78" height="14" rx="4" fill="#0f766e" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">day passes: 1-day, 7-day block, 30-day block</text>
      </svg>
      <p className="cap">Cover each travel day with the cheapest pass, looking back from the day's cost table.</p>
    </div>
  );
}
