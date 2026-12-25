export default function OverviewVisual() {
  const items = [['A', 1], ['B', 1], ['C', 2], ['D', 2]]
  return (
    <figure className="ov1203" aria-label="Arrange items in one line so each group stays together and every before-link points forward">
      <style>{`
        .ov1203 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1203 .row { display: flex; gap: 6px; align-items: center; }
        .ov1203 .it { padding: 6px 10px; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1203 .g1 { border-color: var(--primary); }
        .ov1203 .g2 { border-style: dashed; }
        .ov1203 .arr { color: var(--text-dim); }
        .ov1203 .move { animation: ov1203-slide 4s ease-in-out infinite; }
        @keyframes ov1203-slide { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1203 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1203 .move { animation: none } }
      `}</style>
      <div className="row">{items.map(([n, g], i) => (
        <span key={n} className={`it ${g === 1 ? 'g1' : 'g2'}${i === 1 ? ' move' : ''}`}>{n}</span>
      ))}</div>
      <div className="note">solid and dashed borders mark two groups; each group stays in one run, and the links point left to right</div>
    </figure>
  )
}
