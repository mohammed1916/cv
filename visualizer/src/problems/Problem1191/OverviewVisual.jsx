export default function OverviewVisual() {
  const block = [2, -4, 3]
  return (
    <figure className="ov1191" aria-label="Find the best subarray sum of an array repeated several times">
      <style>{`
        .ov1191 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1191 .rep { display: flex; gap: 8px; }
        .ov1191 .blk { display: flex; gap: 3px; padding: 4px; border-radius: 8px; border: 1px dashed var(--border); }
        .ov1191 .n { min-width: 26px; text-align: center; padding: 3px 4px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1191 .blk.on { border-color: var(--primary); animation: ov1191-run 4s ease-in-out infinite; }
        .ov1191 .blk.on:nth-child(2) { animation-delay: 1.3s; }
        @keyframes ov1191-run { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1191 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1191 .blk.on { animation: none } }
      `}</style>
      <div className="rep">{[0, 1, 2].map(k => (
        <div className={`blk${k === 1 ? ' on' : ''}`} key={k}>{block.map((v, i) => <span key={i} className="n">{v}</span>)}</div>
      ))}</div>
      <div className="note">a best run can span two copies of the block; if the block's total is positive, repeating it helps</div>
    </figure>
  )
}
