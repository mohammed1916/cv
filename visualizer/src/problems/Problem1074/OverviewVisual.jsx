export default function OverviewVisual() {
  const cells = [[3, -1, 4], [1, 0, 2], [-2, 5, 1]]
  return (
    <figure className="ov1074" aria-label="Fix a band of rows, collapse it into column sums, count runs that hit the target">
      <style>{`
        .ov1074 { margin: 0; display: grid; gap: 10px; justify-items: center; color: var(--text); }
        .ov1074 .grid { display: grid; grid-template-columns: repeat(3, 40px); gap: 4px; }
        .ov1074 .c { height: 34px; display: grid; place-items: center; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); font-size: 13px; }
        .ov1074 .band { position: absolute; left: -4px; right: -4px; height: 42px; border: 2px solid var(--primary); border-radius: 8px; animation: ov1074-band 4.5s ease-in-out infinite; }
        .ov1074 .wrap { position: relative; }
        .ov1074 .sum { font-size: 12px; color: var(--text-dim); }
        @keyframes ov1074-band { 0%, 100% { top: -4px } 33% { top: 42px } 66% { top: 88px } }
        @media (prefers-reduced-motion: reduce) { .ov1074 .band { animation: none } }
      `}</style>
      <div className="wrap">
        <div className="grid">{cells.flat().map((v, i) => <div key={i} className="c">{v}</div>)}</div>
        <div className="band" />
      </div>
      <div className="sum">band: rows fixed, columns summed, then count runs equal to target</div>
    </figure>
  )
}
