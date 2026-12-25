const css = `
.ov1735-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1735-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1735-st { opacity: 0; animation: ov1735-fade 12s linear infinite; }
.ov1735-st1 { animation-delay: 3s; }
.ov1735-st2 { animation-delay: 6s; }
.ov1735-st3 { animation-delay: 9s; }
@keyframes ov1735-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1735-slot { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1735-two { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.4; }
.ov1735-three { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 1.6; }
.ov1735-tx { fill: var(--text); font: 700 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1735-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1735-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1735-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1735-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1735-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1735-st { animation: none; opacity: 0; }
  .ov1735-st3 { opacity: 1; }
}
`

// Query n = 3 slots, k = 12 = 2^2 x 3. Each prime's exponent is spread over the 3 slots.
// Ways for 2^2: C(2 + 2, 2) = 6. Ways for 3^1: C(1 + 2, 2) = 3. Total 6 x 3 = 18.
const Slots = ({ cls = () => 'ov1735-slot' }) => [0, 1, 2].map(i => (
  <g key={i}>
    <rect className={cls(i)} x={60 + i * 70} y={30} width={56} height={40} rx={7} />
    <text className="ov1735-lb" x={88 + i * 70} y={86}>{`slot ${i + 1}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1735-root" role="img" aria-label="Factor k into prime powers; each prime's exponent can be split over n slots in C(e + n - 1, n - 1) ways, and the answer multiplies these counts.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1735-st ov1735-st0">
          <Slots />
          <text className="ov1735-cap" x={160} y={112}>n = 3 slots. k = 12 = 2^2 x 3^1.</text>
        </g>
        <g className="ov1735-st ov1735-st1">
          <Slots cls={() => 'ov1735-two'} />
          <text className="ov1735-cap" x={160} y={112}>Spread the two 2s over 3 slots: C(4, 2) = 6 ways.</text>
        </g>
        <g className="ov1735-st ov1735-st2">
          <Slots cls={() => 'ov1735-three'} />
          <text className="ov1735-cap" x={160} y={112}>Spread the single 3 over 3 slots: C(3, 2) = 3 ways.</text>
        </g>
        <g className="ov1735-st ov1735-st3">
          <text className="ov1735-big" x={160} y={62}>6 x 3 = 18</text>
          <text className="ov1735-cap" x={160} y={112}>Goal: count arrays of n factors whose product is k.</text>
        </g>
      </svg>
      <p className="ov1735-goal"><b>Goal:</b> for each query, count arrays of n positive integers whose product is k, modulo 1000000007.</p>
    </div>
  )
}
