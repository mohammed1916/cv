// Overview visual for Problem 3753: a digit DP counts numbers with a waviness property, then subtracts the count up to num1 - 1.
const GOAL = 'Count waviness over a range as f(num2) minus f(num1 - 1) with a digit DP'

export default function OverviewVisual() {
  return (
    <div className="ov3753" role="img" aria-label={GOAL}>
      <style>{`
.ov3753{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3753 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3753 .cell{fill:var(--surface);stroke:var(--border)}
.ov3753 .hi{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3753 .lo{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3753 .sub{animation:ov3753-sub 7s steps(1,end) infinite;opacity:.35}
@keyframes ov3753-sub{0%,50%{opacity:.35}55%,100%{opacity:1}}
.ov3753 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3753 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3753 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3753 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3753 *{animation:none!important}.ov3753 .sub{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Count up to the upper bound, then remove the count up to the lower bound</text>
        <rect className="hi" x="40" y="34" width="170" height="36" rx="6" />
        <text className="txt" x="125" y="52">count up to num2</text>
        <rect className="lo sub" x="230" y="34" width="170" height="36" rx="6" />
        <text className="txt" x="315" y="52">minus up to num1 - 1</text>
        <text className="lbl" x="220" y="100">Digit DP tracks the last digit, the last step direction and whether the number is still tight</text>
        <text className="lbl" x="220" y="126">Result = count up to num2 minus count up to num1 - 1</text>
      </svg>
      <div className="cap">A digit DP gives the count below a bound; the range is the difference of two bounds.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
