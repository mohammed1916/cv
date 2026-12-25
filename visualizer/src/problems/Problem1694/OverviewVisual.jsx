const css = `
.ov1694-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1694-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1694-st { opacity: 0; animation: ov1694-fade 12s linear infinite; }
.ov1694-st1 { animation-delay: 3s; }
.ov1694-st2 { animation-delay: 6s; }
.ov1694-st3 { animation-delay: 9s; }
@keyframes ov1694-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1694-d { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1694-blk { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1694-rest { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1694-tx { fill: var(--text); font: 700 14px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1694-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1694-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1694-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1694-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1694-st { animation: none; opacity: 0; }
  .ov1694-st3 { opacity: 1; }
}
`

// Phone "123 456 789" digits with separators removed: nine digits. Cut blocks of three while more than four remain.
const digits = '123456789'.split('')
const Digits = ({ cls = () => 'ov1694-d' }) => digits.map((d, i) => (
  <g key={i}>
    <rect className={cls(i)} x={12 + i * 33} y={36} width={28} height={34} rx={5} />
    <text className="ov1694-tx" x={26 + i * 33} y={53}>{d}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1694-root" role="img" aria-label="Remove separators from a number, then cut it into blocks of three while more than four digits remain, and finish with 2 or 3 digit blocks.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1694-st ov1694-st0">
          <Digits />
          <rect className="ov1694-rest" x={8} y={30} width={300} height={46} rx={8} />
          <text className="ov1694-cap" x={160} y={110}>Nine digits remain after removing the separators.</text>
          <text className="ov1694-cap" x={160} y={128}>More than four digits left, so cut a block of three.</text>
        </g>
        <g className="ov1694-st ov1694-st1">
          <Digits cls={i => (i < 3 ? 'ov1694-blk' : 'ov1694-d')} />
          <text className="ov1694-lb" x={60} y={92}>block 1 = 123</text>
          <text className="ov1694-cap" x={160} y={116}>Six digits remain (456789), still more than four.</text>
        </g>
        <g className="ov1694-st ov1694-st2">
          <Digits cls={i => (i >= 3 && i < 6 ? 'ov1694-blk' : 'ov1694-d')} />
          <text className="ov1694-lb" x={160} y={92}>block 2 = 456</text>
          <text className="ov1694-cap" x={160} y={116}>Three digits remain (789), so they form the last block.</text>
        </g>
        <g className="ov1694-st ov1694-st3">
          <Digits cls={i => (i >= 6 ? 'ov1694-blk' : 'ov1694-d')} />
          <text className="ov1694-tx" x={160} y={100}>123-456-789</text>
          <text className="ov1694-cap" x={160} y={128}>Goal: blocks of 3, except a final 2+2 when 4 digits remain.</text>
        </g>
      </svg>
      <p className="ov1694-goal"><b>Goal:</b> regroup the digits into blocks of two or three, joined by dashes.</p>
    </div>
  )
}
