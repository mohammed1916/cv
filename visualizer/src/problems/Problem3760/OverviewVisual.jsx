// Overview visual for Problem 3760: each piece must start with a letter not used earlier, so cut at the first appearance of each letter.
const GOAL = 'Cut the string at the first appearance of each letter so every piece starts with a new letter'

const STR = ['a', 'b', 'a', 'c', 'b']

export default function OverviewVisual() {
  return (
    <div className="ov3760" role="img" aria-label={GOAL}>
      <style>{`
.ov3760{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3760 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3760 .cell{fill:var(--surface);stroke:var(--border)}
.ov3760 .first{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3760 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3}
.ov3760 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3760 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3760 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3760 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3760 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Highlighted letters are first appearances, where a new piece starts</text>
        {STR.map((c, i) => {
          const first = STR.indexOf(c) === i
          return (
            <g key={i}>
              <rect className={first ? 'first' : 'cell'} x={40 + i * 76} y="36" width="58" height="36" rx="6" />
              <text className="txt" x={69 + i * 76} y="54">{c}</text>
              {first && i > 0 && <line className="cut" x1={34 + i * 76} y1="28" x2={34 + i * 76} y2="80" />}
            </g>
          )
        })}
        <text className="lbl" x="220" y="108">Pieces: a | ba | cb ... each cut sits before a first appearance</text>
        <text className="lbl" x="220" y="130">Piece count equals the number of distinct letters</text>
      </svg>
      <div className="cap">Every first appearance starts a new piece; repeat letters stay with the piece before them.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
