// Overview visual for Problem 3727: the plus positions number ceil(n/2); give them the largest squares, sorted and split.
const GOAL = 'Give the largest squares to the plus positions, sorted and split between the two sides'

const SQ = [81, 49, 36, 25, 16]

export default function OverviewVisual() {
  const plus = Math.ceil(SQ.length / 2)
  return (
    <div className="ov3727" role="img" aria-label={GOAL}>
      <style>{`
.ov3727{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3727 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3727 .cell{fill:var(--surface);stroke:var(--border)}
.ov3727 .plus{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3727-pop 8s steps(1,end) infinite}
@keyframes ov3727-pop{0%,30%{opacity:.35}35%,100%{opacity:1}}
.ov3727 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3727 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3727 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3727 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3727 *{animation:none!important}.ov3727 .plus{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Squares sorted largest first; the first {plus} go to plus positions</text>
        {SQ.map((s, i) => (
          <g key={i}>
            <rect className={i < plus ? 'plus' : 'cell'} x={30 + i * 82} y="34" width="66" height="36" rx="6" />
            <text className="txt" x={63 + i * 82} y="52">{s}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Plus positions take 81, 49, 36; the rest fill the other side</text>
        <text className="lbl" x="220" y="128">Sorted split puts the biggest values where they count most</text>
      </svg>
      <div className="cap">Sort the squares, give the largest ones to the plus side, and split the rest.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
