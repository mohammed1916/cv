// Overview visual for Problem 3742: a grid walk moving right or down, tracking the best score for each cell and each spent cost within budget k.
const GOAL = 'Walk right or down on the grid, keeping the best score for each cell at each spent cost'

const ROWS = 3
const COLS = 4

export default function OverviewVisual() {
  return (
    <div className="ov3742" role="img" aria-label={GOAL}>
      <style>{`
.ov3742{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3742 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3742 .cell{fill:var(--surface);stroke:var(--border)}
.ov3742 .path{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3742-path 9s steps(1,end) infinite;opacity:.2}
.ov3742 .p1{animation-delay:0s}.ov3742 .p2{animation-delay:1.8s}.ov3742 .p3{animation-delay:3.6s}.ov3742 .p4{animation-delay:5.4s}
@keyframes ov3742-path{0%{opacity:.2}5%,25%{opacity:1}30%,100%{opacity:.2}}
.ov3742 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3742 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3742 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3742 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3742 *{animation:none!important}.ov3742 .path{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 170" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each cell keeps a best score per spent cost, up to budget k</text>
        {Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => {
          const onPath = (r === 0 && c <= 2) || (r === 1 && c === 2) || (r === 2 && c >= 2)
          return (
            <g key={r + '-' + c} className={onPath ? 'path p' + (c + 1) : undefined}>
              <rect className="cell" x={60 + c * 84} y={28 + r * 40} width="70" height="32" rx="5" />
              <text className="txt" x={95 + c * 84} y={44 + r * 40}>{r},{c}</text>
            </g>
          )
        }))}
        <text className="lbl" x="220" y="160">Shaded route moves only right and down; the table row holds scores by cost</text>
      </svg>
      <div className="cap">Each cell takes the best value from above or left, and the cost stays within k.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
