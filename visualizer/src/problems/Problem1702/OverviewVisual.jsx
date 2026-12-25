const css = `
.ov1702-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1702-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1702-st { opacity: 0; animation: ov1702-fade 12s linear infinite; }
.ov1702-st1 { animation-delay: 3s; }
.ov1702-st2 { animation-delay: 6s; }
.ov1702-st3 { animation-delay: 9s; }
@keyframes ov1702-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1702-one { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1702-zero { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.6; }
.ov1702-keep { fill: none; stroke: var(--text-dim); stroke-dasharray: 4 3; stroke-width: 1.2; }
.ov1702-tx { fill: var(--text); font: 700 16px ui-monospace, monospace; text-anchor: middle; dominant-baseline: middle; }
.ov1702-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1702-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1702-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1702-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1702-st { animation: none; opacity: 0; }
  .ov1702-st3 { opacity: 1; }
}
`

// binary = "00110". A swap turns "00" into "10" or "10" into "01": zeros move right, ones move left.
// The first zero is at index 0 and there are 3 zeros, so the one leftover zero ends at index 0 + 3 - 1 = 2.
const start = '00110'.split('')
const Bits = ({ cls = () => 'ov1702-one', chars = start }) => chars.map((c, i) => (
  <g key={i}>
    <rect className={cls(i)} x={22 + i * 56} y={30} width={44} height={44} rx={8} />
    <text className="ov1702-tx" x={44 + i * 56} y={52}>{c}</text>
    <text className="ov1702-lb" x={44 + i * 56} y={90}>{i}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1702-root" role="img" aria-label="Push every zero to the right using swaps, leaving exactly one zero just after the ones; the largest string is ones, then that zero, then ones.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1702-st ov1702-st0">
          <Bits cls={i => (i < 2 ? 'ov1702-zero' : 'ov1702-one')} />
          <text className="ov1702-cap" x={160} y={122}>Zeros at 0, 1, and 4. The first zero is at index 0.</text>
          <text className="ov1702-cap" x={160} y={140}>Swaps push zeros right, so ones move left.</text>
        </g>
        <g className="ov1702-st ov1702-st1">
          <Bits cls={i => (i === 0 ? 'ov1702-zero' : 'ov1702-one')} chars={['0', '0', '1', '1', '0']} />
          <text className="ov1702-cap" x={160} y={122}>3 zeros in total. Each pair "00" can turn into "10".</text>
          <text className="ov1702-cap" x={160} y={140}>Pushing zeros right leaves one zero at index 0 + 3 - 1 = 2.</text>
        </g>
        <g className="ov1702-st ov1702-st2">
          <Bits cls={i => (i === 2 ? 'ov1702-zero' : 'ov1702-keep')} chars={['1', '1', '0', '1', '1']} />
          <text className="ov1702-cap" x={160} y={122}>Ones fill indices 0 and 1, one zero sits at index 2.</text>
          <text className="ov1702-cap" x={160} y={140}>The two zeros moved past it, so the rest become ones.</text>
        </g>
        <g className="ov1702-st ov1702-st3">
          <Bits cls={i => (i === 2 ? 'ov1702-zero' : 'ov1702-one')} chars={['1', '1', '0', '1', '1']} />
          <text className="ov1702-cap" x={160} y={122}>Result 11011: the largest string reachable.</text>
          <text className="ov1702-cap" x={160} y={140}>Goal: one zero stays, placed as far right as the zeros allow.</text>
        </g>
      </svg>
      <p className="ov1702-goal"><b>Goal:</b> use swaps to make the binary string as large as possible.</p>
    </div>
  )
}
