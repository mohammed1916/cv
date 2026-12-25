export default function OverviewVisual() {
  const tiles = ['A', 'A', 'B']
  return (
    <figure className="ov1079" aria-label="Fill slots with unused tiles to form distinct sequences">
      <style>{`
        .ov1079 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1079 .tiles { display: flex; gap: 6px; }
        .ov1079 .t { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov1079 .slots { display: flex; gap: 6px; min-height: 34px; }
        .ov1079 .s { width: 34px; height: 34px; border: 1px dashed var(--border); border-radius: 6px; display: grid; place-items: center; font-weight: 700; color: var(--primary); animation: ov1079-fill 4.8s steps(1) infinite; }
        .ov1079 .s:nth-child(2) { animation-delay: .8s; }
        .ov1079 .s:nth-child(3) { animation-delay: 1.6s; }
        @keyframes ov1079-fill { 0% { opacity: .2 } 25% { opacity: 1 } 100% { opacity: 1 } }
        .ov1079 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1079 .s { animation: none } }
      `}</style>
      <div className="tiles">{tiles.map((t, i) => <span key={i} className="t">{t}</span>)}</div>
      <div className="slots"><span className="s">A</span><span className="s">B</span><span className="s">A</span></div>
      <div className="note">each tile is used at most once; count each distinct word once</div>
    </figure>
  )
}
