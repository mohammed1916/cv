// Overview visual for Problem 3788: split nums into a nonempty prefix and suffix; the score is the prefix sum minus the smallest suffix value.
const GOAL = 'Split into a prefix and suffix; score the prefix sum minus the smallest suffix value'

const VALS = [4, 1, 6, 2]

export default function OverviewVisual() {
  return (
    <div className="ov3788" role="img" aria-label={GOAL}>
      <style>{`
.ov3788{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3788 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3788 .cell{fill:var(--surface);stroke:var(--border)}
.ov3788 .pre{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3788 .low{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2}
.ov3788 .cut{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3788-cut 8s steps(1,end) infinite}
@keyframes ov3788-cut{0%{transform:translateX(0)}33%{transform:translateX(76px)}66%{transform:translateX(152px)}100%{transform:translateX(0)}}
.ov3788 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3788 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3788 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3788 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3788 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Cut after each position; prefix sum minus the smallest value on the right</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className={i < 2 ? 'pre' : 'low'} x={40 + i * 76} y="40" width="60" height="36" rx="6" />
            <text className="txt" x={70 + i * 76} y="58">{v}</text>
          </g>
        ))}
        <line className="cut" x1="104" y1="32" x2="104" y2="84" />
        <text className="lbl" x="220" y="108">Cut after 4, 1: prefix sum 5, suffix minimum 2, score 3</text>
        <text className="lbl" x="220" y="132">Try every cut and keep the best score</text>
      </svg>
      <div className="cap">Each cut needs the prefix total and the minimum of the suffix; the best cut wins.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
