// Overview visual for Problem 3703: push characters on a stack; when the top reads k opening then k closing, that block is removed.
const GOAL = 'Remove every block of k opening then k closing parentheses using a stack'

const CH = ['(', '(', ')', ')']

export default function OverviewVisual() {
  return (
    <div className="ov3703" role="img" aria-label={GOAL}>
      <style>{`
.ov3703{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3703 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3703 .cell{fill:var(--surface);stroke:var(--border)}
.ov3703 .top{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3703 .pop{animation:ov3703-pop 6s steps(1,end) infinite}
@keyframes ov3703-pop{0%,55%{opacity:1}60%,100%{opacity:.2}}
.ov3703 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3703 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3703 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3703 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3703 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Stack grows upward; k = 2 here</text>
        {CH.map((c, i) => (
          <g key={i} className={i === 3 ? 'pop' : undefined}>
            <rect className={i >= 2 ? 'top' : 'cell'} x="180" y={112 - i * 30} width="80" height="26" rx="5" />
            <text className="txt" x="220" y={125 - i * 30}>{c}</text>
          </g>
        ))}
        <text className="lbl" x="350" y="90">top block: ( ( ) )</text>
        <text className="lbl" x="220" y="142">A matched block of 2 and 2 is popped away</text>
      </svg>
      <div className="cap">Push each character; when the top k opens and k closes line up, pop them together.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
