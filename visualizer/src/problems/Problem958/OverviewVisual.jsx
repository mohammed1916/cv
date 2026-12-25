export default function OverviewVisual() {
  return (
    <div className="ov-958" role="img" aria-label="A binary tree read level by level; a gap of empty slots followed by a real node means the tree is not complete">
      <style>{`
        .ov-958 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-958 .bad { animation: ov958-b 3.5s ease-in-out infinite; }
        .ov-958 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov958-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-958 .bad { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 3, 4, 5, 'x', 7].map((v, i) => <g key={i}><rect className={v === 7 ? 'bad' : ''} x={14 + i * 38} y="30" width="30" height="26" rx="5" fill={v === 'x' ? 'none' : 'var(--surface2)'} stroke="var(--border)" strokeDasharray={v === 'x' ? '3 3' : ''} /><text x={29 + i * 38} y="48" textAnchor="middle" fontSize="11" fill="var(--text)">{v === 'x' ? '' : v}</text></g>)}
        <text x="140" y="84" textAnchor="middle" fontSize="11" fill="#b45309">a real node after an empty slot: not complete</text>
      </svg>
      <p className="cap">Read the tree level by level including empty slots. Real nodes must never appear after the first empty slot.</p>
    </div>
  );
}
