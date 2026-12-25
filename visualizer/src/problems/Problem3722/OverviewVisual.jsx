// Overview visual for Problem 3722: try every prefix reversal and every suffix reversal, then keep the smallest result.
const GOAL = 'Try every prefix reversal and every suffix reversal and keep the smallest string'

const WORD = ['c', 'b', 'a', 'd']

export default function OverviewVisual() {
  return (
    <div className="ov3722" role="img" aria-label={GOAL}>
      <style>{`
.ov3722{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3722 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3722 .cell{fill:var(--surface);stroke:var(--border)}
.ov3722 .rev{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3722 .arc{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:90;stroke-dashoffset:90;animation:ov3722-arc 8s ease-in-out infinite}
@keyframes ov3722-arc{0%,10%{stroke-dashoffset:90}45%,100%{stroke-dashoffset:0}}
.ov3722 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3722 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3722 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3722 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3722 *{animation:none!important}.ov3722 .arc{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Reverse a prefix or a suffix; compare every result</text>
        {WORD.map((c, i) => (
          <g key={i}>
            <rect className={i < 2 ? 'rev' : 'cell'} x={60 + i * 80} y="60" width="54" height="34" rx="6" />
            <text className="txt" x={87 + i * 80} y="77">{c}</text>
          </g>
        ))}
        <path className="arc" d="M87,56 Q147,20 207,56" />
        <text className="lbl" x="220" y="122">Prefix reversal of c b gives b c a d</text>
        <text className="lbl" x="220" y="142">Smallest of all candidates is returned</text>
      </svg>
      <div className="cap">Each candidate is a reversal of one end; compare them all and keep the minimum.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
