// Overview visual for Problem 3717: each later element is raised step by step until it is a multiple of its predecessor, at the cheapest total.
const GOAL = 'Raise each element so it becomes a multiple of the one before, at the lowest total cost'

const VALS = [4, 5, 9]

export default function OverviewVisual() {
  return (
    <div className="ov3717" role="img" aria-label={GOAL}>
      <style>{`
.ov3717{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3717 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3717 .cell{fill:var(--surface);stroke:var(--border)}
.ov3717 .fix{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3717 .rise{animation:ov3717-rise 8s steps(1,end) infinite}
@keyframes ov3717-rise{0%{transform:translateY(0)}30%{transform:translateY(-18px)}60%{transform:translateY(-36px)}100%{transform:translateY(0)}}
.ov3717 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3717 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3717 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3717 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3717 *{animation:none!important}.ov3717 .rise{transform:none}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each value must be a multiple of the previous one; raising costs the gap</text>
        {VALS.map((v, i) => (
          <g key={i} className={i > 0 ? 'rise' : undefined}>
            <rect className={i === 0 ? 'fix' : 'cell'} x={60 + i * 120} y="60" width="70" height="36" rx="6" />
            <text className="txt" x={95 + i * 120} y="78">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="122">4, then 5 raised to 8 (multiple of 4), then 9 raised to 16 keeps the chain</text>
        <text className="lbl" x="220" y="142">Cheapest chain is chosen, element by element</text>
      </svg>
      <div className="cap">Each element is raised just enough to become a multiple of its predecessor.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
