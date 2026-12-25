export default function OverviewVisual() {
  return (
    <div className="ov-965" role="img" aria-label="A binary tree where each node is coloured by whether it matches the root value; any different colour flags the tree">
      <style>{`
        .ov-965 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-965 .diff { animation: ov965-d 3.5s ease-in-out infinite; }
        .ov-965 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov965-d { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-965 .diff { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="120" y1="20" x2="70" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="120" y1="20" x2="170" y2="60" stroke="var(--border)" strokeWidth="2" />
        <circle cx="120" cy="20" r="12" fill="var(--primary)" /><circle cx="70" cy="60" r="12" fill="var(--primary)" />
        <circle className="diff" cx="170" cy="60" r="12" fill="#b45309" />
        <text x="120" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">amber node differs from the root: false</text>
      </svg>
      <p className="cap">Compare every node with the root value. One mismatch anywhere makes the tree fail.</p>
    </div>
  );
}
