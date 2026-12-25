// Overview visual for Problem 3762: values only meet within one remainder class mod k; dividing by k turns each class into levels, and the median level is the target.
const GOAL = 'Group values by remainder mod k, then move each class to its median level'

const CLASS = [[2, 0], [5, 1], [8, 2]]

export default function OverviewVisual() {
  return (
    <div className="ov3762" role="img" aria-label={GOAL}>
      <style>{`
.ov3762{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3762 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3762 .cell{fill:var(--surface);stroke:var(--border)}
.ov3762 .med{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3762-med 7s steps(1,end) infinite}
@keyframes ov3762-med{0%,50%{opacity:.4}55%,100%{opacity:1}}
.ov3762 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3762 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3762 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3762 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3762 *{animation:none!important}.ov3762 .med{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Remainder class mod 3: values 2, 5, 8 sit at levels 0, 1, 2 after dividing</text>
        {CLASS.map(([v, lvl], i) => (
          <g key={v}>
            <rect className={lvl === 1 ? 'med' : 'cell'} x={60 + i * 120} y="40" width="70" height="36" rx="6" />
            <text className="txt" x={95 + i * 120} y="58">{v}</text>
            <text className="lbl" x={95 + i * 120} y="94">level {lvl}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="120">Median level 1 is the target for moves within this class</text>
        <text className="lbl" x="220" y="142">Each unit of level change costs one step</text>
      </svg>
      <div className="cap">Only values in the same class can meet; the median level minimises the total moves.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
