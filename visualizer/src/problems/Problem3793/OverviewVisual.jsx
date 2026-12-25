// Overview visual for Problem 3793: keep users with at least three prompts whose largest token count equals their exact average, in SQL style rows.
const GOAL = 'Keep users with at least three prompts whose largest token count matches their average'

const ROWS = [
  { u: 'p1', counts: [4, 4, 4], keep: true },
  { u: 'p2', counts: [2, 9], keep: false },
  { u: 'p3', counts: [3, 5, 7], keep: false },
]

export default function OverviewVisual() {
  return (
    <div className="ov3793" role="img" aria-label={GOAL}>
      <style>{`
.ov3793{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3793 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3793 .cell{fill:var(--surface);stroke:var(--border)}
.ov3793 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3793 .drop{opacity:.35}
.ov3793 .txt{font:600 12px monospace;fill:var(--text);dominant-baseline:middle}
.ov3793 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3793 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3793 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3793 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Per user: at least 3 prompts, and max token count equals the mean</text>
        {ROWS.map((r, i) => (
          <g key={r.u} className={r.keep ? undefined : 'drop'}>
            <rect className={r.keep ? 'keep' : 'cell'} x="40" y={30 + i * 34} width="360" height="26" rx="5" />
            <text className="txt" x="52" y={43 + i * 34}>{r.u}   counts {r.counts.join(', ')}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="128">p1 has 3 prompts and max equals mean 4: kept</text>
        <text className="lbl" x="220" y="144">p2 has too few prompts; p3 max 7 differs from mean 5</text>
      </svg>
      <div className="cap">A user is kept only when prompt count and the max-equals-average test both pass.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
