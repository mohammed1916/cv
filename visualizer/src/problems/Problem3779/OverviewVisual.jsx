// Overview visual for Problem 3779: while a value repeats, drop its first three occurrences (or all of them when fewer); count the drops.
const GOAL = 'While a value repeats, drop its first three occurrences and count the operations'

const VALS = [4, 4, 4, 4, 9]

export default function OverviewVisual() {
  return (
    <div className="ov3779" role="img" aria-label={GOAL}>
      <style>{`
.ov3779{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3779 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3779 .cell{fill:var(--surface);stroke:var(--border)}
.ov3779 .drop{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3779-drop 8s steps(1,end) infinite}
@keyframes ov3779-drop{0%,40%{opacity:1}45%,100%{opacity:.2}}
.ov3779 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3779 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3779 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3779 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3779 *{animation:none!important}.ov3779 .drop{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Value 4 repeats four times: the first three are dropped in one operation</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={v === 4 && i < 3 ? 'drop' : 'cell'} x={40 + i * 76} y="36" width="60" height="36" rx="6" />
            <text className="txt" x={70 + i * 76} y="54">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">After the drop only 4 and 9 remain; no value repeats three times</text>
        <text className="lbl" x="220" y="128">Each operation removes three copies, so count them as they go</text>
      </svg>
      <div className="cap">A repeated value loses three copies per operation until none is left above the limit.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
