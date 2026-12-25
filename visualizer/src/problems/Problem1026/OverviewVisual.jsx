export default function OverviewVisual() {
  return (
    <div className="ov-1026" role="img" aria-label="A binary tree where each node is compared with the smallest and largest ancestor values, and the gap is the candidate">
      <style>{`
        .ov-1026 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1026 .gap { animation: ov1026-g 4s ease-in-out infinite; }
        .ov-1026 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1026-g { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1026 .gap { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="120" y1="20" x2="70" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="70" y1="60" x2="40" y2="100" stroke="var(--border)" strokeWidth="2" />
        <circle cx="120" cy="20" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="70" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="40" cy="100" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <line className="gap" x1="40" y1="100" x2="120" y2="20" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" />
        <text x="170" y="66" fontSize="11" fill="var(--text-dim)">max gap to any ancestor</text>
      </svg>
      <p className="cap">Pass the running min and max down the tree; at each node, the widest gap to those extremes is a candidate.</p>
    </div>
  );
}
