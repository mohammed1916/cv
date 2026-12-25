export default function OverviewVisual() {
  return (
    <div className="ov-993" role="img" aria-label="A tree with two nodes highlighted; they are cousins when they share a depth but have different parents">
      <style>{`
        .ov-993 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-993 .pair { animation: ov993-p 3.5s ease-in-out infinite; }
        .ov-993 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov993-p { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-993 .pair { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="120" y1="18" x2="70" y2="50" stroke="var(--border)" strokeWidth="2" /><line x1="120" y1="18" x2="170" y2="50" stroke="var(--border)" strokeWidth="2" />
        <line x1="70" y1="50" x2="40" y2="92" stroke="var(--border)" strokeWidth="2" /><line x1="170" y1="50" x2="200" y2="92" stroke="var(--border)" strokeWidth="2" />
        <circle cx="120" cy="18" r="10" fill="var(--surface2)" stroke="var(--border)" /><circle cx="70" cy="50" r="10" fill="var(--surface2)" stroke="var(--border)" /><circle cx="170" cy="50" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <circle className="pair" cx="40" cy="92" r="10" fill="var(--primary)" /><circle className="pair" cx="200" cy="92" r="10" fill="#b45309" />
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">same depth, different parents</text>
      </svg>
      <p className="cap">Breadth-first search records each node's depth and parent; compare the two nodes on that record.</p>
    </div>
  );
}
