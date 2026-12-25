// Overview visual for Problem 3720: keep the longest reusable prefix of the target, raise the next letter, then sort the remaining letters.
const GOAL = 'Build the smallest string by keeping a prefix, bumping one letter, then sorting the rest'

const TARGET = ['c', 'a', 'b']

export default function OverviewVisual() {
  return (
    <div className="ov3720" role="img" aria-label={GOAL}>
      <style>{`
.ov3720{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3720 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3720 .cell{fill:var(--surface);stroke:var(--border)}
.ov3720 .keep{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary)}
.ov3720 .bump{fill:var(--surface);stroke:var(--primary);stroke-width:2;animation:ov3720-bump 7s steps(1,end) infinite}
@keyframes ov3720-bump{0%,30%{transform:translateY(0)}40%,100%{transform:translateY(-10px)}}
.ov3720 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3720 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3720 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3720 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3720 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Target letters: keep a prefix, bump the next letter up, sort the rest</text>
        {TARGET.map((c, i) => (
          <g key={i}>
            <rect className={i === 0 ? 'keep' : i === 1 ? 'bump' : 'cell'} x={80 + i * 90} y="40" width="60" height="36" rx="6" />
            <text className="txt" x={110 + i * 90} y="58">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="108">Keep c, bump a up to the next available letter, then fill the rest in sorted order</text>
        <text className="lbl" x="220" y="132">Smallest valid string is the result</text>
      </svg>
      <div className="cap">Keep the longest reusable prefix, move the next letter up, and sort whatever remains.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
