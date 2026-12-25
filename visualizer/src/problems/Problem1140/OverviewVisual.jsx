export default function OverviewVisual() {
  const piles = [4, 7, 2, 9, 1]
  return (
    <figure className="ov1140" aria-label="Two players take piles from the front, with a growing allowed count; the first player maximises the total">
      <style>{`
        .ov1140 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1140 .piles { display: flex; gap: 6px; align-items: flex-end; }
        .ov1140 .p { width: 26px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; display: grid; place-items: end center; font-size: 11px; }
        .ov1140 .p.taken { opacity: .2; }
        .ov1140 .p.front { border-color: var(--primary); animation: ov1140-take 3.6s ease-in-out infinite; }
        @keyframes ov1140-take { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        .ov1140 .lim { font-size: 12px; color: var(--primary); }
        .ov1140 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1140 .p.front { animation: none } }
      `}</style>
      <div className="piles">{piles.map((v, i) => (
        <div key={i} className={`p${i < 2 ? ' taken' : ''}${i === 2 ? ' front' : ''}`} style={{ height: `${v * 8}px` }}>{v}</div>
      ))}</div>
      <div className="lim">the allowed count grows after each turn</div>
      <div className="note">each player may take from the front; the limit depends on how many were already taken</div>
    </figure>
  )
}
