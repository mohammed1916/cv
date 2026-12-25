const css = `
.ov1736-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1736-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1736-st { opacity: 0; animation: ov1736-fade 12s linear infinite; }
.ov1736-st1 { animation-delay: 3s; }
.ov1736-st2 { animation-delay: 6s; }
.ov1736-st3 { animation-delay: 9s; }
@keyframes ov1736-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1736-d { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1736-q { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; }
.ov1736-set { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.6; }
.ov1736-tx { fill: var(--text); font: 700 18px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1736-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1736-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1736-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1736-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1736-st { animation: none; opacity: 0; }
  .ov1736-st3 { opacity: 1; }
}
`

// time = "2?:?4". The hour must stay at most 23 and the minute at most 59.
// Hour tens digit is 2, so the ones digit can be at most 3. The minute tens digit can be at most 5.
const CHARS = ['2', '?', ':', '?', '4']
const CX = i => 40 + i * 44
const Clock = ({ fill = [], hot = [] }) => CHARS.map((c, i) => (
  <g key={i}>
    {c !== ':' && <rect className={hot.includes(i) ? 'ov1736-set' : c === '?' && !fill[i] ? 'ov1736-q' : 'ov1736-d'} x={CX(i) - 18} y={30} width={36} height={44} rx={7} />}
    <text className="ov1736-tx" x={CX(i)} y={52}>{c === '?' ? (fill[i] || '?') : c}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1736-root" role="img" aria-label="Replace each hidden digit with the largest digit that still makes a valid 24-hour clock time, working left to right.">
      <style>{css}</style>
      <svg viewBox="0 0 260 120" aria-hidden="true">
        <g className="ov1736-st ov1736-st0">
          <Clock />
          <text className="ov1736-cap" x={130} y={100}>Hidden digits are marked ?. Make the time as late as possible.</text>
        </g>
        <g className="ov1736-st ov1736-st1">
          <Clock fill={[0, '3']} hot={[1]} />
          <text className="ov1736-cap" x={130} y={100}>Hour starts with 2, so the next digit can be at most 3.</text>
        </g>
        <g className="ov1736-st ov1736-st2">
          <Clock fill={[0, '3', 0, '5']} hot={[3]} />
          <text className="ov1736-cap" x={130} y={100}>Minutes: the tens digit can be at most 5.</text>
        </g>
        <g className="ov1736-st ov1736-st3">
          <Clock fill={[0, '3', 0, '5']} hot={[1, 3]} />
          <text className="ov1736-cap" x={130} y={100}>Result 23:54. Goal: the latest valid time.</text>
        </g>
      </svg>
      <p className="ov1736-goal"><b>Goal:</b> fill the hidden digits so the 24-hour time is the latest one possible.</p>
    </div>
  )
}
