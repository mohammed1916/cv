export default function OverviewVisual() {
  return (
    <div className="ov-1022" role="img" aria-label="A binary tree whose root-to-leaf paths spell binary numbers that are summed">
      <style>{`
        .ov-1022 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1022 .path { stroke-dasharray: 80; animation: ov1022-p 4.5s linear infinite; }
        .ov-1022 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1022-p { 0% { stroke-dashoffset: 80; } 60%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-1022 .path { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="120" y1="20" x2="70" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="120" y1="20" x2="170" y2="60" stroke="var(--border)" strokeWidth="2" />
        <path className="path" pathLength="80" d="M 120 20 L 70 60 L 40 100" fill="none" stroke="var(--primary)" strokeWidth="3" />
        <circle cx="120" cy="20" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="70" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="170" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="40" cy="100" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <text x="170" y="104" fontSize="11" fill="var(--text-dim)">path 1 0 0 → 4</text>
      </svg>
      <p className="cap">Each path builds a binary number by shifting left and adding the node's bit. Sum the numbers at the leaves.</p>
    </div>
  );
}
