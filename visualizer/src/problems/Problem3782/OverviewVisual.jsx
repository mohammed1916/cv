// Overview visual for Problem 3782: alternately delete every second number from the left and from the right until one integer remains.
const GOAL = 'Alternately delete every second number from the left and the right until one remains'

const VALS = [1, 2, 3, 4, 5, 6]

export default function OverviewVisual() {
  return (
    <div className="ov3782" role="img" aria-label={GOAL}>
      <style>{`
.ov3782{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3782 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3782 .cell{fill:var(--surface);stroke:var(--border)}
.ov3782 .gone{fill:var(--surface2);stroke:var(--text-dim);stroke-dasharray:3 2;opacity:.35}
.ov3782 .last{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3782 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3782 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3782 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3782 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3782 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Round 1 drops 2, 4, 6 from the left side; the next pass works on the rest</text>
        {VALS.map((v, i) => {
          const gone = v % 2 === 0
          return (
            <g key={v}>
              <rect className={gone ? 'gone' : 'cell'} x={30 + i * 66} y="36" width="54" height="36" rx="6" />
              <text className="txt" x={57 + i * 66} y="54">{v}</text>
            </g>
          )
        })}
        <rect className="last" x="190" y="90" width="60" height="30" rx="6" />
        <text className="txt" x="220" y="105">1 left</text>
        <text className="lbl" x="220" y="138">Each pass halves the list, so the work is about n</text>
      </svg>
      <div className="cap">Remove every second element from alternating ends until a single integer is left.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
