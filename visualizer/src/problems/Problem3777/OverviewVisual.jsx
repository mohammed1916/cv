// Overview visual for Problem 3777: a string of A and B takes queries that flip one character permanently or ask how many deletions are needed.
const GOAL = 'Handle flip updates and report how many deletions make the A and B string valid'

const STR = ['A', 'B', 'B', 'A']

export default function OverviewVisual() {
  return (
    <div className="ov3777" role="img" aria-label={GOAL}>
      <style>{`
.ov3777{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3777 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3777 .cell{fill:var(--surface);stroke:var(--border)}
.ov3777 .flip{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3777-flip 8s steps(1,end) infinite}
@keyframes ov3777-flip{0%,35%{opacity:.35}40%,100%{opacity:1}}
.ov3777 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3777 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3777 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3777 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3777 *{animation:none!important}.ov3777 .flip{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Query 1 flips position 2 from B to A; query 2 asks for the deletion count</text>
        {STR.map((c, i) => (
          <g key={i}>
            <rect className={i === 1 ? 'flip' : 'cell'} x={60 + i * 80} y="36" width="56" height="36" rx="6" />
            <text className="txt" x={88 + i * 80} y="54">{c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">The flip changes one letter; later queries see the updated string</text>
        <text className="lbl" x="220" y="128">Answers are read from the current state after each update</text>
      </svg>
      <div className="cap">Each flip updates one position; a query reads the current string.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
