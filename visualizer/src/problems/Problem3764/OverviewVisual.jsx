// Overview visual for Problem 3764: keep users with at least five completed courses and a mean rating of four or more, then order each user's courses.
const GOAL = 'Keep users with enough completed courses and a high mean rating, then order their courses'

const USERS = [
  { name: 'Ana', done: 6, mean: 4.5, keep: true },
  { name: 'Ben', done: 3, mean: 4.8, keep: false },
  { name: 'Cy', done: 5, mean: 3.9, keep: false },
]

export default function OverviewVisual() {
  return (
    <div className="ov3764" role="img" aria-label={GOAL}>
      <style>{`
.ov3764{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3764 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3764 .cell{fill:var(--surface);stroke:var(--border)}
.ov3764 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3764 .drop{opacity:.35}
.ov3764 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3764 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3764 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3764 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3764 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Filter: at least 5 completed courses AND mean rating at least 4</text>
        {USERS.map((u, i) => (
          <g key={u.name} className={u.keep ? undefined : 'drop'}>
            <rect className={u.keep ? 'keep' : 'cell'} x="40" y={30 + i * 34} width="360" height="26" rx="5" />
            <text className="txt" x="52" y={43 + i * 34}>{u.name}   done {u.done}   mean {u.mean}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="128">Only Ana passes both tests; the rest are dropped</text>
        <text className="lbl" x="220" y="144">Kept users' courses are then listed in order</text>
      </svg>
      <div className="cap">Both thresholds must hold; a user failing either one is removed before ordering.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
