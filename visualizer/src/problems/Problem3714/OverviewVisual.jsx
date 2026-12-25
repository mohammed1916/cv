// Overview visual for Problem 3714: balanced substrings again, but scored against a larger alphabet; the window grows while every count matches.
const GOAL = 'Grow a window while every distinct letter inside has the same count'

const SUB = ['x', 'y', 'z', 'x', 'y', 'z']

export default function OverviewVisual() {
  return (
    <div className="ov3714" role="img" aria-label={GOAL}>
      <style>{`
.ov3714{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3714 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3714 .cell{fill:var(--surface);stroke:var(--border)}
.ov3714 .ok{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3714 .grow{animation:ov3714-grow 8s steps(1,end) infinite;opacity:0}
.ov3714 .g1{animation-delay:0s}.ov3714 .g2{animation-delay:2s}.ov3714 .g3{animation-delay:4s}
@keyframes ov3714-grow{0%{opacity:0}5%,20%{opacity:1}25%,100%{opacity:0}}
.ov3714 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3714 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3714 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3714 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3714 *{animation:none!important}.ov3714 .grow{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each step adds a letter; a window of x y z with each count 1 is balanced</text>
        {SUB.map((c, i) => (
          <g key={i} className={i < 3 ? `grow g${i + 1}` : undefined}>
            <rect className={i < 3 ? 'ok' : 'cell'} x={40 + i * 66} y="36" width="52" height="34" rx="6" />
            <text className="txt" x={66 + i * 66} y="53">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="110">Then x y z x y z doubles every count, still balanced</text>
        <text className="lbl" x="220" y="132">Longest balanced window is the answer</text>
      </svg>
      <div className="cap">Extend the window letter by letter; a window stays valid while all distinct letters tie.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
