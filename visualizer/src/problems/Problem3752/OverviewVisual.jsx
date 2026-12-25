// Overview visual for Problem 3752: fix positions left to right, trying the smallest signed value first and keeping it only when the rest can still be completed.
const GOAL = 'Fix positions left to right with the smallest feasible signed value'

const SLOTS = [-3, 2, null, null]

export default function OverviewVisual() {
  return (
    <div className="ov3752" role="img" aria-label={GOAL}>
      <style>{`
.ov3752{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3752 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3752 .cell{fill:var(--surface);stroke:var(--border)}
.ov3752 .fixed{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3752 .try{fill:var(--surface);stroke:var(--primary);stroke-dasharray:3 2;animation:ov3752-try 8s steps(1,end) infinite}
@keyframes ov3752-try{0%,50%{opacity:1}55%,100%{opacity:.3}}
.ov3752 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3752 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3752 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3752 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3752 *{animation:none!important}.ov3752 .try{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Slots filled left to right; each tries its smallest value first</text>
        {SLOTS.map((v, i) => (
          <g key={i} className={v === null ? 'try' : undefined}>
            <rect className={v === null ? 'cell' : 'fixed'} x={40 + i * 96} y="40" width="70" height="36" rx="6" />
            <text className="txt" x={75 + i * 96} y="58">{v === null ? '?' : v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Slot 3 tries the smallest candidate first; it is kept only if the rest still fits</text>
        <text className="lbl" x="220" y="128">Otherwise the next value is tried, moving back when stuck</text>
      </svg>
      <div className="cap">Choose the smallest feasible value for each slot before moving on to the next.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
