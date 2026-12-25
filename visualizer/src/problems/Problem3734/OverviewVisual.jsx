// Overview visual for Problem 3734: a palindrome is set by its first half, so search the arrangements of the half letters that stay above the target.
const GOAL = 'Choose the first half of a palindrome so the whole word stays above the target'

const HALF = ['a', 'c']

export default function OverviewVisual() {
  return (
    <div className="ov3734" role="img" aria-label={GOAL}>
      <style>{`
.ov3734{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3734 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3734 .cell{fill:var(--surface);stroke:var(--border)}
.ov3734 .half{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3734 .mir{fill:var(--surface2);stroke:var(--primary);stroke-dasharray:3 2;animation:ov3734-mir 6s steps(1,end) infinite}
@keyframes ov3734-mir{0%,20%{opacity:.3}25%,100%{opacity:1}}
.ov3734 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3734 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3734 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3734 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3734 *{animation:none!important}.ov3734 .mir{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Pick the first half; its mirror completes the palindrome</text>
        {HALF.map((c, i) => (
          <g key={i}>
            <rect className="half" x={70 + i * 60} y="34" width="50" height="34" rx="6" />
            <text className="txt" x={95 + i * 60} y="51">{c}</text>
          </g>
        ))}
        {HALF.slice().reverse().map((c, i) => (
          <g key={'m' + i}>
            <rect className="mir" x={190 + i * 60} y="34" width="50" height="34" rx="6" />
            <text className="txt" x={215 + i * 60} y="51">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Half a c gives the word a c c a</text>
        <text className="lbl" x="220" y="126">Keep only arrangements of the half that exceed the target</text>
      </svg>
      <div className="cap">Only the first half is searched; the second half is forced by the mirror.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
