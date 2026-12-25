// Overview visual for Problem 3806: decide each bit of the answer from the highest down, checking whether m numbers can still be raised to meet it.
const GOAL = 'Set each answer bit from the top down, keeping it only if m numbers can still reach it'

const BITS = [1, 0, 1]

export default function OverviewVisual() {
  return (
    <div className="ov3806" role="img" aria-label={GOAL}>
      <style>{`
.ov3806{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3806 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3806 .cell{fill:var(--surface);stroke:var(--border)}
.ov3806 .on{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3806 .try{stroke:var(--primary);stroke-width:2;fill:none;stroke-dasharray:4 3;animation:ov3806-try 8s steps(1,end) infinite}
@keyframes ov3806-try{0%,30%{opacity:1}35%,100%{opacity:.2}}
.ov3806 .txt{font:600 14px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3806 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3806 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3806 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3806 *{animation:none!important}.ov3806 .try{opacity:1}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Answer bits from the highest: a bit is set only if enough numbers can reach it</text>
        {BITS.map((b, i) => (
          <g key={i}>
            <rect className={b ? 'on' : 'cell'} x={100 + i * 80} y="36" width="56" height="36" rx="6" />
            <text className="txt" x={128 + i * 80} y="54">{b}</text>
            <text className="lbl" x={128 + i * 80} y="88">bit {2 - i}</text>
          </g>
        ))}
        <rect className="try" x="96" y="32" width="152" height="44" rx="8" />
        <text className="lbl" x="220" y="116">A test bit is tried; if m numbers can reach the target with it, it stays</text>
        <text className="lbl" x="220" y="138">Lower bits are then decided the same way</text>
      </svg>
      <div className="cap">Greedy from the top bit: try setting it, keep it if the check passes, then move down.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
