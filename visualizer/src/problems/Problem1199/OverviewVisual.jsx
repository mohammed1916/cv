export default function OverviewVisual() {
  const blocks = [1, 2, 3]
  return (
    <figure className="ov1199" aria-label="Build blocks with workers who can split to double their team at a cost">
      <style>{`
        .ov1199 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1199 .tree { display: flex; gap: 14px; align-items: flex-start; }
        .ov1199 .blk { display: grid; justify-items: center; gap: 4px; font-size: 12px; }
        .ov1199 .w { width: 26px; height: 26px; border-radius: 50%; background: var(--primary); animation: ov1199-split 4s ease-in-out infinite; }
        .ov1199 .blk:nth-child(2) .w { animation-delay: .5s; }
        .ov1199 .blk:nth-child(3) .w { animation-delay: 1s; }
        @keyframes ov1199-split { 0%, 100% { transform: scale(1) } 50% { transform: scale(.7) } }
        .ov1199 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1199 .w { animation: none } }
      `}</style>
      <div className="tree">{blocks.map(t => (
        <div className="blk" key={t}><span className="w" /><span>block {t}, time {t}</span></div>
      ))}</div>
      <div className="note">a worker can build one block or split into two; the split costs time, so the choice matters</div>
    </figure>
  )
}
