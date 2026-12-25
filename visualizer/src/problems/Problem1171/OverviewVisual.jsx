export default function OverviewVisual() {
  const vals = [1, 2, -3, 4]
  return (
    <figure className="ov1171" aria-label="Remove runs of consecutive nodes whose values sum to zero, repeating until none remain">
      <style>{`
        .ov1171 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1171 .list { display: flex; align-items: center; gap: 4px; }
        .ov1171 .n { min-width: 30px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1171 .zap { border-color: var(--primary); color: var(--primary); animation: ov1171-fade 3.6s ease-in-out infinite; }
        @keyframes ov1171-fade { 0%, 40% { opacity: 1 } 60%, 100% { opacity: .2 } }
        .ov1171 .arrow { color: var(--text-dim); }
        .ov1171 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1171 .zap { animation: none; opacity: .4 } }
      `}</style>
      <div className="list">{vals.map((v, i) => (
        <span key={i} style={{ display: 'contents' }}>{i > 0 && <span className="arrow">→</span>}<span className={`n${[0, 1, 2].includes(i) ? ' zap' : ''}`}>{v}</span></span>
      ))}</div>
      <div className="note">the run 1, 2, -3 sums to zero and is cut out; the remaining neighbours then join and the check repeats</div>
    </figure>
  )
}
