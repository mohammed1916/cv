export default function OverviewVisual() {
  const N = 5
  const isY = (r, c) => c === r || c === N - 1 - r && r < 3 || (c === Math.floor(N / 2) && r >= 3)
  const grid = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => (isY(r, c) ? 1 : 0)))
  return (
    <div className="ov3071" role="img" aria-label="Make the grid show a letter Y: the Y cells need one value and the rest another, and count the changes">
      <style>{`
        .ov3071 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3071 .g { display: grid; grid-template-columns: repeat(5, 26px); gap: 3px; }
        .ov3071 .c { height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov3071 .y { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); animation: ov3071-y 4s ease-in-out infinite; }
        .ov3071 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3071-y { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3071 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flat().map((v, i) => <div key={i} className={`c ${v ? 'y' : ''}`}>{v ? 'Y' : ''}</div>)}
      </div>
      <div className="info">highlighted cells form the Y; the rest of the grid is the other value</div>
    </div>
  )
}
