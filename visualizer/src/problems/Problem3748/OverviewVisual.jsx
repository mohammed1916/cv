// Overview visual for Problem 3748: stable subarrays are the non-decreasing ones; each index adds the length of the current non-decreasing run inside the query.
const GOAL = 'Count stable (non-decreasing) subarrays by adding the current run length at each index'

const VALS = [1, 2, 2, 1, 3]

export default function OverviewVisual() {
  return (
    <div className="ov3748" role="img" aria-label={GOAL}>
      <style>{`
.ov3748{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3748 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3748 .cell{fill:var(--surface);stroke:var(--border)}
.ov3748 .run{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3748 .ext{animation:ov3748-ext 9s steps(1,end) infinite;opacity:.3}
@keyframes ov3748-ext{0%,25%{opacity:.3}30%,100%{opacity:1}}
.ov3748 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3748 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3748 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3748 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3748 *{animation:none!important}.ov3748 .ext{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Run lengths at each index: 1, 2, 3 for the rising start; then a drop resets</text>
        {VALS.map((v, i) => (
          <g key={i} className={i >= 1 && i <= 2 ? 'ext' : undefined}>
            <rect className={i <= 2 ? 'run' : 'cell'} x={40 + i * 80} y="36" width="56" height="34" rx="6" />
            <text className="txt" x={68 + i * 80} y="53">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Index 2 ends a run of length 3, adding 3 stable subarrays</text>
        <text className="lbl" x="220" y="128">Queries read sums of these run lengths over their range</text>
      </svg>
      <div className="cap">Each index contributes the length of the run that ends there; a descent starts a new run.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
