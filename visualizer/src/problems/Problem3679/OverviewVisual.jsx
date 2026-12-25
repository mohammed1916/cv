// Overview visual for Problem 3679: arrivals in day order; a sliding window of recent kept items decides whether each arrival is kept or discarded.
const GOAL = 'Keep as many arrivals as possible while each type stays within its limit in the trailing window'

export default function OverviewVisual() {
  return (
    <div className="ov3679" role="img" aria-label={GOAL}>
      <style>{`
.ov3679{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3679 svg{width:100%;max-width:460px;height:auto;justify-self:center}
.ov3679 .slot{fill:var(--surface);stroke:var(--border)}
.ov3679 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3679 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3679 .win{fill:none;stroke:var(--primary);stroke-width:2;stroke-dasharray:5 3;animation:ov3679-win 9s steps(4,end) infinite}
.ov3679 .keep{fill:color-mix(in srgb,var(--primary) 30%,transparent);stroke:var(--primary)}
.ov3679 .drop{fill:var(--surface);stroke:var(--border);opacity:.5}
.ov3679 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3679 .goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ov3679-win{0%{transform:translateX(0)}25%{transform:translateX(0)}50%{transform:translateX(60px)}75%{transform:translateX(60px)}100%{transform:translateX(120px)}}
@media (prefers-reduced-motion: reduce){.ov3679 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 460 130" aria-hidden="true">
        <text className="lbl" x="230" y="14">Day order: A, A, B, A, ...  window of the last 3 days, limit 2 per type</text>
        {['A', 'A', 'B', 'A'].map((t, i) => (
          <g key={i}>
            <rect className={i === 3 ? 'drop' : 'keep'} x={40 + i * 90} y="34" width="56" height="40" rx="6" />
            <text className="txt" x={68 + i * 90} y="54">{t}</text>
          </g>
        ))}
        <rect className="win" x="30" y="26" width="180" height="56" rx="8" />
        <text className="lbl" x="230" y="104">Third A inside the window would exceed the limit, so it is discarded</text>
        <text className="lbl" x="230" y="122">Kept arrivals are the answer count</text>
      </svg>
      <div className="cap">Each arrival is checked against the trailing window; only fitting arrivals are kept.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
