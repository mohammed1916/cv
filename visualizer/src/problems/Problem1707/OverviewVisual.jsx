const css = `
.ov1707-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1707-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1707-st { opacity: 0; animation: ov1707-fade 12s linear infinite; }
.ov1707-st1 { animation-delay: 3s; }
.ov1707-st2 { animation-delay: 6s; }
.ov1707-st3 { animation-delay: 9s; }
@keyframes ov1707-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1707-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1707-bit { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.4; }
.ov1707-no { fill: none; stroke: var(--border); stroke-dasharray: 4 3; }
.ov1707-tx { fill: var(--text); font: 700 14px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1707-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: start; dominant-baseline: middle; }
.ov1707-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1707-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1707-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1707-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1707-st { animation: none; opacity: 0; }
  .ov1707-st3 { opacity: 1; }
}
`

// nums = [1, 2, 5] as 5-bit strings. Query (x = 3, m = 4): only values <= 4 may be used.
const nums = [[1, '00001'], [2, '00010'], [5, '00101']]
const Bits = ({ s, y, cls = () => 'ov1707-cell', x0 = 110 }) => s.split('').map((c, i) => (
  <g key={i}>
    <rect className={cls(i)} x={x0 + i * 26} y={y} width={22} height={22} rx={4} />
    <text className="ov1707-lb" x={x0 + i * 26 + 4} y={y + 11} style={{ fontSize: 12, fill: 'var(--text)' }}>{c}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1707-root" role="img" aria-label="For a query x and limit m, pick the largest XOR with x among stored values that are at most m, walking bits from the top with a trie.">
      <style>{css}</style>
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <g className="ov1707-st ov1707-st0">
          {nums.map(([v, s], k) => (
            <g key={v}>
              <text className="ov1707-lb" x={10} y={22 + k * 30}>{v}</text>
              <Bits s={s} y={10 + k * 30} />
            </g>
          ))}
          <text className="ov1707-cap" x={160} y={116}>Stored numbers, shown in 5 bits, high bit first.</text>
          <text className="ov1707-cap" x={160} y={134}>The trie keeps the smallest value under each node.</text>
        </g>
        <g className="ov1707-st ov1707-st1">
          {nums.map(([v, s], k) => (
            <g key={v}>
              <text className="ov1707-lb" x={10} y={22 + k * 30} style={v === 5 ? { opacity: 0.4 } : null}>{v}</text>
              <Bits s={s} y={10 + k * 30} cls={() => (v === 5 ? 'ov1707-no' : 'ov1707-cell')} />
            </g>
          ))}
          <text className="ov1707-cap" x={160} y={116}>Query x = 3 (00011), limit m = 4. Value 5 is too big.</text>
          <text className="ov1707-cap" x={160} y={134}>Only 1 and 2 may be chosen.</text>
        </g>
        <g className="ov1707-st ov1707-st2">
          <Bits s="00011" y={20} cls={() => 'ov1707-cell'} />
          <text className="ov1707-lb" x={10} y={60}>want (opposite of x)</text>
          <Bits s="11100" y={70} cls={i => (i === 1 ? 'ov1707-bit' : 'ov1707-cell')} />
          <text className="ov1707-cap" x={160} y={116}>Walk bits from the top, wanting the opposite of x's bit.</text>
          <text className="ov1707-cap" x={160} y={134}>Take a want only if a stored value under it is at most m.</text>
        </g>
        <g className="ov1707-st ov1707-st3">
          <text className="ov1707-big" x={160} y={70}>2</text>
          <text className="ov1707-cap" x={160} y={100}>3 XOR 1 = 2 and 3 XOR 2 = 1. Best is 2.</text>
          <text className="ov1707-cap" x={160} y={122}>Goal: the largest x XOR v with v at most m, per query.</text>
        </g>
      </svg>
      <p className="ov1707-goal"><b>Goal:</b> for each query, the largest XOR with x among stored values not exceeding the limit.</p>
    </div>
  )
}
