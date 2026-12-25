export default function OverviewVisual() {
  const nums = [5, 3, 5, 9, 3, 7]
  const once = new Set(nums.filter(v => nums.indexOf(v) === nums.lastIndexOf(v)))
  return (
    <figure className="ov1133" aria-label="Find the largest value that appears exactly once">
      <style>{`
        .ov1133 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1133 .row { display: flex; gap: 6px; }
        .ov1133 .n { min-width: 30px; text-align: center; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1133 .n.solo { border-color: var(--primary); color: var(--primary); }
        .ov1133 .n.solo.top { animation: ov1133-pop 3s ease-in-out infinite; }
        @keyframes ov1133-pop { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.12) } }
        .ov1133 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1133 .n.solo.top { animation: none } }
      `}</style>
      <div className="row">{nums.map((v, i) => <span key={i} className={`n${once.has(v) ? ' solo' : ''}${v === 9 ? ' top' : ''}`}>{v}</span>)}</div>
      <div className="note">values that repeat are ignored; the largest single appearance wins, or -1 if none</div>
    </figure>
  )
}
