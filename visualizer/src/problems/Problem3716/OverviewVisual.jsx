// Overview visual for Problem 3716: from subscription events, keep users whose latest event is not a cancellation and who downgraded at least once.
const GOAL = 'List users whose latest event is not a cancellation and who have downgraded at least once'

const ROWS = [
  { user: 'u1', ev: 'downgrade', last: false },
  { user: 'u1', ev: 'renew', last: true },
  { user: 'u2', ev: 'cancel', last: true },
]

export default function OverviewVisual() {
  return (
    <div className="ov3716" role="img" aria-label={GOAL}>
      <style>{`
.ov3716{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3716 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3716 .cell{fill:var(--surface);stroke:var(--border)}
.ov3716 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3716 .out{opacity:.4}
.ov3716 .flash{animation:ov3716-flash 7s steps(1,end) infinite}
@keyframes ov3716-flash{0%,50%{opacity:1}55%,100%{opacity:.5}}
.ov3716 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3716 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3716 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3716 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3716 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Events table: the latest event per user decides the row</text>
        {ROWS.map((r, i) => (
          <g key={i} className={r.last ? undefined : 'flash'}>
            <rect className={r.last && r.ev !== 'cancel' ? 'keep' : 'cell'} x="40" y={28 + i * 30} width="360" height="24" rx="5" />
            <text className="txt" x="52" y={40 + i * 30}>{r.user}  {r.ev}  {r.last ? 'latest' : 'earlier'}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="116">u1: latest is renew and a downgrade exists, so u1 is listed</text>
        <text className="lbl" x="220" y="138">u2 cancelled last, so it is filtered out</text>
      </svg>
      <div className="cap">Find each user's latest event, then apply both conditions as filters.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
