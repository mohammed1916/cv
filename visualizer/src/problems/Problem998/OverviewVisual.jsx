export default function OverviewVisual() {
  return (
    <div className="ov-998" role="img" aria-label="A tree is grown by appending a value: the new value becomes the root or joins the right spine of the existing tree">
      <style>{`
        .ov-998 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-998 .add { animation: ov998-a 4s ease-in-out infinite; }
        .ov-998 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov998-a { 0%, 30% { opacity: 0.2; } 60%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-998 .add { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="100" y1="20" x2="60" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="100" y1="20" x2="140" y2="60" stroke="var(--border)" strokeWidth="2" />
        <circle cx="100" cy="20" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="60" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="140" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <g className="add"><line x1="140" y1="60" x2="180" y2="96" stroke="var(--primary)" strokeWidth="2" /><circle cx="180" cy="96" r="11" fill="var(--primary)" /></g>
        <text x="20" y="104" fontSize="11" fill="var(--text-dim)">new value sits on the right spine</text>
      </svg>
      <p className="cap">Compare the new value with the root: if larger it becomes the new root; otherwise walk right and attach there.</p>
    </div>
  );
}
