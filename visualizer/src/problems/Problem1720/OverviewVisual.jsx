const css = `
.ov1720-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1720-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1720-st { opacity: 0; animation: ov1720-fade 12s linear infinite; }
.ov1720-st1 { animation-delay: 3s; }
.ov1720-st2 { animation-delay: 6s; }
.ov1720-st3 { animation-delay: 9s; }
@keyframes ov1720-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1720-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1720-now { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 2; }
.ov1720-enc { fill: none; stroke: var(--text-dim); stroke-dasharray: 3 3; stroke-width: 1.2; }
.ov1720-arc { fill: none; stroke: var(--primary); stroke-width: 1.6; }
.ov1720-tx { fill: var(--text); font: 700 14px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1720-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1720-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1720-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1720-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1720-st { animation: none; opacity: 0; }
  .ov1720-st3 { opacity: 1; }
}
`

// first = 1, encoded = [1, 2, 3]. Each next value is the previous value XOR the encoded value between them.
const enc = [1, 2, 3]
const arr = [1, 0, 2, 1]
const X = i => 36 + i * 74
const Chain = ({ upto = 1, cls = () => 'ov1720-c' }) => (
  <g>
    {arr.slice(0, upto).map((v, i) => (
      <g key={i}>
        <rect className={cls(i)} x={X(i) - 22} y={30} width={44} height={38} rx={7} />
        <text className="ov1720-tx" x={X(i)} y={49}>{v}</text>
        <text className="ov1720-lb" x={X(i)} y={84}>{`arr[${i}]`}</text>
      </g>
    ))}
    {enc.slice(0, Math.max(upto - 1, 0)).map((e, i) => (
      <text key={i} className="ov1720-lb" x={(X(i) + X(i + 1)) / 2} y={24}>{`^ ${e}`}</text>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1720-root" role="img" aria-label="Start from the first value, then repeatedly XOR the previous value with each encoded number to recover the array.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1720-st ov1720-st0">
          <Chain upto={1} cls={() => 'ov1720-now'} />
          <text className="ov1720-cap" x={160} y={110}>Start: arr[0] = first = 1.</text>
        </g>
        <g className="ov1720-st ov1720-st1">
          <Chain upto={2} cls={i => (i === 1 ? 'ov1720-now' : 'ov1720-c')} />
          <text className="ov1720-cap" x={160} y={110}>arr[1] = 1 XOR encoded[0] = 1 XOR 1 = 0.</text>
        </g>
        <g className="ov1720-st ov1720-st2">
          <Chain upto={3} cls={i => (i === 2 ? 'ov1720-now' : 'ov1720-c')} />
          <text className="ov1720-cap" x={160} y={110}>arr[2] = 0 XOR encoded[1] = 0 XOR 2 = 2.</text>
        </g>
        <g className="ov1720-st ov1720-st3">
          <Chain upto={4} cls={i => (i === 3 ? 'ov1720-now' : 'ov1720-c')} />
          <text className="ov1720-cap" x={160} y={110}>arr[3] = 2 XOR encoded[2] = 2 XOR 3 = 1.</text>
          <text className="ov1720-cap" x={160} y={126}>Goal: arr = [1, 0, 2, 1].</text>
        </g>
      </svg>
      <p className="ov1720-goal"><b>Goal:</b> rebuild the original array from its first value and the XOR of each adjacent pair.</p>
    </div>
  )
}
