const css = `
.ov1680-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1680-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1680-st { opacity: 0; animation: ov1680-fade 12s linear infinite; }
.ov1680-st1 { animation-delay: 3s; }
.ov1680-st2 { animation-delay: 6s; }
.ov1680-st3 { animation-delay: 9s; }
@keyframes ov1680-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1680-chip { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1680-new { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1680-bit { fill: var(--text); font: 700 15px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1680-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1680-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1680-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1680-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1680-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1680-st { animation: none; opacity: 0; }
  .ov1680-st3 { opacity: 1; }
}
`

// n = 4. Binary forms: 1, 10, 11, 100. Concatenate them into one binary number.
const Chips = ({ items, cls = () => 'ov1680-chip', y = 30 }) => items.map(([s, i], k) => (
  <g key={i}>
    <rect className={cls(i)} x={14 + k * 72} y={y} width={64} height={36} rx={7} />
    <text className="ov1680-tx" x={46 + k * 72} y={y + 18}>{s}</text>
  </g>
))
const Result = ({ bits, y = 96 }) => (
  <g>
    <rect className="ov1680-chip" x={14} y={y} width={292} height={40} rx={8} />
    <text className="ov1680-bit" x={160} y={y + 20}>{bits || ' '}</text>
  </g>
)

const all = [['1', 1], ['10', 2], ['11', 3], ['100', 4]]

export default function OverviewVisual() {
  return (
    <div className="ov1680-root" role="img" aria-label="Write the binary forms of 1 to 4 one after another. Each new number shifts the running value left by its width.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1680-st ov1680-st0">
          <Chips items={all} />
          <Result bits="" />
          <text className="ov1680-cap" x={160} y={160}>Binary forms of 1 to 4, to be joined end to end.</text>
        </g>
        <g className="ov1680-st ov1680-st1">
          <Chips items={all.slice(0, 2)} cls={i => (i === 2 ? 'ov1680-new' : 'ov1680-chip')} />
          <Result bits="110" />
          <text className="ov1680-cap" x={160} y={160}>1 gives 1, then 10 is appended: 110, which is 6.</text>
        </g>
        <g className="ov1680-st ov1680-st2">
          <Chips items={all.slice(0, 3)} cls={i => (i === 3 ? 'ov1680-new' : 'ov1680-chip')} />
          <Result bits="11011" />
          <text className="ov1680-cap" x={160} y={160}>11 is two bits, so shift left by 2 and add 3: 11011.</text>
        </g>
        <g className="ov1680-st ov1680-st3">
          <Chips items={all} cls={i => (i === 4 ? 'ov1680-new' : 'ov1680-chip')} />
          <Result bits="11011100" />
          <text className="ov1680-cap" x={160} y={160}>100 is 3 bits: shift by 3 and add 4. Goal: 11011100 (220).</text>
        </g>
      </svg>
      <p className="ov1680-goal"><b>Goal:</b> the binary number formed by joining the forms of 1 to n, modulo 1000000007.</p>
    </div>
  )
}
