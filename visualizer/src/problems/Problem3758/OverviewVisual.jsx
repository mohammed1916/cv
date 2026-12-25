// Overview visual for Problem 3758: scan left to right, replace each spelled-out digit word with its digit, and jump past the letters it consumed.
const GOAL = 'Replace each spelled-out digit word with its digit, scanning left to right'

const TOKENS = [['two', '2'], ['x', 'x'], ['nine', '9']]

export default function OverviewVisual() {
  return (
    <div className="ov3758" role="img" aria-label={GOAL}>
      <style>{`
.ov3758{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3758 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3758 .cell{fill:var(--surface);stroke:var(--border)}
.ov3758 .word{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);animation:ov3758-word 7s steps(1,end) infinite}
@keyframes ov3758-word{0%,35%{opacity:1}40%,100%{opacity:.4}}
.ov3758 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3758 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3758 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3758 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3758 *{animation:none!important}.ov3758 .word{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Scan: a digit word becomes its digit and the cursor jumps past it</text>
        {TOKENS.map(([w, d], i) => (
          <g key={i}>
            <rect className={d === 'x' ? 'cell' : 'word'} x={30 + i * 140} y="36" width="120" height="36" rx="6" />
            <text className="txt" x={90 + i * 140} y="54">{w} to {d}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="104">Output: 2 x 9 becomes "2x9" once each word is read as a whole</text>
        <text className="lbl" x="220" y="128">The cursor never re-reads letters it already consumed</text>
      </svg>
      <div className="cap">Each recognised word is swapped for its digit and the scan resumes after it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
