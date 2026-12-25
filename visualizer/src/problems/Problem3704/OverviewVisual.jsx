// Overview visual for Problem 3704: digit DP reads the digits of n one by one, tracking the carry and which addends have already ended.
const GOAL = 'Count the ways to write n as a sum by filling digits left to right with a carry state'

const DIG = ['1', '3', '7']

export default function OverviewVisual() {
  return (
    <div className="ov3704" role="img" aria-label={GOAL}>
      <style>{`
.ov3704{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3704 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3704 .cell{fill:var(--surface);stroke:var(--border)}
.ov3704 .now{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3704-now 9s steps(1,end) infinite}
.ov3704 .n1{animation-delay:0s}.ov3704 .n2{animation-delay:3s}.ov3704 .n3{animation-delay:6s}
@keyframes ov3704-now{0%,30%{opacity:1}33%,100%{opacity:.25}}
.ov3704 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3704 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3704 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3704 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3704 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Digits of n read left to right; carry is 0 or 1 between digits</text>
        {DIG.map((d, i) => (
          <g key={i} className={`now n${i + 1}`}>
            <rect className="cell" x={100 + i * 80} y="34" width="56" height="36" rx="6" />
            <text className="txt" x={128 + i * 80} y="52">{d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="100">State = (position, carry, which addends are finished)</text>
        <text className="lbl" x="220" y="122">Each state adds its count to the next digit's states</text>
        <text className="lbl" x="220" y="142">Final state with no carry left is the answer</text>
      </svg>
      <div className="cap">Each digit fills a state; the carry and finished-addend flags are carried forward.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
