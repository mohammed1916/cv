export default function OverviewVisual() {
  const nums = [1, -2, 3, 4, -1, 5]
  return (
    <figure className="ov1186" aria-label="Find the best contiguous run while allowing one value to be skipped">
      <style>{`
        .ov1186 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1186 .row { display: flex; gap: 4px; }
        .ov1186 .n { min-width: 30px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1186 .skip { text-decoration: line-through; opacity: .45; }
        .ov1186 .keep { border-color: var(--primary); color: var(--primary); animation: ov1186-run 3.6s ease-in-out infinite; }
        @keyframes ov1186-run { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1186 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1186 .keep { animation: none } }
      `}</style>
      <div className="row">{nums.map((v, i) => <span key={i} className={`n${i === 1 ? ' skip' : ''}${i !== 1 ? ' keep' : ''}`}>{v}</span>)}</div>
      <div className="note">deleting one value can join two runs; the best total is kept as a running score with a 'deleted' state</div>
    </figure>
  )
}
