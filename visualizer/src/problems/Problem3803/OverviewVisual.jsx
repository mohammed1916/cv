// Overview visual for Problem 3803: grow each prefix one letter at a time, track its distinct letter count, and count the qualifying prefixes.
const GOAL = 'Grow each prefix one letter at a time and count prefixes by distinct letter count'

const STR = ['a', 'b', 'a', 'c']

export default function OverviewVisual() {
  const counts = STR.map((_, i) => new Set(STR.slice(0, i + 1)).size)
  return (
    <div className="ov3803" role="img" aria-label={GOAL}>
      <style>{`
.ov3803{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3803 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3803 .cell{fill:var(--surface);stroke:var(--border)}
.ov3803 .pre{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary);animation:ov3803-pre 8s steps(1,end) infinite;opacity:.3}
.ov3803 .p1{animation-delay:0s}.ov3803 .p2{animation-delay:2s}.ov3803 .p3{animation-delay:4s}.ov3803 .p4{animation-delay:6s}
@keyframes ov3803-pre{0%{opacity:.3}5%,20%{opacity:1}25%,100%{opacity:.3}}
.ov3803 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3803 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3803 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3803 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3803 *{animation:none!important}.ov3803 .pre{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Prefix grows; the count is the number of distinct letters so far</text>
        {STR.map((c, i) => (
          <g key={i} className={`pre p${i + 1}`}>
            <rect className="cell" x={40 + i * 90} y="36" width="60" height="36" rx="6" />
            <text className="txt" x={70 + i * 90} y="54">{c}</text>
            <text className="lbl" x={70 + i * 90} y="88">distinct {counts[i]}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="116">Prefixes with distinct counts 1, 2, 2, 3 are tallied</text>
        <text className="lbl" x="220" y="138">Count the prefixes that meet the target distinct value</text>
      </svg>
      <div className="cap">Each new letter either adds a new distinct symbol or leaves the count unchanged.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
