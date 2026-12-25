// Overview visual for Problem 3708: a run grows while each value is the sum of the two before it; otherwise the run restarts at two.
const GOAL = 'Measure the longest run where each value is the sum of the two before it'

const SEQ = [1, 1, 2, 3, 7]

export default function OverviewVisual() {
  return (
    <div className="ov3708" role="img" aria-label={GOAL}>
      <style>{`
.ov3708{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3708 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3708 .cell{fill:var(--surface);stroke:var(--border)}
.ov3708 .run{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3708 .grow{animation:ov3708-grow 7s steps(1,end) infinite;opacity:.3}
.ov3708 .g3{animation-delay:0s}.ov3708 .g4{animation-delay:1.2s}
@keyframes ov3708-grow{0%,10%{opacity:.3}15%,100%{opacity:1}}
.ov3708 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3708 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3708 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3708 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3708 *{animation:none!important}.ov3708 .grow{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">1, 1, 2, 3 keep the run; 7 breaks it because 2 + 3 is 5</text>
        {SEQ.map((v, i) => (
          <g key={i} className={i >= 2 && i < 4 ? 'grow g' + (i + 1) : undefined}>
            <rect className={i < 4 ? 'run' : 'cell'} x={40 + i * 80} y="36" width="56" height="34" rx="6" />
            <text className="txt" x={68 + i * 80} y="53">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Run length 4 counted, then restart at two for the new run</text>
        <text className="lbl" x="220" y="128">Track the best length seen so far</text>
      </svg>
      <div className="cap">Each value is checked against the sum of the two before it to extend or restart the run.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
