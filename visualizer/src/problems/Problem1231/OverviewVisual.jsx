export default function OverviewVisual() {
  const bar = [2, 5, 1, 6, 3]
  const pieces = 3
  return (
    <figure className="ov1231" aria-label="Split a chocolate bar into pieces so that the least sweet piece is as sweet as possible">
      <style>{`
        .ov1231 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1231 .bar { display: flex; gap: 3px; }
        .ov1231 .blk { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1231 .cut { position: relative; }
        .ov1231 .cut::after { content: ''; position: absolute; right: -3px; top: -4px; bottom: -4px; width: 2px; background: var(--primary); animation: ov1231-cut 3.6s ease-in-out infinite; }
        @keyframes ov1231-cut { 0%, 100% { opacity: .3 } 50% { opacity: 1 } }
        .ov1231 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1231 .cut::after { animation: none } }
      `}</style>
      <div className="bar">{bar.map((v, i) => <span key={i} className={`blk${i === 1 || i === 3 ? ' cut' : ''}`}>{v}</span>)}</div>
      <div className="note">cut into {pieces} pieces; the goal is to maximise the sweetness of the weakest piece</div>
    </figure>
  )
}
