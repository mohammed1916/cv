export default function OverviewVisual() {
  const A = [[1, 0], [0, 2]];
  const B = [[3, 0], [0, 4]];
  return (
    <div className="ov311" role="img" aria-label="Walk only the non-zero entries of A; each one multiplies a row of B and adds into the result, so zeros are never touched">
      <style>{`
.ov311 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov311 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov311 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov311 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov311 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov311 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov311 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov311-hl 6s infinite; }
.ov311 .k0 { animation-delay: 0s; } .ov311 .k1 { animation-delay: 2s; } .ov311 .k2 { animation-delay: 4s; }
.ov311 .mv { fill: var(--primary); animation: ov311-hl 6s infinite; opacity: 0.35; }
.ov311-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov311-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov311-cap 6s infinite; }
.ov311-cap.k1 { animation-delay: 2s; } .ov311-cap.k2 { animation-delay: 4s; }
.ov311-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov311-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov311-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov311 .hl, .ov311 .mv, .ov311-cap { animation: none; }
  .ov311 .hl, .ov311 .mv { opacity: 1; }
  .ov311-caps { display: flex; flex-direction: column; }
  .ov311-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {A.map((row, r) => row.map((v, c) => <rect key={"a" + r + c} className={"bx" + (v ? " hl k0" : "")} x={20 + c * 46} y={12 + r * 46} width="40" height="40" rx="6" />))}
        {A.map((row, r) => row.map((v, c) => <text key={"t" + r + c} className="tx" x={40 + c * 46} y={38 + r * 46}>{v}</text>))}
        <text className="dm" x="150" y="62">×</text>
        {B.map((row, r) => row.map((v, c) => <g key={"b" + r + c}><rect className={"bx" + (v ? " hl k1" : "")} x={170 + c * 46} y={12 + r * 46} width="40" height="40" rx="6" /><text className="tx" x={190 + c * 46} y={38 + r * 46}>{v}</text></g>))}
        <text className="dm" x="190" y="142">only A[0][0] and A[1][1] are non-zero: 2 multiplications</text>
      </svg>
      <div className="ov311-caps">
        <span className="ov311-cap">A[0][0] = 1 is non-zero: it multiplies row 0 of B</span>
        <span className="ov311-cap k1">Zeros in A are skipped, so their rows are never read</span>
        <span className="ov311-cap k2">A[1][1] = 2 multiplies row 1 of B: the product is done in few steps</span>
      </div>
      <div className="ov311-goal">Goal: multiply two matrices faster when A has mostly zeros</div>
    </div>
  );
}
