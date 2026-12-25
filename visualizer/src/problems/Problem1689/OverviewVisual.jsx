const css = `
.ov1689-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1689-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1689-st { opacity: 0; animation: ov1689-fade 12s linear infinite; }
.ov1689-st1 { animation-delay: 3s; }
.ov1689-st2 { animation-delay: 6s; }
.ov1689-st3 { animation-delay: 9s; }
@keyframes ov1689-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1689-dig { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1689-max { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.8; }
.ov1689-one { fill: var(--primary); fill-opacity: .55; }
.ov1689-zero { fill: var(--surface2); stroke: var(--border); stroke-width: .8; }
.ov1689-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1689-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1689-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1689-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1689-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1689-st { animation: none; opacity: 0; }
  .ov1689-st3 { opacity: 1; }
}
`

// n = "82734". Each deci-binary number has digits 0 or 1, so we need as many numbers as the largest digit.
const digits = [8, 2, 7, 3, 4]
const Digits = ({ cls = () => 'ov1689-dig' }) => digits.map((d, i) => (
  <g key={i}>
    <rect className={cls(i)} x={36 + i * 52} y={28} width={44} height={40} rx={7} />
    <text className="ov1689-tx" x={58 + i * 52} y={48}>{d}</text>
  </g>
))
// Layer r is the deci-binary number whose digit is 1 wherever the digit of n is at least r.
const Layers = () => Array.from({ length: 8 }, (_, r) => (
  <g key={r}>
    <text className="ov1689-lb" x={20} y={92 + r * 11}>{r + 1}</text>
    {digits.map((d, i) => (
      <rect key={i} className={d >= r + 1 ? 'ov1689-one' : 'ov1689-zero'} x={36 + i * 52} y={86 + r * 11} width={44} height={8} rx={2} />
    ))}
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1689-root" role="img" aria-label="Stack deci-binary numbers, each with only 0 and 1 digits, until they add up to n. The largest digit sets how many are needed.">
      <style>{css}</style>
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <g className="ov1689-st ov1689-st0">
          <Digits />
          <text className="ov1689-cap" x={160} y={100}>n = 82734. Each place can add at most 1 per number.</text>
          <text className="ov1689-cap" x={160} y={118}>So the answer is at least the largest digit.</text>
        </g>
        <g className="ov1689-st ov1689-st1">
          <Digits cls={i => (i === 0 ? 'ov1689-max' : 'ov1689-dig')} />
          <text className="ov1689-cap" x={160} y={100}>Scan the digits. The largest is 8.</text>
          <text className="ov1689-cap" x={160} y={118}>Best so far = 8.</text>
        </g>
        <g className="ov1689-st ov1689-st2">
          <Digits />
          <Layers />
          <text className="ov1689-cap" x={160} y={184}>8 layers of 0/1 digits, each layer a deci-binary number.</text>
        </g>
        <g className="ov1689-st ov1689-st3">
          <Digits />
          <text className="ov1689-cap" x={160} y={104}>Answer 8: the 8 layers add up column by column to 82734.</text>
          <text className="ov1689-cap" x={160} y={122}>Goal: fewest deci-binary numbers summing to n.</text>
        </g>
      </svg>
      <p className="ov1689-goal"><b>Goal:</b> the minimum count of deci-binary numbers that add up to n, which is the largest digit.</p>
    </div>
  )
}
