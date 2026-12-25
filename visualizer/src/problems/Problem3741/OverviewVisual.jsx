// Overview visual for Problem 3741: three equal values at increasing indices; the score is the sum of their pairwise index distances.
const GOAL = 'Choose three equal values at increasing indices with the smallest pairwise distance sum'

const VALS = [5, 5, 2, 5, 5]

export default function OverviewVisual() {
  return (
    <div className="ov3741" role="img" aria-label={GOAL}>
      <style>{`
.ov3741{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3741 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3741 .cell{fill:var(--surface);stroke:var(--border)}
.ov3741 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3741 .arc{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:110;stroke-dashoffset:110;animation:ov3741-arc 8s ease-in-out infinite}
@keyframes ov3741-arc{0%,15%{stroke-dashoffset:110}45%,100%{stroke-dashoffset:0}}
.ov3741 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3741 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3741 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3741 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3741 *{animation:none!important}.ov3741 .arc{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Equal 5s at indices 0, 1, 3: tightest triple is 0, 1, 3</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v === 5 && i !== 4 ? 'pick' : 'cell'} x={30 + i * 80} y="50" width="54" height="34" rx="6" />
            <text className="txt" x={57 + i * 80} y="67">{v}</text>
            <text className="lbl" x={57 + i * 80} y="98">{i}</text>
          </g>
        ))}
        <path className="arc" d="M57,46 Q117,14 137,46" />
        <text className="lbl" x="220" y="128">Pairwise distances 1 + 3 + 2 = 6</text>
        <text className="lbl" x="220" y="144">Return -1 when no value appears three times</text>
      </svg>
      <div className="cap">Only equal values can form the triple; the closest positions give the smallest total distance.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
