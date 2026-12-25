const css = `
.ov1717-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1717-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1717-st { opacity: 0; animation: ov1717-fade 12s linear infinite; }
.ov1717-st1 { animation-delay: 3s; }
.ov1717-st2 { animation-delay: 6s; }
.ov1717-st3 { animation-delay: 9s; }
@keyframes ov1717-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1717-ch { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1717-pair { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1717-gone { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1717-tx { fill: var(--text); font: 700 15px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1717-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1717-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1717-big { fill: var(--text); font: 700 22px system-ui, sans-serif; text-anchor: middle; }
.ov1717-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1717-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1717-st { animation: none; opacity: 0; }
  .ov1717-st3 { opacity: 1; }
}
`

// s = "abba", x = 4 (ab is worth 4), y = 3 (ba is worth 3). Remove the worth-more pair first, then the other.
const s = ['a', 'b', 'b', 'a']
const Str = ({ cls = () => 'ov1717-ch', skip = [] }) => s.map((c, i) => (
  !skip.includes(i) && (
    <g key={i}>
      <rect className={cls(i)} x={40 + i * 56} y={30} width={44} height={40} rx={7} />
      <text className="ov1717-tx" x={62 + i * 56} y={50}>{c}</text>
    </g>
  )
))

export default function OverviewVisual() {
  return (
    <div className="ov1717-root" role="img" aria-label="Scan the string with a stack, removing the more valuable pair first, then the other pair from what remains.">
      <style>{css}</style>
      <svg viewBox="0 0 320 160" aria-hidden="true">
        <g className="ov1717-st ov1717-st0">
          <Str />
          <text className="ov1717-cap" x={160} y={100}>"abba": "ab" is worth 4, "ba" is worth 3.</text>
          <text className="ov1717-cap" x={160} y={118}>Remove "ab" first, since it is worth more.</text>
        </g>
        <g className="ov1717-st ov1717-st1">
          <Str cls={i => (i < 2 ? 'ov1717-pair' : 'ov1717-ch')} />
          <text className="ov1717-cap" x={160} y={100}>Stack sees a, b: "ab" removed. Score +4.</text>
          <text className="ov1717-cap" x={160} y={118}>Remaining letters: "ba".</text>
        </g>
        <g className="ov1717-st ov1717-st2">
          <Str skip={[0, 1]} cls={i => (i >= 2 ? 'ov1717-pair' : 'ov1717-gone')} />
          <text className="ov1717-cap" x={160} y={100}>Now remove "ba" from what is left. Score +3.</text>
          <text className="ov1717-cap" x={160} y={118}>Nothing remains.</text>
        </g>
        <g className="ov1717-st ov1717-st3">
          <text className="ov1717-big" x={160} y={72}>4 + 3 = 7</text>
          <text className="ov1717-cap" x={160} y={100}>Goal: the largest score from removing both pair types.</text>
        </g>
      </svg>
      <p className="ov1717-goal"><b>Goal:</b> maximise points by removing "ab" and "ba" substrings, taking the worth-more pair first.</p>
    </div>
  )
}
