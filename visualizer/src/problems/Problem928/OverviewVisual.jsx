export default function OverviewVisual() {
  return (
    <div className="ov-928" role="img" aria-label="A network where one infected node is cut out together with its links, and the infection reach is recomputed">
      <style>{`
        .ov-928 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-928 .cut { animation: ov928-cut 4s ease-in-out infinite; }
        .ov-928 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov928-cut { 0%, 40% { opacity: 1; } 60%, 100% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-928 .cut { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="50" y1="50" x2="110" y2="30" /><line x1="50" y1="50" x2="110" y2="80" /><line x1="110" y1="80" x2="180" y2="50" /><line x1="180" y1="50" x2="240" y2="30" /></g>
        <g className="cut"><circle cx="110" cy="30" r="12" fill="#b45309" /></g>
        <circle cx="50" cy="50" r="11" fill="var(--primary)" />
        <circle cx="110" cy="80" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="180" cy="50" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="240" cy="30" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <text x="140" y="106" textAnchor="middle" fontSize="11" fill="var(--text-dim)">removing a starter node cuts its links too</text>
      </svg>
      <p className="cap">Try removing each starter: the reachable set shrinks only if the removed node is a true bridge.</p>
    </div>
  );
}
