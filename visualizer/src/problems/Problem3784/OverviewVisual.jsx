// Overview visual for Problem 3784: total each letter's deletion cost, keep the letter with the largest total, and delete every other character.
const GOAL = 'Keep the letter with the largest total deletion cost and delete all others'

const CHARS = [['a', 3], ['b', 6], ['a', 2], ['c', 1]]

export default function OverviewVisual() {
  return (
    <div className="ov3784" role="img" aria-label={GOAL}>
      <style>{`
.ov3784{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3784 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3784 .cell{fill:var(--surface);stroke:var(--border)}
.ov3784 .keep{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3784 .del{opacity:.3;animation:ov3784-del 7s steps(1,end) infinite}
@keyframes ov3784-del{0%,40%{opacity:1}45%,100%{opacity:.3}}
.ov3784 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3784 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3784 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3784 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3784 *{animation:none!important}.ov3784 .del{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Totals per letter: a = 3 + 2 = 5, b = 6, c = 1; the largest total decides</text>
        {CHARS.map(([c, cost], i) => (
          <g key={i} className={c === 'b' ? undefined : 'del'}>
            <rect className={c === 'b' ? 'keep' : 'cell'} x={40 + i * 96} y="36" width="70" height="36" rx="6" />
            <text className="txt" x={75 + i * 96} y="54">{c} : {cost}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Keep b, the letter with the largest total cost; delete the rest</text>
        <text className="lbl" x="220" y="128">The result is only the kept letter's characters, in order</text>
      </svg>
      <div className="cap">Sum each letter's cost, keep the winning letter, and delete everything else.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
