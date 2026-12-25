// Overview visual for Problem 3697: each nonzero digit becomes digit times its place value, listed from the largest place down.
const GOAL = 'Split a number into digit-times-place-value components, largest place first'

const DIGITS = [['4', '4000'], ['0', ''], ['2', '20'], ['7', '7']]

export default function OverviewVisual() {
  return (
    <div className="ov3697" role="img" aria-label={GOAL}>
      <style>{`
.ov3697{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3697 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3697 .cell{fill:var(--surface);stroke:var(--border)}
.ov3697 .part{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3697-pop 8s steps(1,end) infinite;opacity:0}
.ov3697 .p1{animation-delay:0s}.ov3697 .p2{animation-delay:2s}.ov3697 .p3{animation-delay:4s}
@keyframes ov3697-pop{0%{opacity:0}5%,25%{opacity:1}30%,100%{opacity:0}}
.ov3697 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3697 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3697 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3697 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3697 *{animation:none!important}.ov3697 .part{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">The number 4027 split by place; zero digits add nothing</text>
        {DIGITS.map(([d], i) => <g key={i}><rect className="cell" x={50 + i * 90} y="30" width="60" height="34" rx="6" /><text className="txt" x={80 + i * 90} y="47">{d}</text></g>)}
        {[['4000', 0], ['20', 2], ['7', 3]].map(([v, i], k) => (
          <g key={v} className={`part p${k + 1}`}>
            <rect x={50 + Number(i) * 90} y="84" width="60" height="30" rx="6" />
            <text className="txt" x={80 + Number(i) * 90} y="99">{v}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="142">4000 + 20 + 7 = 4027</text>
      </svg>
      <div className="cap">Each nonzero digit is multiplied by its place value and emitted as one component.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
