export default function OverviewVisual() {
  const nums = [34, 23, 1, 24, 75, 33, 54, 8]
  return (
    <figure className="ov1099" aria-label="Find the largest pair sum that stays below a limit K">
      <style>{`
        .ov1099 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1099 .row { display: flex; gap: 6px; flex-wrap: wrap; }
        .ov1099 .n { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1099 .pair { border-color: var(--primary); color: var(--primary); animation: ov1099-pulse 3.2s ease-in-out infinite; }
        .ov1099 .lim { font-size: 12px; color: var(--text-dim); }
        @keyframes ov1099-pulse { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1099 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1099 .pair { animation: none } }
      `}</style>
      <div className="row">{nums.map((n, i) => <span key={i} className={`n${i === 1 || i === 2 ? ' pair' : ''}`}>{n}</span>)}</div>
      <div className="lim">limit K: a pair counts only when its sum is strictly below K</div>
      <div className="note">sort, then move two pointers inward and keep the best sum under the limit</div>
    </figure>
  )
}
