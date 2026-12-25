// Overview visual for Problem 3712: count each value once, then add every occurrence of values whose count is a multiple of k.
const GOAL = 'Add every occurrence of the values whose count is a multiple of k'

const COUNTS = [['2', 3, true], ['5', 1, false], ['7', 2, false], ['9', 6, true]]

export default function OverviewVisual() {
  return (
    <div className="ov3712" role="img" aria-label={GOAL}>
      <style>{`
.ov3712{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3712 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3712 .cell{fill:var(--surface);stroke:var(--border)}
.ov3712 .hit{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3712-hit 7s steps(1,end) infinite}
@keyframes ov3712-hit{0%,40%{opacity:.35}45%,100%{opacity:1}}
.ov3712 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3712 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3712 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3712 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3712 *{animation:none!important}.ov3712 .hit{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Count each value; k = 3 here, so counts 3 and 9 qualify</text>
        {COUNTS.map(([v, c, ok], i) => (
          <g key={v}>
            <rect className={ok ? 'hit' : 'cell'} x={40 + i * 100} y="32" width="76" height="40" rx="6" />
            <text className="txt" x={78 + i * 100} y="44">value {v}</text>
            <text className="lbl" x={78 + i * 100} y="62">count {c}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="108">Sum the occurrences of qualifying values: 3 + 6 = 9 terms added</text>
        <text className="lbl" x="220" y="130">Each value is counted once, then its total is added in one step</text>
      </svg>
      <div className="cap">Count each value once; a value contributes all its occurrences only when its count is a multiple of k.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
