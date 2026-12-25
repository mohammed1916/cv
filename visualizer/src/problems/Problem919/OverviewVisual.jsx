export default function OverviewVisual() {
  return (
    <div className="ov-919" role="img" aria-label="A complete tree filled level by level; each insertion attaches a new node to the next free slot in that order">
      <style>{`
        .ov-919 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-919 .new { opacity: 0; animation: ov919-new 4.5s ease-in-out infinite; }
        .ov-919 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov919-new { 0%, 30% { opacity: 0; } 50%, 90% { opacity: 1; } 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-919 .new { opacity: 1; animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <line x1="120" y1="20" x2="70" y2="58" stroke="var(--border)" /><line x1="120" y1="20" x2="170" y2="58" stroke="var(--border)" />
        <line x1="70" y1="58" x2="50" y2="98" stroke="var(--border)" /><line x1="70" y1="58" x2="90" y2="98" stroke="var(--border)" />
        <line x1="170" y1="58" x2="150" y2="98" stroke="var(--border)" />
        <circle cx="120" cy="20" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="70" cy="58" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="170" cy="58" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="50" cy="98" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="90" cy="98" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="150" cy="98" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <g className="new"><line x1="170" y1="58" x2="210" y2="98" stroke="var(--primary)" strokeWidth="2" /><circle cx="210" cy="98" r="11" fill="var(--primary)" /></g>
        <text x="200" y="20" fontSize="11" fill="var(--text-dim)">new node → next free slot</text>
      </svg>
      <p className="cap">Keep a queue of nodes that still have a free child slot. New values attach to the front of that queue.</p>
    </div>
  );
}
