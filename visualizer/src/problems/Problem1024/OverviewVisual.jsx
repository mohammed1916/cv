export default function OverviewVisual() {
  return (
    <div className="ov-1024" role="img" aria-label="Video clips on a timeline; a covered prefix extends with the clip that starts inside it and reaches furthest">
      <style>{`
        .ov-1024 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1024 .reach { animation: ov1024-r 4.5s ease-in-out infinite; }
        .ov-1024 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1024-r { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1024 .reach { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="14" y1="70" x2="266" y2="70" stroke="var(--border)" strokeWidth="2" />
        <rect x="14" y="30" width="80" height="14" rx="5" fill="var(--primary)" /><rect className="reach" x="60" y="48" width="110" height="14" rx="5" fill="#b45309" /><rect x="150" y="30" width="60" height="14" rx="5" fill="var(--surface2)" stroke="var(--border)" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">cover 0 to T with the fewest clips</text>
      </svg>
      <p className="cap">Greedy: from the covered prefix, pick the clip starting inside it that reaches furthest; repeat.</p>
    </div>
  );
}
