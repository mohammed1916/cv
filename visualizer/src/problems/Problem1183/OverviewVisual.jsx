export default function OverviewVisual() {
  const tile = [[1, 0, 1], [0, 1, 0]]
  return (
    <figure className="ov1183" aria-label="Fill a grid so that a repeating square window holds as many ones as possible">
      <style>{`
        .ov1183 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1183 .grid { display: grid; grid-template-columns: repeat(6, 22px); gap: 3px; }
        .ov1183 .c { height: 22px; border-radius: 3px; background: var(--surface2); border: 1px solid var(--border); font-size: 10px; display: grid; place-items: center; }
        .ov1183 .one { background: var(--primary); color: var(--surface2); }
        .ov1183 .win { outline: 2px dashed var(--primary); outline-offset: -2px; animation: ov1183-scan 5s steps(3) infinite; }
        @keyframes ov1183-scan { 0% { opacity: .9 } 50% { opacity: .4 } 100% { opacity: .9 } }
        .ov1183 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1183 .win { animation: none } }
      `}</style>
      <div className="grid">{Array.from({ length: 12 }, (_, i) => {
        const r = Math.floor(i / 6); const c = i % 6
        const v = tile[r % 2][c % 3]
        return <span key={i} className={`c${v ? ' one' : ''}${r < 2 && c < 3 ? ' win' : ''}`}>{v}</span>
      })}</div>
      <div className="note">the pattern repeats across the grid; the best window shows the most ones, and the ones are placed as a budget</div>
    </figure>
  )
}
