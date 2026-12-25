// Overview visual for Problem 3718: walk the positive multiples of k in order and stop at the first one that is not in nums.
const GOAL = 'Return the first positive multiple of k that is missing from the list'

const NUMS = [2, 4, 8]

export default function OverviewVisual() {
  return (
    <div className="ov3718" role="img" aria-label={GOAL}>
      <style>{`
.ov3718{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3718 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3718 .cell{fill:var(--surface);stroke:var(--border)}
.ov3718 .seen{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary)}
.ov3718 .probe{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:4 3;animation:ov3718-probe 8s steps(1,end) infinite}
@keyframes ov3718-probe{0%{transform:translateX(0)}33%{transform:translateX(80px)}66%{transform:translateX(160px)}100%{transform:translateX(0)}}
.ov3718 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3718 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3718 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3718 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3718 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">k = 2: check 2, 4, 6, ... against the list</text>
        {[2, 4, 6, 8].map((m, i) => (
          <g key={m}>
            <rect className={NUMS.includes(m) ? 'seen' : 'cell'} x={40 + i * 90} y="34" width="60" height="34" rx="6" />
            <text className="txt" x={70 + i * 90} y="51">{m}</text>
          </g>
        ))}
        <rect className="probe" x="34" y="28" width="72" height="46" rx="8" />
        <text className="lbl" x="220" y="108">2, 4 and 8 are present; 6 is missing, so the answer is 6</text>
        <text className="lbl" x="220" y="130">Stop at the first gap; no need to test later multiples</text>
      </svg>
      <div className="cap">Step through the multiples of k in order and stop at the first absent one.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
