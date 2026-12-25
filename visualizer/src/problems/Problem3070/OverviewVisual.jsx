export default function OverviewVisual() {
  const grid = [[1, 2, 3], [4, 1, 2]]
  const k = 8
  return (
    <div className="ov3070" role="img" aria-label="Grow a rectangle from the top-left corner and count the rectangles whose sum stays under the limit">
      <style>{`
        .ov3070 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3070 .g { position: relative; display: grid; grid-template-columns: repeat(3, 30px); gap: 3px; }
        .ov3070 .c { height: 28px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3070 .box { position: absolute; top: -3px; left: -3px; border: 2px solid var(--primary); border-radius: 6px; animation: ov3070-g 4.5s ease-in-out infinite; }
        .ov3070 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3070-g { 0% { width: 36px; height: 34px } 33% { width: 104px; height: 34px } 66%, 100% { width: 104px; height: 68px } }
        @media (prefers-reduced-motion: reduce) { .ov3070 * { animation: none !important } }
      `}</style>
      <div className="g">
        <div className="box" aria-hidden="true" />
        {grid.flat().map((v, i) => <div key={i} className="c">{v}</div>)}
      </div>
      <div className="info">count rectangles from the corner with sum below {k}</div>
    </div>
  )
}
