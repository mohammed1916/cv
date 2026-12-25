// Overview visual for Problem 3691: choose k subarrays that may overlap; each contributes max minus min, and the widest spans are the picks.
const GOAL = 'Pick k subarrays, possibly overlapping, to maximise total max minus min'

const VALS = [3, 8, 1, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3691" role="img" aria-label={GOAL}>
      <style>{`
.ov3691{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3691 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3691 .cell{fill:var(--surface);stroke:var(--border)}
.ov3691 .sa{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3691-a 8s steps(1,end) infinite;opacity:0}
.ov3691 .sb{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3691-b 8s steps(1,end) infinite;opacity:0}
@keyframes ov3691-a{0%,5%{opacity:0}10%,45%{opacity:1}50%,100%{opacity:0}}
@keyframes ov3691-b{0%,50%{opacity:0}55%,95%{opacity:1}100%{opacity:0}}
.ov3691 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3691 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3691 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3691 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3691 *{animation:none!important}.ov3691 .sa{opacity:1}}
`}</style>
      <svg viewBox="0 0 460 150" aria-hidden="true">
        <text className="lbl" x="230" y="14">Two chosen subarrays may overlap; each adds its max minus min</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={50 + i * 90} y="50" width="60" height="34" rx="6" />
            <text className="txt" x={80 + i * 90} y="67">{v}</text>
          </g>
        ))}
        <rect className="sa" x="40" y="40" width="160" height="54" rx="8" />
        <rect className="sb" x="130" y="40" width="240" height="54" rx="8" />
        <text className="lbl" x="230" y="124">First pick 3..8 scores 5; second pick 1..8 scores 7, and they overlap</text>
        <text className="lbl" x="230" y="142">Greedy choice of widest spans, repeated k times</text>
      </svg>
      <div className="cap">Overlapping picks are allowed, so each subarray is scored on its own max and min.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
