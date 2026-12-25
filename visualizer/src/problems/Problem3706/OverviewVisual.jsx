// Overview visual for Problem 3706: one sweep over the words; each position pairs with its earliest unequal partner.
const GOAL = 'Pair each position with the earliest later position whose word differs'

const WORDS = ['x', 'x', 'y', 'x', 'y']

export default function OverviewVisual() {
  return (
    <div className="ov3706" role="img" aria-label={GOAL}>
      <style>{`
.ov3706{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3706 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3706 .cell{fill:var(--surface);stroke:var(--border)}
.ov3706 .pair{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:60;stroke-dashoffset:60;animation:ov3706-pair 7s ease-in-out infinite}
@keyframes ov3706-pair{0%,10%{stroke-dashoffset:60}40%,100%{stroke-dashoffset:0}}
.ov3706 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3706 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3706 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3706 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3706 *{animation:none!important}.ov3706 .pair{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Position 0 pairs with the first later position that differs</text>
        {WORDS.map((w, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 80} y="60" width="54" height="34" rx="6" />
            <text className="txt" x={67 + i * 80} y="77">{w}</text>
          </g>
        ))}
        <path className="pair" d="M67,58 Q147,20 227,58" />
        <text className="lbl" x="220" y="120">x at 0 pairs with y at 2; the sweep records that partner</text>
        <text className="lbl" x="220" y="142">One pass gives every position its partner</text>
      </svg>
      <div className="cap">A single sweep records the earliest unequal partner for each position.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
