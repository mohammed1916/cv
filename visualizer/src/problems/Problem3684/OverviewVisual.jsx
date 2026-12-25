// Overview visual for Problem 3684: sort distinct values from largest to smallest and take the first k picks.
const GOAL = 'Pick at most k distinct values to maximise their sum'

const VALUES = [9, 7, 7, 4, 2, 2]

export default function OverviewVisual() {
  const distinct = [...new Set(VALUES)].sort((x, y) => y - x)
  return (
    <div className="ov3684" role="img" aria-label={GOAL}>
      <style>{`
.ov3684{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3684 svg{width:100%;max-width:420px;height:auto;justify-self:center}
.ov3684 .bar{fill:var(--surface);stroke:var(--border)}
.ov3684 .pick{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3684-pick 6s steps(1,end) infinite;opacity:.25}
.ov3684 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3684 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
@keyframes ov3684-pick{0%,10%{opacity:.25}15%,100%{opacity:1}}
.ov3684 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3684 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3684 *{animation:none!important}.ov3684 .pick{opacity:1}}
`}</style>
      <svg viewBox="0 0 420 170" aria-hidden="true">
        <text className="lbl" x="210" y="14">Distinct values sorted high to low, with k = 3</text>
        {distinct.map((v, i) => (
          <g key={v}>
            <rect className={i < 3 ? 'pick' : 'bar'} x="40" y={24 + i * 22} width={v * 20} height="16" rx="3" />
            <text className="txt" x="46" y={32 + i * 22}>{v}</text>
          </g>
        ))}
        <text className="lbl" x="210" y="158">Take the first three: 9 + 7 + 4 = 20</text>
      </svg>
      <div className="cap">Values are distinct, so duplicates add nothing; picking the largest first is always best.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
