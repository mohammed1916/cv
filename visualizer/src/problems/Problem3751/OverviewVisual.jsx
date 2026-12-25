// Overview visual for Problem 3751: each interior digit is a peak or valley when it beats or trails both neighbours; count them over the range.
const GOAL = 'Count interior digits that are peaks or valleys over the whole range'

const DIG = [1, 3, 2, 4, 1]

export default function OverviewVisual() {
  return (
    <div className="ov3751" role="img" aria-label={GOAL}>
      <style>{`
.ov3751{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3751 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3751 .cell{fill:var(--surface);stroke:var(--border)}
.ov3751 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3751-hit 7s steps(1,end) infinite}
@keyframes ov3751-hit{0%,40%{opacity:.3}45%,100%{opacity:1}}
.ov3751 .line{fill:none;stroke:var(--primary);stroke-width:2}
.ov3751 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3751 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3751 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3751 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3751 *{animation:none!important}.ov3751 .hit{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Digit profile: peaks climb above both neighbours, valleys dip below</text>
        <polyline className="line" points={DIG.map((d, i) => `${57 + i * 80},${110 - d * 12}`).join(' ')} />
        {DIG.map((d, i) => {
          const peak = i > 0 && i < DIG.length - 1 && d > DIG[i - 1] && d > DIG[i + 1]
          const valley = i > 0 && i < DIG.length - 1 && d < DIG[i - 1] && d < DIG[i + 1]
          return (
            <g key={i}>
              <rect className={peak || valley ? 'hit' : 'cell'} x={30 + i * 80} y="118" width="54" height="24" rx="5" />
              <text className="txt" x={57 + i * 80} y="130">{d}</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="60">Peaks at 3 and 4; valley at 2 is counted too</text>
      </svg>
      <div className="cap">An interior digit scores when it is a local maximum or minimum against its neighbours.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
