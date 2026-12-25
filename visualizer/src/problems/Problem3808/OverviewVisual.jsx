// Overview visual for Problem 3808: count each user's reactions, keep users with at least five items whose most common reaction passes the rule.
const GOAL = 'Keep users with at least five items whose most common reaction meets the rule'

const USERS = [
  { u: 'U1', items: 6, top: 4, keep: true },
  { u: 'U2', items: 3, top: 3, keep: false },
  { u: 'U3', items: 5, top: 2, keep: false },
]

export default function OverviewVisual() {
  return (
    <div className="ov3808" role="img" aria-label={GOAL}>
      <style>{`
.ov3808{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3808 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3808 .cell{fill:var(--surface);stroke:var(--border)}
.ov3808 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3808 .drop{opacity:.35}
.ov3808 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3808 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3808 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3808 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3808 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Filter: at least 5 items, and the top reaction count is at least 4</text>
        {USERS.map((r, i) => (
          <g key={r.u} className={r.keep ? undefined : 'drop'}>
            <rect className={r.keep ? 'keep' : 'cell'} x="40" y={30 + i * 34} width="360" height="26" rx="5" />
            <text className="txt" x="52" y={43 + i * 34}>{r.u}   items {r.items}   top count {r.top}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="130">Only U1 has enough items and a strong top reaction</text>
        <text className="lbl" x="220" y="144">Counts are gathered per user before the filter</text>
      </svg>
      <div className="cap">Count per user first, then apply both filters together.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
