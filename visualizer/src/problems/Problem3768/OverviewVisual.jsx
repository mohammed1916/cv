// Overview visual for Problem 3768: count inversions inside every fixed-length window and keep the smallest count.
const GOAL = 'Count inversions inside each fixed-length window and keep the smallest count'

const VALS = [3, 1, 2, 4]
const W = 3

export default function OverviewVisual() {
  return (
    <div className="ov3768" role="img" aria-label={GOAL}>
      <style>{`
.ov3768{display:grid;gap:8px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text);font-size:13px}
.ov3768 svg{width:100%;max-width:440px;height:auto;justify-self:center}
.ov3768 .cell{fill:var(--surface);stroke:var(--border)}
.ov3768 .win{fill:none;stroke:var(--primary);stroke-width:2;animation:ov3768-win 8s steps(1,end) infinite}
@keyframes ov3768-win{0%{transform:translateX(0)}50%{transform:translateX(74px)}100%{transform:translateX(0)}}
.ov3768 .txt{font:600 13px monospace;fill:var(--text);text-anchor:middle;dominant-baseline:middle}
.ov3768 .lbl{font:12px sans-serif;fill:var(--text-dim);text-anchor:middle}
.ov3768 .cap{text-align:center;color:var(--text-dim);min-height:1.4em}
.ov3768 .goal{color:var(--primary);font-weight:600;text-align:center}
@media (prefers-reduced-motion: reduce){.ov3768 *{animation:none!important}}
`}</style>
      <svg viewBox="0 0 440 150" aria-hidden="true">
        <text className="lbl" x="220" y="14">Window of length {W} slides; inversions are pairs out of order inside it</text>
        {VALS.map((v, i) => (
          <g key={i}>
            <rect className="cell" x={40 + i * 74} y="40" width="58" height="34" rx="6" />
            <text className="txt" x={69 + i * 74} y="57">{v}</text>
          </g>
        ))}
        <rect className="win" x="32" y="32" width="210" height="50" rx="8" />
        <text className="lbl" x="220" y="110">Window 3, 1, 2 has inversions (3,1) and (3,2): 2</text>
        <text className="lbl" x="220" y="132">Take the minimum over all windows</text>
      </svg>
      <div className="cap">Slide the window; count out-of-order pairs inside it and track the smallest total.</div>
      <div className="goal">{GOAL}</div>
    </div>
  )
}
