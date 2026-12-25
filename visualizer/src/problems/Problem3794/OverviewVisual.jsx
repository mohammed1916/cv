// Overview visual for Problem 3794: reverse the first k characters by swapping pairs from the two ends of that prefix inward.
const GOAL = 'Reverse the first k characters by swapping pairs from the two ends inward'

const WORD = ['a', 'b', 'c', 'd', 'e']
const K = 4

export default function OverviewVisual() {
  return (
    <div className="ov3794" role="img" aria-label={GOAL}>
      <style>{`
.ov3794{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3794 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3794 .cell{fill:var(--surface);stroke:var(--border)}
.ov3794 .pre{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary)}
.ov3794 .pair{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:60;stroke-dashoffset:60;animation:ov3794-pair 8s ease-in-out infinite}
.ov3794 .p2{animation-delay:2.5s}
@keyframes ov3794-pair{0%,10%{stroke-dashoffset:60}40%,100%{stroke-dashoffset:0}}
.ov3794 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3794 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3794 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3794 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3794 *{animation:none!important}.ov3794 .pair{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">k = {K}: the first four letters reverse, the rest stay</text>
        {WORD.map((c, i) => (
          <g key={i}>
            <rect className={i < K ? 'pre' : 'cell'} x={40 + i * 76} y="40" width="60" height="36" rx="6" />
            <text className="txt" x={70 + i * 76} y="58">{c}</text>
          </g>
        ))}
        <path className="pair" d="M70,38 Q150,10 218,38" />
        <path className="pair p2" d="M146,38 Q190,20 222,38" />
        <text className="lbl" x="220" y="108">Swap a with d, then b with c: the prefix becomes d c b a</text>
        <text className="lbl" x="220" y="130">Pairs move inward until the middle of the prefix</text>
      </svg>
      <div className="cap">Swap the outermost pair of the prefix, then move one step inward until the middle.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
