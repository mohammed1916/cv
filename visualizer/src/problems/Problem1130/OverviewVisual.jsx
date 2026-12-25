export default function OverviewVisual() {
  const leaves = [6, 2, 4]
  return (
    <figure className="ov1130" aria-label="Combine the two smallest values into a parent whose value is their product, repeatedly">
      <style>{`
        .ov1130 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1130 .lv { display: flex; gap: 10px; }
        .ov1130 .leaf { min-width: 34px; padding: 4px 6px; text-align: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1130 .pair { border-color: var(--primary); color: var(--primary); animation: ov1130-join 3.6s ease-in-out infinite; }
        .ov1130 .parent { padding: 4px 10px; border-radius: 6px; background: var(--primary); color: var(--surface2); font-weight: 700; animation: ov1130-show 3.6s ease-in-out infinite; }
        @keyframes ov1130-join { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(4px) } }
        @keyframes ov1130-show { 0%, 40% { opacity: .2 } 70%, 100% { opacity: 1 } }
        .ov1130 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1130 .pair, .ov1130 .parent { animation: none } }
      `}</style>
      <div className="lv">{leaves.map((v, i) => <span key={i} className={`leaf${i > 0 ? ' pair' : ''}`}>{v}</span>)}</div>
      <div className="parent">{leaves[1] * leaves[2]}</div>
      <div className="note">join the two smallest leaves under a parent worth their product; the total of these products is the cost</div>
    </figure>
  )
}
