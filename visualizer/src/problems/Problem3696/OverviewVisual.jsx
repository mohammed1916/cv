// Overview visual for Problem 3696: two scans start at the first and last words and the widest gap between unequal words is found.
const GOAL = 'Find the widest index gap between two unequal words'

const WORDS = ['ab', 'ab', 'cd', 'ab']

export default function OverviewVisual() {
  return (
    <div className="ov3696" role="img" aria-label={GOAL}>
      <style>{`
.ov3696{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3696 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3696 .cell{fill:var(--surface);stroke:var(--border)}
.ov3696 .anchor{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3696 .scan{stroke:var(--primary);stroke-width:2;animation:ov3696-scan 6s ease-in-out infinite}
@keyframes ov3696-scan{0%{transform:translateX(0)}50%{transform:translateX(120px)}100%{transform:translateX(0)}}
.ov3696 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3696 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3696 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3696 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3696 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 140" aria-hidden="true">
        <text className="lbl" x="220" y="14">First and last words anchor the two scans</text>
        {WORDS.map((w, i) => (
          <g key={i}>
            <rect className={i === 0 || i === 3 ? 'anchor' : 'cell'} x={50 + i * 90} y="30" width="64" height="34" rx="6" />
            <text className="txt" x={82 + i * 90} y="47">{w}</text>
          </g>
        ))}
        <line className="scan" x1="82" y1="72" x2="82" y2="80" />
        <text className="lbl" x="220" y="100">First unequal word to the last one: index gap 3 - 0 = 3</text>
        <text className="lbl" x="220" y="124">Widest gap with unequal words is kept as the answer</text>
      </svg>
      <div className="cap">Scan inward from both ends until each finds a word unequal to the anchor.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
