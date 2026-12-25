export default function OverviewVisual() {
  const dominoes = [[1, 2], [2, 1]]
  return (
    <figure className="ov1128" aria-label="Count pairs of dominoes that match once each can be rotated">
      <style>{`
        .ov1128 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1128 .pair { display: flex; gap: 14px; }
        .ov1128 .dom { display: flex; border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
        .ov1128 .half { width: 22px; height: 30px; display: grid; place-items: center; background: var(--surface2); font-size: 13px; }
        .ov1128 .half + .half { border-left: 1px solid var(--border); }
        .ov1128 .turn { animation: ov1128-rot 4s ease-in-out infinite; }
        @keyframes ov1128-rot { 0%, 30% { transform: rotate(0deg) } 60%, 100% { transform: rotate(180deg) } }
        .ov1128 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1128 .turn { animation: none } }
      `}</style>
      <div className="pair">{dominoes.map((d, i) => (
        <div className={`dom${i === 1 ? ' turn' : ''}`} key={i}>{d.map((v, j) => <span key={j} className="half">{v}</span>)}</div>
      ))}</div>
      <div className="note">a domino can be turned around, so [1,2] and [2,1] are the same piece</div>
    </figure>
  )
}
