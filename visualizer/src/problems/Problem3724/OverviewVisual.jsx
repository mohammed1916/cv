// Overview visual for Problem 3724: one append copies a value; sorting both lists and pairing them in order gives the cheapest matching for the rest.
const GOAL = 'Pair the remaining values in sorted order so the copy cost is smallest'

const A = [1, 4, 6]
const B = [2, 5, 7]

export default function OverviewVisual() {
  return (
    <div className="ov3724" role="img" aria-label={GOAL}>
      <style>{`
.ov3724{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3724 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3724 .cell{fill:var(--surface);stroke:var(--border)}
.ov3724 .pair{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:40;stroke-dashoffset:40;animation:ov3724-pair 8s ease-in-out infinite}
@keyframes ov3724-pair{0%,10%{stroke-dashoffset:40}40%,100%{stroke-dashoffset:0}}
.ov3724 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3724 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3724 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3724 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3724 *{animation:none!important}.ov3724 .pair{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 160" aria-hidden="true">
        <text className="lbl" x="220" y="14">Sorted left list paired with sorted right list, in order</text>
        {A.map((v, i) => (
          <g key={'a' + i}>
            <rect className="cell" x="50" y={30 + i * 36} width="60" height="28" rx="5" />
            <text className="txt" x="80" y={44 + i * 36}>{v}</text>
          </g>
        ))}
        {B.map((v, i) => (
          <g key={'b' + i}>
            <rect className="cell" x="330" y={30 + i * 36} width="60" height="28" rx="5" />
            <text className="txt" x="360" y={44 + i * 36}>{v}</text>
          </g>
        ))}
        <line className="pair" x1="110" y1="44" x2="330" y2="44" />
        <line className="pair" x1="110" y1="80" x2="330" y2="80" style={{ animationDelay: '1s' }} />
        <line className="pair" x1="110" y1="116" x2="330" y2="116" style={{ animationDelay: '2s' }} />
        <text className="lbl" x="220" y="152">Each pair is matched in sorted order to minimise the total cost</text>
      </svg>
      <div className="cap">Sort both sides, then match them position by position.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
