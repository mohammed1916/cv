// Overview visual for Problem 3763: indexes unlock when the step count reaches their threshold; at each step take the largest unlocked value.
const GOAL = 'Unlock indexes as steps pass their threshold, and take the largest unlocked value each step'

const ITEMS = [{ v: 9, t: 2 }, { v: 4, t: 0 }, { v: 7, t: 1 }]

export default function OverviewVisual() {
  return (
    <div className="ov3763" role="img" aria-label={GOAL}>
      <style>{`
.ov3763{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3763 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3763 .lock{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2;opacity:.5}
.ov3763 .open{fill:var(--surface);stroke:var(--border);animation:ov3763-open 9s steps(1,end) infinite}
.ov3763 .take{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary);animation:ov3763-take 9s steps(1,end) infinite}
@keyframes ov3763-open{0%,100%{opacity:1}}
@keyframes ov3763-take{0%,30%{opacity:.3}35%,100%{opacity:1}}
.ov3763 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3763 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3763 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3763 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3763 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Each index shows its value and the step it unlocks at</text>
        {ITEMS.map((it, i) => (
          <g key={i}>
            <rect className={i === 0 ? 'take' : it.t === 0 ? 'open' : 'lock'} x={40 + i * 130} y="36" width="110" height="40" rx="6" />
            <text className="txt" x={95 + i * 130} y="52">value {it.v}</text>
            <text className="lbl" x={95 + i * 130} y="68">unlocks at step {it.t}</text>
          </g>
        ))}
        <text className="lbl" x="220" y="106">Step 0: only 4 is open; step 2 opens 9 and it is taken as the largest</text>
        <text className="lbl" x="220" y="130">Unlocking is one-way; the taken value is removed from the pool</text>
      </svg>
      <div className="cap">Open indexes compete; the largest open value is chosen at each step.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
