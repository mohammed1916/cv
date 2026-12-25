// Overview visual for Problem 3700: the up and down counts follow a linear recurrence, so the length-n result is a matrix power.
const GOAL = 'Turn the up and down counts into a recurrence, then raise its matrix to a power'

export default function OverviewVisual() {
  return (
    <div className="ov3700" role="img" aria-label={GOAL}>
      <style>{`
.ov3700{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3700 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3700 .cell{fill:var(--surface);stroke:var(--border)}
.ov3700 .hot{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3700 .step{opacity:0;animation:ov3700-step 8s steps(1,end) infinite}
.ov3700 .s1{animation-delay:0s}.ov3700 .s2{animation-delay:2.6s}.ov3700 .s3{animation-delay:5.2s}
@keyframes ov3700-step{0%{opacity:0}5%,30%{opacity:1}35%,100%{opacity:0}}
.ov3700 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3700 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3700 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3700 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3700 *{animation:none!important}.ov3700 .step{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each length adds one row to the state vector</text>
        <g className="step s1"><rect className="hot" x="50" y="30" width="110" height="36" rx="6" /><text className="txt" x="105" y="48">state for n = 2</text></g>
        <g className="step s2"><rect className="hot" x="180" y="30" width="110" height="36" rx="6" /><text className="txt" x="235" y="48">one multiply</text></g>
        <g className="step s3"><rect className="hot" x="310" y="30" width="110" height="36" rx="6" /><text className="txt" x="365" y="48">power n-2</text></g>
        <rect className="cell" x="50" y="84" width="340" height="36" rx="6" />
        <text className="txt" x="220" y="102">Square the matrix to reach n in about log n steps</text>
        <text className="lbl" x="220" y="142">Answer: the sum of the final state vector entries</text>
      </svg>
      <div className="cap">Matrix exponentiation covers long lengths quickly; the recurrence is the same as the small case.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
