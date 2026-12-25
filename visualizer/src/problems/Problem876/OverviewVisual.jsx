export default function OverviewVisual() {
  return (
    <div className="ov-876" role="img" aria-label="A slow pointer moves one node per step and a fast pointer moves two, so the slow one stops at the middle">
      <style>{`
        .ov-876 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-876 .slow { animation: ov876-slow 4s steps(3, end) infinite; }
        .ov-876 .fast { animation: ov876-fast 4s steps(3, end) infinite; }
        .ov-876 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov876-slow { 0% { transform: translateX(0); } 100% { transform: translateX(96px); } }
        @keyframes ov876-fast { 0% { transform: translateX(0); } 100% { transform: translateX(192px); } }
        @media (prefers-reduced-motion: reduce) { .ov-876 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <g key={i}>
            <rect x={12 + i * 36} y="40" width="28" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" />
            <line x1={40 + i * 36} y1="51" x2={48 + i * 36} y2="51" stroke="var(--border)" />
          </g>
        ))}
        <g className="fast"><polygon points="20,30 28,20 36,30" fill="#b45309" /></g>
        <g className="slow"><polygon points="20,78 28,68 36,78" fill="var(--primary)" /></g>
      </svg>
      <p className="cap">Slow pointer moves one step, fast pointer two. When fast reaches the end, slow is at the middle.</p>
    </div>
  );
}
