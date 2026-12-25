// Overview visual for Problem 3796: propagate each position's cap forward and backward through the step limits, then take the largest cap.
const GOAL = 'Spread each position cap forward and backward through the step limits, keep the largest'

const CAPS = [3, 5, 2, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3796" role="img" aria-label={GOAL}>
      <style>{`
.ov3796{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3796 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3796 .cell{fill:var(--surface);stroke:var(--border)}
.ov3796 .best{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3796 .wave{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:90;stroke-dashoffset:90;animation:ov3796-wave 8s ease-in-out infinite}
@keyframes ov3796-wave{0%,10%{stroke-dashoffset:90}45%,100%{stroke-dashoffset:0}}
.ov3796 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3796 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3796 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3796 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3796 *{animation:none!important}.ov3796 .wave{stroke-dashoffset:0}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each position's cap limits its neighbours through the step bound</text>
        {CAPS.map((c, i) => (
          <g key={i}>
            <rect className={c === 6 ? 'best' : 'cell'} x={40 + i * 96} y="54" width="66" height="34" rx="6" />
            <text className="txt" x={73 + i * 96} y="71">{c}</text>
          </g>
        ))}
        <path className="wave" d="M73,50 Q190,6 300,50" />
        <text className="lbl" x="220" y="112">Forward and backward passes spread caps through the limits</text>
        <text className="lbl" x="220" y="134">Answer is the largest propagated cap, here 6</text>
      </svg>
      <div className="cap">Two passes spread each cap through its neighbours; the largest reachable cap is the answer.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
