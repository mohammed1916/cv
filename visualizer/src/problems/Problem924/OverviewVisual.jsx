export default function OverviewVisual() {
  return (
    <div className="ov-924" role="img" aria-label="A network of connected groups; removing each initially infected node shows how far the infection spreads, and the best removal is highlighted">
      <style>{`
        .ov-924 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-924 .pick { animation: ov924-pick 4s ease-in-out infinite; }
        .ov-924 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov924-pick { 0%, 100% { stroke-opacity: 0.2; } 50% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-924 .pick { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="40" y1="30" x2="90" y2="60" /><line x1="90" y1="60" x2="60" y2="90" /><line x1="200" y1="30" x2="240" y2="70" /></g>
        <line className="pick" x1="90" y1="60" x2="200" y2="30" stroke="#b45309" strokeWidth="3" />
        <circle cx="40" cy="30" r="10" fill="#b45309" /><circle cx="90" cy="60" r="10" fill="var(--primary)" /><circle cx="60" cy="90" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="200" cy="30" r="10" fill="#b45309" /><circle cx="240" cy="70" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <text x="140" y="106" textAnchor="middle" fontSize="11" fill="var(--text-dim)">amber = initially infected</text>
      </svg>
      <p className="cap">Compare the infection size after removing each starting node. Keep the removal that saves the most nodes.</p>
    </div>
  );
}
