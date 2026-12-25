// Overview visual for Problem 3759: count elements that have at least k other elements strictly greater than them.
const GOAL = 'Count elements with at least k other elements strictly greater than them'

const VALS = [5, 9, 2, 7, 4]
const K = 2

export default function OverviewVisual() {
  const sorted = [...VALS].sort((a, b) => b - a)
  return (
    <div className="ov3759" role="img" aria-label={GOAL}>
      <style>{`
.ov3759{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3759 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3759 .cell{fill:var(--surface);stroke:var(--border)}
.ov3759 .ok{fill:color-mix(in srgb,var(--primary) 32%,transparent);stroke:var(--primary)}
.ov3759 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3759 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3759 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3759 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3759 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Sorted high to low; k = {K}: an element at rank r needs r - 1 at least k above</text>
        {sorted.map((v, r) => {
          const greater = r
          const ok = greater >= K
          return (
            <g key={r}>
              <rect className={ok ? 'ok' : 'cell'} x={30 + r * 80} y="36" width="62" height="36" rx="6" />
              <text className="txt" x={61 + r * 80} y="54">{v}</text>
              <text className="lbl" x={61 + r * 80} y="88">{greater} above</text>
            </g>
          )
        })}
        <text className="lbl" x="220" y="122">Elements with 2 or more strictly greater values are counted</text>
        <text className="lbl" x="220" y="142">Ties need care: equal values do not count as greater</text>
      </svg>
      <div className="cap">Sort in descending order; an element counts when enough strictly larger values sit above it.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
