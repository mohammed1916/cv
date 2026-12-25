// Overview visual for Problem 3744: walk the expanded words block by block to find one character without building the full string.
const GOAL = 'Find the character at an index by walking repeated word blocks, without building the string'

const BLOCKS = [['ab', 2], ['c', 3], ['de', 1]]

export default function OverviewVisual() {
  return (
    <div className="ov3744" role="img" aria-label={GOAL}>
      <style>{`
.ov3744{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3744 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3744 .cell{fill:var(--surface);stroke:var(--border)}
.ov3744 .skip{opacity:.35}
.ov3744 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3744-hit 8s steps(1,end) infinite}
@keyframes ov3744-hit{0%,50%{opacity:.4}55%,100%{opacity:1}}
.ov3744 .txt{font:600 12px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3744 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3744 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3744 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3744 *{animation:none!important}.ov3744 .hit{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each block adds its length times its repeat; subtract whole blocks until the index lands inside one</text>
        {BLOCKS.map(([w, r], i) => (
          <g key={i} className={i === 0 ? undefined : 'skip'}>
            <rect className={i === 1 ? 'hit' : 'cell'} x={40 + i * 130} y="34" width="116" height="36" rx="6" />
            <text className="txt" x={98 + i * 130} y="52">{w} x{r}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="100">Index 4 falls in the second block; its offset inside that block picks c</text>
        <text className="lbl" x="220" y="126">Work only with block lengths, never with the full string</text>
      </svg>
      <div className="cap">Skip whole blocks by length, then read the character at the remaining offset.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
