// Overview visual for Problem 3773: cut the string into maximal runs, tally how many runs share each length, and report the largest tally.
const GOAL = 'Split the string into maximal runs and report the largest count of runs sharing a length'

const STR = ['a', 'a', 'b', 'c', 'c', 'c']

function runs(s) {
  const out = []
  s.forEach((c, i) => {
    if (i === 0 || c !== s[i - 1]) out.push({ c, len: 1 })
    else out[out.length - 1].len++
  })
  return out
}

export default function OverviewVisual() {
  const rs = runs(STR)
  return (
    <div className="ov3773" role="img" aria-label={GOAL}>
      <style>{`
.ov3773{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3773 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3773 .cell{fill:var(--surface);stroke:var(--border)}
.ov3773 .run{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);animation:ov3773-run 8s steps(1,end) infinite;opacity:.4}
@keyframes ov3773-run{0%,100%{opacity:.4}50%{opacity:1}}
.ov3773 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3773 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3773 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3773 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3773 *{animation:none!important}.ov3773 .run{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Maximal runs of equal letters: a a | b | c c c</text>
        {STR.map((c, i) => {
          const k = rs.findIndex((r, j) => { let start = 0; for (let x = 0; x < j; x++) start += rs[x].len; return i >= start && i < start + r.len })
          return (
            <g key={i} className={k >= 0 && rs[k].len >= 2 ? 'run' : undefined}>
              <rect className="cell" x={40 + i * 60} y="34" width="50" height="34" rx="6" />
              <text className="txt" x={65 + i * 60} y="51">{c}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="100">Run lengths: 2, 1, 3; each length tallied once</text>
        <text className="lbl" x="220" y="122">Lengths 1 and 2 and 3 each occur once, so the best tally is 1</text>
      </svg>
      <div className="cap">Split into maximal runs, then count how many runs share each length.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
